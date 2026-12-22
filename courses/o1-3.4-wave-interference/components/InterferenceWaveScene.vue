<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

import { buildInterferenceBuffers, paintInterferenceField } from "../utils/interferenceField";
import type { InterferenceBuffers } from "../utils/interferenceField";

const W = 760;
const H = 280;
const LAMBDA = 50;
const CX = 380;
const SY = 210;
const D = 150;
const S1X = CX - D / 2;
const S2X = CX + D / 2;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let buffers: InterferenceBuffers | null = null;
let frame: ImageData | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let phase = 0;
let resizeObserver: ResizeObserver | undefined;

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden || !ctx || !buffers || !frame)
    return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  phase = (phase + dt * 1.12) % (Math.PI * 2);
  paintInterferenceField(buffers, frame, phase);
  ctx.putImageData(frame, 0, 0);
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
  buffers = buildInterferenceBuffers(
    W * PIXEL_SCALE,
    H * PIXEL_SCALE,
    LAMBDA * PIXEL_SCALE,
    S1X * PIXEL_SCALE,
    S2X * PIXEL_SCALE,
    SY * PIXEL_SCALE,
  );
  frame = ctx.createImageData(W * PIXEL_SCALE, H * PIXEL_SCALE);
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
  <div ref="root" class="wi-field-scene">
    <canvas
      ref="canvas"
      :width="W * PIXEL_SCALE"
      :height="H * PIXEL_SCALE"
      class="wi-field-canvas"
    />
    <svg class="wi-field-overlay" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
      <circle
        :cx="S1X"
        :cy="SY"
        r="6"
        fill="var(--c-accent)"
        stroke="#fff4d4"
        stroke-width="1.6"
      />
      <circle
        :cx="S2X"
        :cy="SY"
        r="6"
        fill="var(--c-accent)"
        stroke="#fff4d4"
        stroke-width="1.6"
      />
      <text
        :x="S1X - 12"
        :y="SY + 38"
        text-anchor="end"
        font-size="24"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent)"
      >
        S<tspan dy="4" font-size="15">1</tspan>
      </text>
      <text
        :x="S2X + 12"
        :y="SY + 38"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="24"
        fill="var(--c-accent)"
      >
        S<tspan dy="4" font-size="15">2</tspan>
      </text>
    </svg>
  </div>
</template>

<style scoped>
.wi-field-scene {
  position: relative;

  overflow: hidden;

  width: 100%;
  border-radius: 0.9rem;

  background: #080d1c;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.wi-field-canvas {
  display: block;
  width: 100%;
  height: auto;
}

.wi-field-overlay {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  pointer-events: none;
}

.wi-field-overlay text {
  user-select: none;
}
</style>
