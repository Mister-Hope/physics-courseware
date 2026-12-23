<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const W = 720;
const H = 210;
const LANES = [35, 105, 175];
const AMP = 19;
const WAVELENGTH = 160;
const OMEGA = 2.35;
const START_X = 108;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let phase = 0;
let resizeObserver: ResizeObserver | undefined;

const strokeWave = (level: number, color: string, sign: number): void => {
  if (!ctx) return;
  ctx.beginPath();
  for (let x = START_X; x <= W; x += 2) {
    const theta = ((x - START_X) / WAVELENGTH) * Math.PI * 2 - phase;
    const y = level - AMP * sign * Math.sin(theta);
    if (x === START_X) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  const sheen = ctx.createLinearGradient(0, level - AMP, 0, level + AMP);
  sheen.addColorStop(0, sign > 0 ? "#ffedc2" : "#cfe6ff");
  sheen.addColorStop(0.55, color);
  sheen.addColorStop(1, color);
  ctx.strokeStyle = sheen;
  ctx.lineJoin = "round";
  ctx.globalAlpha = 0.16;
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 3.2;
  ctx.stroke();
};

/* oxlint-disable-next-line max-statements -- 三层波形共用同一条相位曲线，合成线需要三层柔光描边 */
const draw = (): void => {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
  ctx.lineWidth = 1.3;
  for (const y of [70, 140]) {
    ctx.beginPath();
    ctx.moveTo(84, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
  ctx.setLineDash([4, 5]);
  for (const y of LANES) {
    ctx.beginPath();
    ctx.moveTo(START_X, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  strokeWave(LANES[0], "#e2a846", 1);
  strokeWave(LANES[1], "#60a5fa", -1);

  ctx.beginPath();
  ctx.moveTo(START_X, LANES[2]);
  ctx.lineTo(W, LANES[2]);
  ctx.strokeStyle = "#eef4ff";
  ctx.globalAlpha = 0.12;
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.globalAlpha = 0.24;
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 3.8;
  ctx.stroke();
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden || !ctx) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  phase = (phase + dt * OMEGA) % (Math.PI * 2);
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
  const target = root.value;
  const el = canvas.value;
  if (!target || !el) return;
  ctx = el.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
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

<template>
  <div ref="root" class="wi-anc-lab">
    <canvas ref="canvas" :width="W * PIXEL_SCALE" :height="H * PIXEL_SCALE" class="wi-anc-canvas" />
    <svg class="wi-anc-overlay" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
      <text x="12" y="45" font-size="24" fill="#e2a846" font-family="system-ui, sans-serif">
        噪声
      </text>
      <text x="12" y="115" font-size="24" fill="#60a5fa" font-family="system-ui, sans-serif">
        反相波
      </text>
      <text x="12" y="185" font-size="24" fill="#eef4ff" font-family="system-ui, sans-serif">
        合成
      </text>
    </svg>
  </div>
</template>

<style scoped>
.wi-anc-lab {
  position: relative;

  overflow: hidden;

  width: 100%;
  border-radius: 0.9rem;

  background: radial-gradient(ellipse at 50% 52%, #0c1d31 0%, #081422 55%, #060e1a 100%);
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.wi-anc-canvas {
  display: block;
  width: 100%;
  height: auto;
}

.wi-anc-overlay {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  pointer-events: none;
}

.wi-anc-overlay text {
  user-select: none;
}
</style>
