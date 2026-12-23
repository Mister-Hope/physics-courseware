<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const W = 720;
const H = 290;
const LANES = [52, 142, 232];
const AMP = 23;
const SIGMA = 42;
const SPEED = 90;
const CYCLE = 4.8;
const FADE_IN = 0.45;
const FADE_OUT = 0.6;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let elapsed = 0;
let resizeObserver: ResizeObserver | undefined;

const pulse = (x: number, center: number): number => {
  const d = (x - center) / SIGMA;
  return Math.exp(-d * d);
};

const smoothstep = (progress: number): number => {
  const p = Math.min(1, Math.max(0, progress));
  return p * p * (3 - 2 * p);
};

const draw = (t: number): void => {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#08101f";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
  ctx.lineWidth = 1.3;
  for (const y of LANES) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  const p1 = 160 + SPEED * t;
  const p2 = 560 - SPEED * t;
  // 相遇结束后两列波先淡出，下一轮再从零幅度淡入，避免位置和振幅同时瞬间跳回。
  const fade = smoothstep(t / FADE_IN) * smoothstep((CYCLE - t) / FADE_OUT);

  const lanes: {
    y: number;
    color: string;
    dash: number[];
    value: (g1: number, g2: number) => number;
  }[] = [
    { y: LANES[0], color: "#e2a846", dash: [], value: (g1) => g1 },
    { y: LANES[1], color: "#60a5fa", dash: [], value: (_g1, g2) => g2 },
    { y: LANES[2], color: "#eef4ff", dash: [], value: (g1, g2) => g1 + g2 },
  ];

  for (const lane of lanes) {
    ctx.beginPath();
    ctx.setLineDash(lane.dash);
    for (let x = 0; x <= W; x += 2) {
      const y = lane.y - AMP * fade * lane.value(pulse(x, p1), pulse(x, p2));
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = lane.color;
    ctx.lineWidth = lane.value === lanes[2].value ? 4 : 3.2;
    ctx.lineJoin = "round";
    ctx.stroke();
  }
  ctx.setLineDash([]);
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden || !ctx) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  elapsed = (elapsed + dt) % CYCLE;
  draw(elapsed);
  raf = requestAnimationFrame(tick);
};

const ensureLoop = (): void => {
  const el = root.value;
  if (raf || !el || el.getClientRects().length === 0 || document.hidden) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  const target = root.value;
  const el = canvas.value;
  if (!target || !el) return;
  ctx = el.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
  draw(elapsed);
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

<template>
  <div ref="root" class="wi-meet-lab">
    <canvas
      ref="canvas"
      :width="W * PIXEL_SCALE"
      :height="H * PIXEL_SCALE"
      class="wi-meet-canvas"
    />
    <svg class="wi-meet-overlay" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
      <text x="12" y="32" font-size="24" fill="#e2a846" font-family="system-ui, sans-serif">
        波 1
      </text>
      <text x="12" y="122" font-size="24" fill="#60a5fa" font-family="system-ui, sans-serif">
        波 2
      </text>
      <text x="12" y="212" font-size="24" fill="#eef4ff" font-family="system-ui, sans-serif">
        合成
      </text>
    </svg>
  </div>
</template>

<style scoped>
.wi-meet-lab {
  position: relative;

  overflow: hidden;

  width: 100%;
  border-radius: 0.9rem;

  background: #08101f;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.wi-meet-canvas {
  display: block;
  width: 100%;
  height: auto;
}

.wi-meet-overlay {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  pointer-events: none;
}
</style>
