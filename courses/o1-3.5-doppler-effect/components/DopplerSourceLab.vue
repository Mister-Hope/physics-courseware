<!-- 波源运动：连续画出移动波源发出的波前；拖动滑块实时改变前方/后方波长与接收频率 -->
<template>
  <div ref="root" class="dp-src-lab">
    <div class="dp-src-freq">波源振动频率 <Latex tex="f_0=2.00\,\text{Hz}" />（不变）</div>
    <canvas ref="canvas" :width="W" :height="H" class="dp-src-canvas" aria-hidden="true" />

    <div class="dp-src-controls">
      <CourseSlider
        v-model="ratio"
        :min="0"
        :max="0.6"
        :step="0.05"
        label="波源速度"
        label-tex="v_s/v"
        label-width="7.6rem"
        accent="gold"
        aria-label="波源速度与波速之比"
      />
      <div class="dp-src-speed"><Latex :tex="`v_s=${vs.toFixed(2)}\\,\\text{m/s}`" /></div>
    </div>

    <div class="dp-src-reads">
      <div class="dp-src-read dp-src-away">
        <div class="dp-src-read-head"><Latex tex="B" />（后方）</div>
        <div class="dp-src-read-value">
          <Latex :tex="`\\lambda_B=${backLambda.toFixed(2)}\\,\\text{m}`" />
        </div>
        <div class="dp-src-read-value">
          <Latex :tex="`f_B=${backF.toFixed(2)}\\,\\text{Hz}`" />
        </div>
      </div>
      <div class="dp-src-read dp-src-front">
        <div class="dp-src-read-head"><Latex tex="A" />（前方）</div>
        <div class="dp-src-read-value">
          <Latex :tex="`\\lambda_A=${frontLambda.toFixed(2)}\\,\\text{m}`" />
        </div>
        <div class="dp-src-read-value">
          <Latex :tex="`f_A=${frontF.toFixed(2)}\\,\\text{Hz}`" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const W = 760;
const H = 236;
const Y = 125;
const F0 = 2;
const VELOCITY = 4;
const LAMBDA = 2;
const PERIOD = 1 / F0;
const LAMBDA_PX = 72;
const V_PX = LAMBDA_PX * F0;
const START_X = 148;
const END_X = 655;
const PREWARM = 2.5;
const FADE_TIME = 0.28;

const ratio = ref(0.3);

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let rafCtxTime = 0;
let lastRatio = -1;
let nextEmit = 0;
let sourceX = START_X;
let waves: { x: number; born: number }[] = [];
let sceneAlpha = 1;
let fadeState: "run" | "out" | "in" = "run";
let resizeObserver: ResizeObserver | undefined;

const vs = computed(() => ratio.value * VELOCITY);
const frontLambda = computed(() => LAMBDA * (1 - ratio.value));
const backLambda = computed(() => LAMBDA * (1 + ratio.value));
const frontF = computed(() => F0 / (1 - ratio.value));
const backF = computed(() => F0 / (1 + ratio.value));

const sourceAt = (time: number, r: number): number => START_X + V_PX * r * time;

const resetField = (): void => {
  rafCtxTime = PREWARM;
  waves = [];
  const first = Math.floor(PREWARM / PERIOD);
  for (let k = 0; k < first; k++) {
    const born = k * PERIOD;
    waves.push({ x: sourceAt(born, ratio.value), born });
  }
  sourceX = sourceAt(PREWARM, ratio.value);
  nextEmit = first * PERIOD;
};

const drawArrow = (x: number, alpha: number): void => {
  if (!ctx || alpha <= 0) return;
  const end = Math.min(W - 24, x + 34 + ratio.value * 76);
  ctx.save();
  ctx.strokeStyle = `rgba(255, 225, 164, ${alpha})`;
  ctx.fillStyle = `rgba(255, 225, 164, ${alpha})`;
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255, 206, 122, 0.55)";
  ctx.shadowBlur = 9;
  ctx.beginPath();
  ctx.moveTo(x, 90);
  ctx.lineTo(end, 90);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(end, 90);
  ctx.lineTo(end - 9, 85.5);
  ctx.lineTo(end - 9, 94.5);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
};

/* oxlint-disable-next-line max-statements -- 波前、标记、波源光晕共用一个 760×236 画布，拆开需传递大量局部坐标 */
const draw = (): void => {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "rgba(9, 16, 32, 0.96)");
  bg.addColorStop(1, "rgba(7, 12, 26, 0.96)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const ambient = ctx.createRadialGradient(sourceX, Y, 8, sourceX, Y, W * 0.6);
  ambient.addColorStop(0, "rgba(255, 190, 92, 0.14)");
  ambient.addColorStop(0.46, "rgba(255, 190, 92, 0.04)");
  ambient.addColorStop(1, "rgba(255, 190, 92, 0)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.26)";
  ctx.setLineDash([4, 6]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(22, Y);
  ctx.lineTo(W - 18, Y);
  ctx.stroke();
  ctx.restore();

  // 连续发出的波前：圆心停在发射时的位置，半径随传播时间增大。
  ctx.save();
  ctx.lineCap = "round";
  for (const wave of waves) {
    const r = V_PX * (rafCtxTime - wave.born);
    if (r <= 0 || r > 1100) continue;
    const alpha = Math.max(0.14, 0.78 - r / 1500) * sceneAlpha;
    if (alpha <= 0) continue;

    const sheen = ctx.createLinearGradient(wave.x - r, Y - r, wave.x + r, Y + r);
    sheen.addColorStop(0, `rgba(255, 233, 182, ${alpha})`);
    sheen.addColorStop(0.5, `rgba(238, 180, 86, ${alpha})`);
    sheen.addColorStop(1, `rgba(184, 121, 39, ${alpha})`);
    ctx.beginPath();
    ctx.arc(wave.x, Y, r, 0, Math.PI * 2);
    ctx.strokeStyle = sheen;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.7 + Math.max(0, 1 - r / 700) * 0.9;
    ctx.stroke();
  }
  ctx.restore();

  for (const ox of [38, 730]) {
    const observerGlow = ctx.createRadialGradient(ox, Y, 0, ox, Y, 20);
    observerGlow.addColorStop(0, "rgba(96, 165, 250, 0.5)");
    observerGlow.addColorStop(1, "rgba(96, 165, 250, 0)");
    ctx.fillStyle = observerGlow;
    ctx.beginPath();
    ctx.arc(ox, Y, 20, 0, Math.PI * 2);
    ctx.fill();
  }

  // 观察者 B（后方）
  ctx.fillStyle = "#60a5fa";
  ctx.beginPath();
  ctx.arc(38, Y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.beginPath();
  ctx.arc(35.6, Y - 2.8, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(233, 239, 251, 0.86)";
  ctx.font = "italic 15px KaTeX_Math, serif";
  ctx.textAlign = "center";
  ctx.fillText("B", 38, Y + 36);
  ctx.fillStyle = "rgba(177, 190, 211, 0.76)";
  ctx.font = "13px sans-serif";
  ctx.fillText("后方", 38, Y + 54);

  // 观察者 A（前方）
  ctx.fillStyle = "#60a5fa";
  ctx.beginPath();
  ctx.arc(730, Y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  ctx.beginPath();
  ctx.arc(727.6, Y - 2.8, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(233, 239, 251, 0.86)";
  ctx.font = "italic 15px KaTeX_Math, serif";
  ctx.fillText("A", 730, Y + 36);
  ctx.fillStyle = "rgba(177, 190, 211, 0.76)";
  ctx.font = "13px sans-serif";
  ctx.fillText("前方", 730, Y + 54);

  // 波源光晕
  ctx.save();
  ctx.globalAlpha = sceneAlpha;
  const glow = ctx.createRadialGradient(sourceX, Y, 2, sourceX, Y, 26);
  glow.addColorStop(0, "rgba(255, 197, 99, 0.82)");
  glow.addColorStop(1, "rgba(255, 197, 99, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sourceX, Y, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffcf7a";
  ctx.beginPath();
  ctx.arc(sourceX, Y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 232, 189, 0.95)";
  ctx.beginPath();
  ctx.arc(sourceX, Y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 224, 150, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(sourceX, Y, 13 + 2 * Math.sin(rafCtxTime * Math.PI * 4), 0, Math.PI * 2);
  ctx.stroke();

  drawArrow(sourceX + 13, 0.85);
  ctx.fillStyle = "rgba(233, 239, 251, 0.86)";
  ctx.font = "14px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("波源", sourceX, Y + 38);
  ctx.restore();
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  if (ratio.value === lastRatio) {
    if (fadeState === "out") {
      sceneAlpha = Math.max(0, sceneAlpha - dt / FADE_TIME);
      if (sceneAlpha <= 0) {
        resetField();
        fadeState = "in";
      }
    } else if (fadeState === "in") {
      sceneAlpha = Math.min(1, sceneAlpha + dt / FADE_TIME);
      if (sceneAlpha >= 1) fadeState = "run";
    }

    if (fadeState !== "out") {
      rafCtxTime += dt;
      sourceX = sourceAt(rafCtxTime, ratio.value);
      if (sourceX > END_X) {
        fadeState = "out";
      } else {
        while (rafCtxTime >= nextEmit) {
          waves.push({ x: sourceX, born: rafCtxTime });
          nextEmit += PERIOD;
        }
        waves = waves.filter((wave) => V_PX * (rafCtxTime - wave.born) < 1100);
      }
    }
  } else {
    lastRatio = ratio.value;
    resetField();
    sceneAlpha = 1;
    fadeState = "run";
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

onMounted(() => {
  const el = canvas.value;
  const target = root.value;
  if (!el || !target) return;
  ctx = el.getContext("2d");
  if (!ctx) return;
  lastRatio = ratio.value;
  resetField();
  draw();
  resizeObserver = new ResizeObserver(ensureLoop);
  resizeObserver.observe(target);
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

<style scoped>
.dp-src-lab {
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 0.32rem;

  width: 100%;
  min-width: 0;
}

.dp-src-canvas {
  display: block;

  width: 100%;
  height: auto;
  border-radius: 0.75rem;

  background: #080d1c;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.dp-src-freq {
  position: absolute;
  top: 0.42rem;
  left: 0.72rem;
  z-index: 1;

  color: rgb(203 213 225 / 72%);

  font-size: 0.6rem;
  line-height: 1;

  pointer-events: none;
}

.dp-src-freq :deep(.katex) {
  font-size: 1.08em;
}

.dp-src-controls {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.9rem;
  align-items: center;

  padding: 0 0.1rem;
}

.dp-src-speed {
  min-width: 6.3rem;

  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.dp-src-reads {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  width: 100%;
}

.dp-src-read {
  display: flex;
  gap: 0.7rem;
  align-items: center;
  justify-content: center;

  min-width: 0;
  padding: 0.28rem 0.6rem;
  border: 1px solid rgb(148 163 184 / 15%);
  border-radius: 0.6rem;

  background: rgb(15 23 42 / 55%);

  font-size: 0.78rem;
  line-height: 1.35;
  white-space: nowrap;
}

.dp-src-read-head {
  color: var(--c-text-dim);
}

.dp-src-read-value {
  color: var(--c-text);
}

.dp-src-front .dp-src-read-head {
  color: var(--c-accent);
}

.dp-src-away .dp-src-read-head {
  color: var(--c-velocity);
}
</style>
