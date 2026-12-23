<script setup lang="ts">
/* oxlint-disable max-lines -- 三维投影、逐帧水面配色与组件自身 scoped 样式同属一个水波槽组件 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const W = 680;
const H = 372;
const HALF_X = 1.12;
const HALF_Y = 0.7;
const NX = 60;
const NY = 36;
/** 单列波的振幅（米）。两列同相叠加时合振幅最大为 2A。 */
const AMP = 0.06;
const WAVE_SPEED = 0.56;
const CAMERA_DISTANCE = 4.8;
const MAX_FOCAL = 1000;
const CENTER_X = W / 2;
const CENTER_Y = 158;
const SAFE_MARGIN = 26;
const DEFAULT_YAW = -0.34;
const DEFAULT_PITCH = 0.56;
const MIN_PITCH = 0.3;
const MAX_PITCH = 0.76;
const PROBE_X = 0.32;
const PROBE_Y = -0.25;
const TAU = Math.PI * 2;
const SAMPLE_STRIDE = 6;
const AMP_STEPS = 12;
const HEIGHT_STEPS = 13;

const lambda = ref(0.5);
const separation = ref(0.8);
const yaw = ref(DEFAULT_YAW);
const pitch = ref(DEFAULT_PITCH);
const dragging = ref(false);

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let phase = 0;
let resizeObserver: ResizeObserver | undefined;
let pointerId: number | null = null;
let dragStartX = 0;
let dragStartY = 0;
let dragStartYaw = 0;
let dragStartPitch = 0;
let fieldDirty = true;
let viewFocal = MAX_FOCAL;
let viewCosYaw = 1;
let viewSinYaw = 0;
let viewCosPitch = 1;
let viewSinPitch = 0;

const vertexCount = (NX + 1) * (NY + 1);
const r1Field = new Float32Array(vertexCount);
const r2Field = new Float32Array(vertexCount);
const envelopeField = new Float32Array(vertexCount);
const screenX = new Float32Array(vertexCount);
const screenY = new Float32Array(vertexCount);
const screenDepth = new Float32Array(vertexCount);
const screenZ = new Float32Array(vertexCount);

const cellCount = NX * NY;
const cellDepth = new Float32Array(cellCount);
const cellOrder = Array.from({ length: cellCount }, (_, index) => index);

type Rgb = [number, number, number];

const mix = (from: number, to: number, t: number): number => from + (to - from) * t;

const mixColor = (from: Rgb, to: Rgb, t: number): Rgb => [
  mix(from[0], to[0], t),
  mix(from[1], to[1], t),
  mix(from[2], to[2], t),
];

const makePalette = (): string[] => {
  const low: Rgb = [9, 41, 66];
  const mid: Rgb = [27, 118, 136];
  const high: Rgb = [235, 171, 65];
  const palette: string[] = [];

  for (let ai = 0; ai < AMP_STEPS; ai++) {
    const amp = ai / (AMP_STEPS - 1);
    for (let hi = 0; hi < HEIGHT_STEPS; hi++) {
      const h = (hi / (HEIGHT_STEPS - 1)) * 2 - 1;
      const base =
        amp < 0.5 ? mixColor(low, mid, amp / 0.5) : mixColor(mid, high, (amp - 0.5) / 0.5);
      const shade = 1 + h * 0.16;
      palette.push(
        `rgb(${Math.max(0, Math.min(255, Math.round(base[0] * shade)))} ` +
          `${Math.max(0, Math.min(255, Math.round(base[1] * shade)))} ` +
          `${Math.max(0, Math.min(255, Math.round(base[2] * shade)))})`,
      );
    }
  }

  return palette;
};

const palette = makePalette();

const r1 = computed(() => Math.hypot(PROBE_X + separation.value / 2, PROBE_Y));
const r2 = computed(() => Math.hypot(PROBE_X - separation.value / 2, PROBE_Y));
const deltaR = computed(() => Math.abs(r1.value - r2.value));
const deltaRatio = computed(() => deltaR.value / lambda.value);
const amplitudeRatio = computed(() => Math.abs(Math.cos(Math.PI * deltaRatio.value)));
const deltaText = computed(() => deltaR.value.toFixed(2));
const ratioText = computed(() => deltaRatio.value.toFixed(2));
const amplitudeText = computed(() => (2 * amplitudeRatio.value).toFixed(2));
const frac = computed(() => deltaRatio.value - Math.round(deltaRatio.value));
const nearInteger = computed(() => Math.abs(frac.value) < 0.03);
const nearHalf = computed(() => Math.abs(Math.abs(frac.value) - 0.5) < 0.03);
const probeState = computed(() =>
  nearInteger.value
    ? { label: "加强点", tone: "strong" }
    : nearHalf.value
      ? { label: "减弱点", tone: "weak" }
      : { label: "一般点", tone: "middle" },
);

const updateCamera = (): void => {
  viewCosYaw = Math.cos(yaw.value);
  viewSinYaw = Math.sin(yaw.value);
  viewCosPitch = Math.cos(pitch.value);
  viewSinPitch = Math.sin(pitch.value);

  let maxPositiveX = 1e-6;
  let maxNegativeX = 1e-6;
  let maxUp = 1e-6;
  let maxDown = 1e-6;
  const zLimit = AMP * 2 + 0.004;

  for (const x of [-HALF_X, HALF_X]) {
    for (const y of [-HALF_Y, HALF_Y]) {
      for (const z of [-zLimit, zLimit]) {
        const rotatedX = x * viewCosYaw - y * viewSinYaw;
        const rotatedY = x * viewSinYaw + y * viewCosYaw;
        const depth = CAMERA_DISTANCE + rotatedY * viewCosPitch - z * viewSinPitch;
        const up = rotatedY * viewSinPitch + z * viewCosPitch;
        maxPositiveX = Math.max(maxPositiveX, rotatedX / depth);
        maxNegativeX = Math.max(maxNegativeX, -rotatedX / depth);
        maxUp = Math.max(maxUp, up / depth);
        maxDown = Math.max(maxDown, -up / depth);
      }
    }
  }

  const focal = Math.min(
    MAX_FOCAL,
    (W - SAFE_MARGIN - CENTER_X) / maxPositiveX,
    (CENTER_X - SAFE_MARGIN) / maxNegativeX,
    (CENTER_Y - SAFE_MARGIN) / maxUp,
    (H - CENTER_Y - SAFE_MARGIN) / maxDown,
  );
  viewFocal = focal;
};

const projectPoint = (x: number, y: number, z: number): [number, number] => {
  const rotatedX = x * viewCosYaw - y * viewSinYaw;
  const rotatedY = x * viewSinYaw + y * viewCosYaw;
  const depth = CAMERA_DISTANCE + rotatedY * viewCosPitch - z * viewSinPitch;
  const scale = viewFocal / Math.max(depth, 0.3);
  return [
    CENTER_X + rotatedX * scale,
    CENTER_Y - (rotatedY * viewSinPitch + z * viewCosPitch) * scale,
  ];
};

const rebuildField = (): void => {
  const half = separation.value / 2;
  const invLambda = 1 / lambda.value;

  for (let j = 0; j <= NY; j++) {
    const y = -HALF_Y + (2 * HALF_Y * j) / NY;
    for (let i = 0; i <= NX; i++) {
      const x = -HALF_X + (2 * HALF_X * i) / NX;
      const index = j * (NX + 1) + i;
      const first = Math.hypot(x + half, y);
      const second = Math.hypot(x - half, y);
      r1Field[index] = first;
      r2Field[index] = second;
      envelopeField[index] = Math.abs(Math.cos(Math.PI * (first - second) * invLambda));
    }
  }
};

const strokeFloor = (z: number, fill: boolean, stroke: string, lineWidth: number): void => {
  if (!ctx) return;
  const corners: [number, number][] = [
    [-HALF_X, -HALF_Y],
    [HALF_X, -HALF_Y],
    [HALF_X, HALF_Y],
    [-HALF_X, HALF_Y],
  ];

  ctx.beginPath();
  for (let i = 0; i < corners.length; i++) {
    const [x, y] = corners[i];
    const [sx, sy] = projectPoint(x, y, z);
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = "rgb(7 25 43 / 76%)";
    ctx.fill();
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
};

const drawBasin = (): void => {
  if (!ctx) return;
  const floorZ = -0.14;
  strokeFloor(floorZ, true, "rgb(118 196 232 / 30%)", 1.1);

  const corners: [number, number][] = [
    [-HALF_X, -HALF_Y],
    [HALF_X, -HALF_Y],
    [HALF_X, HALF_Y],
    [-HALF_X, HALF_Y],
  ];
  ctx.beginPath();
  for (const [x, y] of corners) {
    const [topX, topY] = projectPoint(x, y, 0);
    const [bottomX, bottomY] = projectPoint(x, y, floorZ);
    ctx.moveTo(topX, topY);
    ctx.lineTo(bottomX, bottomY);
  }
  ctx.strokeStyle = "rgb(118 196 232 / 23%)";
  ctx.lineWidth = 1;
  ctx.stroke();
  strokeFloor(0, false, "rgb(155 220 246 / 27%)", 1.1);
};

/* oxlint-disable-next-line max-statements -- 同一片水面的顶点投影、面片排序、调色和网格线共用一套逐帧缓冲 */
const drawSurface = (): void => {
  if (!ctx) return;
  const k = TAU / lambda.value;

  for (let j = 0; j <= NY; j++) {
    const y = -HALF_Y + (2 * HALF_Y * j) / NY;
    for (let i = 0; i <= NX; i++) {
      const x = -HALF_X + (2 * HALF_X * i) / NX;
      const index = j * (NX + 1) + i;
      const z = AMP * (Math.cos(k * r1Field[index] - phase) + Math.cos(k * r2Field[index] - phase));
      const rotatedX = x * viewCosYaw - y * viewSinYaw;
      const rotatedY = x * viewSinYaw + y * viewCosYaw;
      const depth = CAMERA_DISTANCE + rotatedY * viewCosPitch - z * viewSinPitch;
      const scale = viewFocal / Math.max(depth, 0.3);
      screenX[index] = CENTER_X + rotatedX * scale;
      screenY[index] = CENTER_Y - (rotatedY * viewSinPitch + z * viewCosPitch) * scale;
      screenDepth[index] = depth;
      screenZ[index] = z;
    }
  }

  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const topLeft = j * (NX + 1) + i;
      const topRight = topLeft + 1;
      const bottomLeft = topLeft + NX + 1;
      const bottomRight = bottomLeft + 1;
      cellDepth[j * NX + i] =
        (screenDepth[topLeft] +
          screenDepth[topRight] +
          screenDepth[bottomLeft] +
          screenDepth[bottomRight]) /
        4;
    }
  }
  cellOrder.sort((a, b) => cellDepth[b] - cellDepth[a]);

  for (const cell of cellOrder) {
    const i = cell % NX;
    const j = Math.floor(cell / NX);
    const topLeft = j * (NX + 1) + i;
    const topRight = topLeft + 1;
    const bottomLeft = topLeft + NX + 1;
    const bottomRight = bottomLeft + 1;
    const amp =
      (envelopeField[topLeft] +
        envelopeField[topRight] +
        envelopeField[bottomLeft] +
        envelopeField[bottomRight]) /
      4;
    const z =
      (screenZ[topLeft] + screenZ[topRight] + screenZ[bottomLeft] + screenZ[bottomRight]) / 4;
    const ampIndex = Math.max(0, Math.min(AMP_STEPS - 1, Math.round(amp * (AMP_STEPS - 1))));
    const heightIndex = Math.max(
      0,
      Math.min(HEIGHT_STEPS - 1, Math.round(((z / (2 * AMP) + 1) / 2) * (HEIGHT_STEPS - 1))),
    );
    const fill = palette[ampIndex * HEIGHT_STEPS + heightIndex];
    const crest = Math.max(0, z / (2 * AMP));

    ctx.beginPath();
    ctx.moveTo(screenX[topLeft], screenY[topLeft]);
    ctx.lineTo(screenX[topRight], screenY[topRight]);
    ctx.lineTo(screenX[bottomRight], screenY[bottomRight]);
    ctx.lineTo(screenX[bottomLeft], screenY[bottomLeft]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (crest > 0.35) {
      ctx.fillStyle = `rgba(255, 246, 210, ${((crest - 0.35) ** 2 * 0.34).toFixed(3)})`;
      ctx.fill();
    }
  }

  ctx.beginPath();
  for (let j = 0; j <= NY; j += SAMPLE_STRIDE) {
    for (let i = 0; i <= NX; i++) {
      const index = j * (NX + 1) + i;
      if (i === 0) ctx.moveTo(screenX[index], screenY[index]);
      else ctx.lineTo(screenX[index], screenY[index]);
    }
  }
  for (let i = 0; i <= NX; i += SAMPLE_STRIDE) {
    for (let j = 0; j <= NY; j++) {
      const index = j * (NX + 1) + i;
      if (j === 0) ctx.moveTo(screenX[index], screenY[index]);
      else ctx.lineTo(screenX[index], screenY[index]);
    }
  }
  ctx.strokeStyle = "rgb(216 242 255 / 18%)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
};

/* oxlint-disable-next-line max-params -- 画布文字只有这一处调用接口，x/y/颜色/字号直接传入最直观 */
const drawMathLabel = (
  letter: string,
  subscript: string,
  x: number,
  y: number,
  color: string,
  size = 18,
): void => {
  if (!ctx) return;
  const mainFont = `italic ${size}px KaTeX_Math, Georgia, serif`;
  const subFont = `${Math.round(size * 0.68)}px KaTeX_Main, Georgia, serif`;

  ctx.font = mainFont;
  const mainWidth = ctx.measureText(letter).width;
  ctx.font = subFont;
  const subWidth = ctx.measureText(subscript).width;
  const startX = x - (mainWidth + subWidth) / 2;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.lineJoin = "round";
  ctx.lineWidth = 3.4;
  ctx.strokeStyle = "rgb(4 12 24 / 88%)";
  ctx.font = mainFont;
  ctx.strokeText(letter, startX, y);
  ctx.fillStyle = color;
  ctx.fillText(letter, startX, y);

  if (subscript) {
    ctx.font = subFont;
    ctx.lineWidth = 2.6;
    ctx.strokeText(subscript, startX + mainWidth, y + size * 0.22);
    ctx.fillText(subscript, startX + mainWidth, y + size * 0.22);
  }
};

/* oxlint-disable-next-line max-statements -- 波源、虚线波程、P 点与水面标记共用同一个相位的投影结果 */
const drawProbeAndSources = (): void => {
  if (!ctx) return;
  const half = separation.value / 2;
  const firstSource: [number, number] = projectPoint(-half, 0, 0);
  const secondSource: [number, number] = projectPoint(half, 0, 0);
  const planeProbe = projectPoint(PROBE_X, PROBE_Y, 0);
  const surfaceProbe = projectPoint(
    PROBE_X,
    PROBE_Y,
    AMP *
      (Math.cos((TAU / lambda.value) * r1.value - phase) +
        Math.cos((TAU / lambda.value) * r2.value - phase)),
  );
  const firstColor = "rgb(247 201 112)";
  const secondColor = "rgb(133 215 245)";

  const halo = (x: number, y: number, radius: number, rgb: string): void => {
    if (!ctx) return;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, `rgba(${rgb}, 0.42)`);
    glow.addColorStop(0.45, `rgba(${rgb}, 0.18)`);
    glow.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fillStyle = glow;
    ctx.fill();
  };

  halo(firstSource[0], firstSource[1], 26, "247, 201, 112");
  halo(secondSource[0], secondSource[1], 26, "133, 215, 245");
  halo(surfaceProbe[0], surfaceProbe[1], 22, "235, 243, 255");

  const drawPath = (source: [number, number], color: string): void => {
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(source[0], source[1]);
    ctx.lineTo(planeProbe[0], planeProbe[1]);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    ctx.globalAlpha = 0.58;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  };

  drawPath(firstSource, "rgb(247 201 112 / 55%)");
  drawPath(secondSource, "rgb(133 215 245 / 55%)");

  ctx.beginPath();
  ctx.moveTo(planeProbe[0], planeProbe[1]);
  ctx.lineTo(surfaceProbe[0], surfaceProbe[1]);
  ctx.setLineDash([2, 3]);
  ctx.strokeStyle = "rgb(241 248 255 / 52%)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.setLineDash([]);

  for (const [point, color, label, side] of [
    [firstSource, firstColor, "S1", 1],
    [secondSource, secondColor, "S2", 2],
  ] as const) {
    ctx.beginPath();
    ctx.arc(point[0], point[1], 7, 0, TAU);
    ctx.fillStyle = "rgb(5 17 30 / 92%)";
    ctx.fill();
    ctx.lineWidth = 2.1;
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(point[0], point[1], 2.4, 0, TAU);
    ctx.fillStyle = "rgb(245 250 255)";
    ctx.fill();
    drawMathLabel(
      "S",
      label.slice(1),
      point[0] + (side === 1 ? -14 : 14),
      point[1] - 15,
      color,
      17,
    );
  }

  ctx.beginPath();
  ctx.arc(surfaceProbe[0], surfaceProbe[1], 5.4, 0, TAU);
  ctx.fillStyle = "rgb(248 251 255)";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgb(7 20 36 / 90%)";
  ctx.stroke();
  drawMathLabel("P", "", surfaceProbe[0] - 13, surfaceProbe[1] - 9, "rgb(248 251 255)", 18);
};

const draw = (): void => {
  const el = canvas.value;
  if (!el || !ctx || el.width < 2 || el.height < 2) return;

  ctx.setTransform(el.width / W, 0, 0, el.height / H, 0, 0);
  ctx.clearRect(0, 0, W, H);
  updateCamera();

  drawBasin();
  drawSurface();
  drawProbeAndSources();
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  phase = (phase + (dt * (TAU * WAVE_SPEED)) / lambda.value) % TAU;
  if (fieldDirty) {
    rebuildField();
    fieldDirty = false;
  }
  draw();
  raf = requestAnimationFrame(tick);
};

const ensureLoop = (): void => {
  const el = root.value;
  if (raf || !el || el.getClientRects().length === 0 || document.hidden) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
};

const resizeCanvas = (): void => {
  const el = canvas.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;

  const dpr = Math.max(2, Math.min(3, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));
  const nextWidth = Math.max(1, Math.round(rect.width * dpr));
  const nextHeight = Math.max(1, Math.round(rect.height * dpr));
  if (el.width !== nextWidth || el.height !== nextHeight) {
    el.width = nextWidth;
    el.height = nextHeight;
  }
};

const resetView = (): void => {
  yaw.value = DEFAULT_YAW;
  pitch.value = DEFAULT_PITCH;
  ensureLoop();
};

const onPointerDown = (event: PointerEvent): void => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  const el = canvas.value;
  if (!el) return;
  const { pointerId: nextPointerId, clientX, clientY } = event;
  pointerId = nextPointerId;
  dragStartX = clientX;
  dragStartY = clientY;
  dragStartYaw = yaw.value;
  dragStartPitch = pitch.value;
  dragging.value = true;
  try {
    el.setPointerCapture(event.pointerId);
  } catch {
    // 指针捕获失败时仍由 pointermove 继续处理拖动。
  }
  event.preventDefault();
};

const onPointerMove = (event: PointerEvent): void => {
  if (!dragging.value || event.pointerId !== pointerId) return;
  const el = canvas.value;
  if (!el) return;
  const width = Math.max(el.getBoundingClientRect().width, 1);
  yaw.value = dragStartYaw + ((event.clientX - dragStartX) / width) * 2.4;
  pitch.value = Math.min(
    MAX_PITCH,
    Math.max(MIN_PITCH, dragStartPitch + ((event.clientY - dragStartY) / width) * 1.5),
  );
  event.preventDefault();
};

const endDrag = (event: PointerEvent): void => {
  if (pointerId == null || event.pointerId !== pointerId) return;
  const el = canvas.value;
  if (el?.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
  pointerId = null;
  dragging.value = false;
};

const onCanvasKeydown = (event: KeyboardEvent): void => {
  if (event.key === "ArrowLeft") yaw.value -= 0.1;
  else if (event.key === "ArrowRight") yaw.value += 0.1;
  else if (event.key === "ArrowUp") pitch.value = Math.min(MAX_PITCH, pitch.value + 0.05);
  else if (event.key === "ArrowDown") pitch.value = Math.max(MIN_PITCH, pitch.value - 0.05);
  else return;

  event.preventDefault();
  event.stopPropagation();
};

watch([lambda, separation], () => {
  fieldDirty = true;
  ensureLoop();
});

onMounted(() => {
  const el = canvas.value;
  if (!el) return;
  ctx = el.getContext("2d");
  if (!ctx) return;

  rebuildField();
  fieldDirty = false;
  resizeCanvas();
  draw();

  resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
    ensureLoop();
  });
  if (root.value) resizeObserver.observe(root.value);
  resumeTimer = globalThis.setInterval(ensureLoop, 400);
  document.addEventListener("visibilitychange", ensureLoop);
  ensureLoop();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  raf = 0;
  clearInterval(resumeTimer);
  resizeObserver?.disconnect();
  document.removeEventListener("visibilitychange", ensureLoop);
});
</script>

<template>
  <div ref="root" class="wi-water-lab">
    <div class="wi-water-view">
      <div class="wi-water-stage">
        <canvas
          ref="canvas"
          class="wi-water-canvas"
          :class="{ 'wi-water-canvas-dragging': dragging }"
          role="img"
          aria-label="两列同频同相水波形成的三维干涉水面。可拖动旋转视角，方向键也可调整视角。"
          :data-yaw="yaw.toFixed(2)"
          :data-pitch="pitch.toFixed(2)"
          tabindex="0"
          @pointerdown.stop="onPointerDown"
          @pointermove.stop="onPointerMove"
          @pointerup.stop="endDrag"
          @pointercancel.stop="endDrag"
          @lostpointercapture="endDrag"
          @keydown="onCanvasKeydown"
        />
      </div>
      <div class="wi-water-legend">
        <span class="wi-water-legend-item">
          <span class="wi-water-swatch wi-water-swatch-weak" aria-hidden="true"></span>
          暗蓝：合振幅小
        </span>
        <span class="wi-water-legend-item">
          <span class="wi-water-swatch wi-water-swatch-strong" aria-hidden="true"></span>
          金亮：合振幅大
        </span>
        <span class="wi-water-legend-item">高度：此刻水面位移</span>
      </div>
    </div>

    <div class="wi-water-panel">
      <div class="wi-water-probe">
        <div class="wi-water-probe-head">
          <span class="wi-water-badge">P</span>
          <span>探测点</span>
        </div>
        <div class="wi-water-values">
          <div class="wi-water-value-row">
            <span class="wi-water-value-label"><Latex tex="\Delta r=r_1-r_2" /></span>
            <span class="wi-water-value-number"> {{ deltaText }}<Latex tex="\ \text{m}" /> </span>
          </div>
          <div class="wi-water-value-row">
            <span class="wi-water-value-label"><Latex tex="\dfrac{\Delta r}{\lambda}" /></span>
            <span class="wi-water-value-number">{{ ratioText }}</span>
          </div>
          <div class="wi-water-value-row">
            <span class="wi-water-value-label"><Latex tex="A_{\text{合}}" /></span>
            <span class="wi-water-value-number"> {{ amplitudeText }}<Latex tex="\ A_0" /> </span>
          </div>
        </div>
        <div class="wi-water-state" :class="`wi-water-state-${probeState.tone}`">
          {{ probeState.label }}
        </div>
      </div>

      <div class="wi-water-sliders">
        <div class="wi-water-slider">
          <CourseSlider
            v-model="lambda"
            :min="0.28"
            :max="0.68"
            :step="0.01"
            label="波长"
            label-tex="\lambda"
            label-width="3.7rem"
            accent="gold"
            layout="tight"
            aria-label="波长 lambda"
          >
            <template #value>
              <span class="wi-water-slider-value">
                {{ lambda.toFixed(2) }}<Latex tex="\ \text{m}" />
              </span>
            </template>
          </CourseSlider>
        </div>
        <div class="wi-water-slider">
          <CourseSlider
            v-model="separation"
            :min="0.4"
            :max="1"
            :step="0.02"
            label="间距"
            label-tex="d"
            label-width="3.7rem"
            accent="blue"
            layout="tight"
            aria-label="双源间距 d"
          >
            <template #value>
              <span class="wi-water-slider-value">
                {{ separation.toFixed(2) }}<Latex tex="\ \text{m}" />
              </span>
            </template>
          </CourseSlider>
        </div>
      </div>

      <div class="wi-water-foot">
        <button type="button" class="wi-water-reset" @click.stop="resetView" @pointerdown.stop>
          重置视角
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wi-water-lab {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 11.4rem;
  gap: 0.55rem;
  align-items: stretch;

  width: 100%;
  min-width: 0;
  max-width: 880px;
  margin: 0 auto;
}

.wi-water-view {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  min-width: 0;
}

.wi-water-stage {
  position: relative;

  overflow: hidden;

  width: 100%;
  aspect-ratio: 680 / 372;
  border: 1px solid rgb(125 211 252 / 17%);
  border-radius: 0.95rem;

  background: radial-gradient(circle at 50% 48%, rgb(13 43 69 / 92%), rgb(6 15 28 / 97%) 72%);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 5%);
}

.wi-water-canvas {
  display: block;

  width: 100%;
  height: 100%;

  outline: none;

  cursor: grab;
  touch-action: none;
}

.wi-water-canvas:focus-visible {
  box-shadow: inset 0 0 0 2px rgb(226 168 70 / 78%);
}

.wi-water-canvas-dragging {
  cursor: grabbing;
}

.wi-water-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.8rem;
  align-items: center;
  justify-content: center;

  min-height: 1.15rem;

  color: var(--c-text-dim);

  font-size: 0.68rem;
  line-height: 1.35;
}

.wi-water-legend-item {
  display: inline-flex;
  gap: 0.28rem;
  align-items: center;
  white-space: nowrap;
}

.wi-water-swatch {
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
}

.wi-water-swatch-weak {
  background: #396c8b;
}

.wi-water-swatch-strong {
  background: #e2a846;
}

.wi-water-panel {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  min-width: 0;
  padding: 0.5rem 0.52rem 0.4rem;
  border: 1px solid rgb(148 163 184 / 17%);
  border-radius: 0.95rem;

  background: rgb(15 23 42 / 50%);
}

.wi-water-probe {
  display: flex;
  flex-direction: column;
  gap: 0.16rem;
  min-width: 0;
}

.wi-water-probe-head {
  display: flex;
  gap: 0.32rem;
  align-items: center;

  color: var(--c-text-dim);

  font-size: 0.7rem;
  line-height: 1.2;
}

.wi-water-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 1.18rem;
  height: 1.18rem;
  border: 1.5px solid currentcolor;
  border-radius: 50%;

  color: var(--c-text);

  font-weight: 700;
  font-size: 0.74rem;
}

.wi-water-values {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.wi-water-value-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.3rem;
  align-items: baseline;

  min-width: 0;

  line-height: 1.35;
}

.wi-water-value-label {
  min-width: 0;
  color: var(--c-text-dim);
  font-size: 0.72rem;
}

.wi-water-value-number {
  color: var(--c-text);
  font-size: 0.82rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.wi-water-state {
  align-self: flex-start;

  padding: 0.08rem 0.48rem 0.12rem;
  border: 1px solid transparent;
  border-radius: 0.45rem;

  font-weight: 700;
  font-size: 0.76rem;
  line-height: 1.35;
}

.wi-water-state-strong {
  border-color: rgb(226 168 70 / 32%);
  background: rgb(226 168 70 / 14%);
  color: var(--c-accent);
}

.wi-water-state-weak {
  border-color: rgb(96 165 250 / 30%);
  background: rgb(96 165 250 / 12%);
  color: var(--c-velocity);
}

.wi-water-state-middle {
  border-color: rgb(148 163 184 / 28%);
  background: rgb(148 163 184 / 8%);
  color: var(--c-text-dim);
}

.wi-water-sliders {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  min-width: 0;
  margin-top: 0.05rem;
}

.wi-water-slider {
  min-width: 0;
}

.wi-water-slider-value {
  display: inline-flex;
  align-items: baseline;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.wi-water-slider-value :deep(.katex) {
  font-size: 0.9em;
}

.wi-water-foot {
  display: flex;
  justify-content: flex-end;
  margin-top: auto;
}

.wi-water-reset {
  padding: 0.22rem 0.55rem;
  border: 1px solid rgb(148 163 184 / 26%);
  border-radius: 0.5rem;

  background: rgb(15 23 42 / 58%);
  color: var(--c-text-dim);

  font: inherit;
  font-size: 0.68rem;
  line-height: 1.3;

  cursor: pointer;
}

.wi-water-reset:hover {
  border-color: rgb(226 168 70 / 52%);
  color: var(--c-text);
}
</style>
