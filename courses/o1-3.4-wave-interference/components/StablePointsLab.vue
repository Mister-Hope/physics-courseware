<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

import { buildInterferenceBuffers, paintInterferenceField } from "../utils/interferenceField";
import type { InterferenceBuffers } from "../utils/interferenceField";

const { showM = false, showN = false } = defineProps<{ showM?: boolean; showN?: boolean }>();

const W = 520;
const H = 250;
const LAMBDA = 52;
const CX = 260;
const SY = 145;
const D = 2 * LAMBDA;
const S1X = CX - D / 2;
const S2X = CX + D / 2;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));

const M = { x: 203.45, y: 58 };
const N = { x: 285.95, y: 58 };

const TRACE_W = 360;
const TRACE_H = 64;
const TRACE_AMP = 9.5;

const root = ref<HTMLElement | null>(null);
const fieldCanvas = ref<HTMLCanvasElement | null>(null);
const traceM = ref<HTMLCanvasElement | null>(null);
const traceN = ref<HTMLCanvasElement | null>(null);

let fieldCtx: CanvasRenderingContext2D | null = null;
let ctxM: CanvasRenderingContext2D | null = null;
let ctxN: CanvasRenderingContext2D | null = null;
let buffers: InterferenceBuffers | null = null;
let frame: ImageData | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let phase = 0;
let resizeObserver: ResizeObserver | undefined;

/* oxlint-disable-next-line max-statements -- 三组曲线共用同一逐像素轨迹笔，拆开只是复制坐标循环 */
const drawTrace = (ctx: CanvasRenderingContext2D, kind: "M" | "N", currentPhase: number): void => {
  ctx.clearRect(0, 0, TRACE_W, TRACE_H);
  ctx.fillStyle = "#08101f";
  ctx.fillRect(0, 0, TRACE_W, TRACE_H);

  const mid = TRACE_H / 2;
  ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, mid);
  ctx.lineTo(TRACE_W, mid);
  ctx.stroke();

  const valueAt = (angle: number): { w1: number; w2: number; sum: number } => {
    const c = Math.cos(angle);
    return { w1: c, w2: kind === "M" ? c : -c, sum: kind === "M" ? 2 * c : 0 };
  };

  const strokes: { color: string; width: number; dash: number[]; pick: "w1" | "w2" | "sum" }[] = [
    { color: "#e2a846", width: 2.2, dash: [], pick: "w1" },
    { color: "#60a5fa", width: 2.2, dash: kind === "N" ? [4, 4] : [], pick: "w2" },
    { color: "#eef4ff", width: 3.2, dash: [], pick: "sum" },
  ];

  for (const stroke of strokes) {
    ctx.beginPath();
    for (let x = 0; x <= TRACE_W; x += 2) {
      const angle = (x / TRACE_W) * Math.PI * 2;
      const y = mid - valueAt(angle)[stroke.pick] * TRACE_AMP;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = stroke.color;
    ctx.setLineDash(stroke.dash);
    ctx.lineJoin = "round";
    ctx.globalAlpha = 0.18;
    ctx.lineWidth = stroke.width + 5;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = stroke.width;
    ctx.stroke();
  }
  ctx.setLineDash([]);

  const cursorX = (currentPhase / (Math.PI * 2)) * TRACE_W;
  ctx.strokeStyle = "rgba(238, 244, 255, 0.28)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(cursorX, 0);
  ctx.lineTo(cursorX, TRACE_H);
  ctx.stroke();

  const { sum } = valueAt(currentPhase);
  const dotY = mid - sum * TRACE_AMP;
  ctx.globalAlpha = 0.24;
  ctx.beginPath();
  ctx.arc(cursorX, dotY, 11, 0, Math.PI * 2);
  ctx.fillStyle = "#eef4ff";
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(cursorX, dotY, 5, 0, Math.PI * 2);
  ctx.fillStyle = "#eef4ff";
  ctx.fill();
};

const draw = (currentPhase: number): void => {
  if (!fieldCtx || !buffers || !frame) return;
  paintInterferenceField(buffers, frame, currentPhase);
  fieldCtx.putImageData(frame, 0, 0);
  if (ctxM && showM) drawTrace(ctxM, "M", currentPhase);
  if (ctxN && showN) drawTrace(ctxN, "N", currentPhase);
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  phase = (phase + dt * 2.15) % (Math.PI * 2);
  draw(phase);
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
  if (!target) return;
  fieldCtx = fieldCanvas.value?.getContext("2d") ?? null;
  ctxM = traceM.value?.getContext("2d") ?? null;
  ctxN = traceN.value?.getContext("2d") ?? null;
  ctxM?.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
  ctxN?.setTransform(PIXEL_SCALE, 0, 0, PIXEL_SCALE, 0, 0);
  if (!fieldCtx) return;

  buffers = buildInterferenceBuffers(
    W * PIXEL_SCALE,
    H * PIXEL_SCALE,
    LAMBDA * PIXEL_SCALE,
    S1X * PIXEL_SCALE,
    S2X * PIXEL_SCALE,
    SY * PIXEL_SCALE,
  );
  frame = fieldCtx.createImageData(W * PIXEL_SCALE, H * PIXEL_SCALE);
  draw(phase);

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
  <div ref="root" class="wi-stable-lab">
    <div class="wi-stable-field-wrap">
      <canvas
        ref="fieldCanvas"
        :width="W * PIXEL_SCALE"
        :height="H * PIXEL_SCALE"
        class="wi-stable-field"
      />
      <svg class="wi-stable-overlay" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
        <defs>
          <radialGradient id="wi-st-halo-source">
            <stop offset="0" stop-color="#fff2c2" stop-opacity="0.8" />
            <stop offset="0.38" stop-color="#e2a846" stop-opacity="0.36" />
            <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="wi-st-halo-strong">
            <stop offset="0" stop-color="#fff8dc" stop-opacity="0.7" />
            <stop offset="0.42" stop-color="#f0c66f" stop-opacity="0.3" />
            <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="wi-st-halo-weak">
            <stop offset="0" stop-color="#eaf5ff" stop-opacity="0.7" />
            <stop offset="0.42" stop-color="#8fc6ff" stop-opacity="0.28" />
            <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle :cx="S1X" :cy="SY" r="23" fill="url(#wi-st-halo-source)" />
        <circle :cx="S2X" :cy="SY" r="23" fill="url(#wi-st-halo-source)" />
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
          :y="SY + 35"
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
          :y="SY + 35"
          font-size="24"
          font-family="KaTeX_Math"
          font-style="italic"
          fill="var(--c-accent)"
        >
          S<tspan dy="4" font-size="15">2</tspan>
        </text>

        <circle :cx="M.x" :cy="M.y" r="25" fill="url(#wi-st-halo-strong)" />
        <circle :cx="N.x" :cy="N.y" r="25" fill="url(#wi-st-halo-weak)" />
        <circle :cx="M.x" :cy="M.y" r="10" fill="none" stroke="#eef4ff" stroke-width="2.6" />
        <circle :cx="M.x" :cy="M.y" r="3.2" fill="#eef4ff" />
        <text
          :x="M.x - 4"
          :y="M.y - 18"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="26"
          fill="#eef4ff"
        >
          M
        </text>
        <circle :cx="N.x" :cy="N.y" r="10" fill="none" stroke="#eef4ff" stroke-width="2.6" />
        <circle :cx="N.x" :cy="N.y" r="3.2" fill="#eef4ff" />
        <text
          :x="N.x + 8"
          :y="N.y - 18"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="26"
          fill="#eef4ff"
        >
          N
        </text>
      </svg>
    </div>

    <div class="wi-stable-traces">
      <div class="wi-trace-legend" aria-hidden="true">
        <span><i class="wi-dot wi-dot-1" /><Latex tex="y_1" /></span>
        <span><i class="wi-dot wi-dot-2" /><Latex tex="y_2" /></span>
        <span><i class="wi-dot wi-dot-sum" /><Latex tex="y_1+y_2" /></span>
      </div>
      <div class="wi-trace-head">
        <span class="wi-trace-point"><Latex tex="M" /></span>
        <span class="wi-trace-badge wi-trace-badge-strong" :class="{ 'is-shown': showM }"
          >同相 · 始终加强</span
        >
      </div>
      <div class="wi-trace-frame" :class="{ 'is-shown': showM }">
        <canvas ref="traceM" :width="TRACE_W * PIXEL_SCALE" :height="TRACE_H * PIXEL_SCALE" />
      </div>
      <div class="wi-trace-head">
        <span class="wi-trace-point"><Latex tex="N" /></span>
        <span class="wi-trace-badge wi-trace-badge-weak" :class="{ 'is-shown': showN }"
          >反相 · 始终减弱</span
        >
      </div>
      <div class="wi-trace-frame" :class="{ 'is-shown': showN }">
        <canvas ref="traceN" :width="TRACE_W * PIXEL_SCALE" :height="TRACE_H * PIXEL_SCALE" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.wi-stable-lab {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  gap: 0.75rem;
  align-items: center;

  width: 100%;
}

.wi-stable-field-wrap {
  position: relative;

  overflow: hidden;

  border-radius: 0.9rem;

  background: #080d1c;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.wi-stable-field {
  display: block;
  width: 100%;
  height: auto;
}

.wi-stable-overlay {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  pointer-events: none;
}

.wi-stable-traces {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.wi-trace-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.85rem;
  align-items: center;

  margin-bottom: 0.05rem;

  color: var(--c-text-dim);

  font-size: 0.68rem;
}

.wi-trace-legend span {
  display: inline-flex;
  gap: 0.28rem;
  align-items: center;
}

.wi-dot {
  display: inline-block;
  width: 15px;
  height: 3px;
  border-radius: 2px;
}

.wi-dot-1 {
  background: #e2a846;
  box-shadow: 0 0 8px rgb(226 168 70 / 45%);
}

.wi-dot-2 {
  background: #60a5fa;
  box-shadow: 0 0 8px rgb(96 165 250 / 45%);
}

.wi-dot-sum {
  background: #eef4ff;
  box-shadow: 0 0 8px rgb(238 244 255 / 40%);
}

.wi-trace-head {
  display: flex;
  gap: 0.45rem;
  align-items: center;

  min-height: 29px;

  font-size: 0.72rem;
}

.wi-trace-point {
  color: #eef4ff;
}

.wi-trace-badge {
  padding: 0.12rem 0.52rem;
  border-radius: 999px;

  font-size: 0.64rem;
  line-height: 1.45;
  white-space: nowrap;

  transition: opacity 180ms ease;
}

.wi-trace-badge-strong {
  border: 1px solid rgb(226 168 70 / 32%);
  background: rgb(226 168 70 / 16%);
  color: #f9d58a;
}

.wi-trace-badge-weak {
  border: 1px solid rgb(96 165 250 / 28%);
  background: rgb(96 165 250 / 13%);
  color: #bcd1ff;
}

.wi-trace-badge:not(.is-shown) {
  opacity: 0;
  visibility: hidden;
}

.wi-trace-frame {
  overflow: hidden;

  height: 62px;
  border-radius: 0.55rem;

  background: #08101f;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 14%);
}

.wi-trace-frame canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.wi-trace-frame:not(.is-shown) {
  visibility: hidden;
}
</style>
