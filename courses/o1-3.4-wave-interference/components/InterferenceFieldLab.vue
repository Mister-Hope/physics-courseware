<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import { buildInterferenceBuffers, paintInterferenceField } from "../utils/interferenceField";
import type { InterferenceBuffers } from "../utils/interferenceField";

const { reveal = false } = defineProps<{ reveal?: boolean }>();

const W = 540;
const H = 300;
const LAMBDA = 48;
const CX = 270;
const SY = 200;
const PROBE_Y = 50;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));

const ratio = ref(3);
const probeX = ref(212);

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let buffers: InterferenceBuffers | null = null;
let image: ImageData | null = null;
let cachedRatio = -1;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let phase = 0;
let resizeObserver: ResizeObserver | undefined;

const sources = computed(() => {
  const d = ratio.value * LAMBDA;
  return { s1x: CX - d / 2, s2x: CX + d / 2 };
});

const probe = computed(() => {
  const x = probeX.value;
  const { s1x, s2x } = sources.value;
  const r1 = Math.hypot(x - s1x, PROBE_Y - SY);
  const r2 = Math.hypot(x - s2x, PROBE_Y - SY);
  const q = Math.abs(r1 - r2) / LAMBDA;
  const frac = q - Math.round(q);
  const nearInteger = Math.abs(frac) < 0.03;
  const nearHalf = Math.abs(Math.abs(frac) - 0.5) < 0.03;
  return {
    x,
    y: PROBE_Y,
    q,
    amp: 2 * Math.abs(Math.cos(Math.PI * q)),
    state: nearInteger ? "加强点" : nearHalf ? "减弱点" : "一般点",
    kind: nearInteger ? "strong" : nearHalf ? "weak" : "middle",
  };
});

interface Curve {
  key: string;
  d: string;
}

const branchPath = (q: number, sign: 1 | -1, currentRatio: number): string => {
  if (q === 0) return `M ${CX} 0 L ${CX} ${H}`;
  const a = (q * LAMBDA) / 2;
  const c = (currentRatio * LAMBDA) / 2;
  const b = Math.sqrt(Math.max(c * c - a * a, 1e-6));
  const tYMin = Math.asinh((2 - SY) / b);
  const tYMax = Math.asinh((H - 2 - SY) / b);
  const maxX = W / 2 - 4;
  const tX = Math.acosh(Math.max(1, maxX / a));
  const t0 = Math.max(tYMin, -tX);
  const t1 = Math.min(tYMax, tX);
  if (t1 - t0 < 0.02) return "";

  const points: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const t = t0 + ((t1 - t0) * i) / 48;
    const x = CX + sign * a * Math.cosh(t);
    const y = SY + b * Math.sinh(t);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
};

const strongCurves = computed<Curve[]>(() => {
  const list: Curve[] = [];
  const r = ratio.value;
  for (let n = 0; n < r - 0.04; n++) {
    list.push({ key: `s${n}`, d: branchPath(n, 1, r) });
    if (n > 0) list.push({ key: `s${n}-left`, d: branchPath(n, -1, r) });
  }
  return list.filter((curve) => curve.d.length > 0);
});

const weakCurves = computed<Curve[]>(() => {
  const list: Curve[] = [];
  const r = ratio.value;
  for (let k = 0; k + 0.5 < r - 0.04; k++) {
    const q = k + 0.5;
    list.push(
      { key: `w${k}`, d: branchPath(q, 1, r) },
      { key: `w${k}-left`, d: branchPath(q, -1, r) },
    );
  }
  return list.filter((curve) => curve.d.length > 0);
});

const updateBuffers = (): void => {
  if (cachedRatio === ratio.value) return;
  cachedRatio = ratio.value;
  const { s1x, s2x } = sources.value;
  buffers = buildInterferenceBuffers(
    W * PIXEL_SCALE,
    H * PIXEL_SCALE,
    LAMBDA * PIXEL_SCALE,
    s1x * PIXEL_SCALE,
    s2x * PIXEL_SCALE,
    SY * PIXEL_SCALE,
  );
};

const draw = (): void => {
  if (!ctx || !buffers || !image) return;
  paintInterferenceField(buffers, image, phase);
  ctx.putImageData(image, 0, 0);
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  phase = (phase + dt * 1.3) % (Math.PI * 2);
  updateBuffers();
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
  image = ctx.createImageData(W * PIXEL_SCALE, H * PIXEL_SCALE);
  cachedRatio = -1;
  updateBuffers();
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

defineExpose({ probe });
</script>

<template>
  <div ref="root" class="wi-pd-lab">
    <div class="wi-pd-stage">
      <canvas
        ref="canvas"
        :width="W * PIXEL_SCALE"
        :height="H * PIXEL_SCALE"
        class="wi-pd-canvas"
      />
      <svg class="wi-pd-overlay" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
        <defs>
          <filter
            id="wi-pd-soft"
            filterUnits="userSpaceOnUse"
            x="-16"
            y="-16"
            width="572"
            height="332"
          >
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
          <radialGradient id="wi-pd-halo-gold">
            <stop offset="0" stop-color="#fff2c2" stop-opacity="0.8" />
            <stop offset="0.38" stop-color="#e2a846" stop-opacity="0.38" />
            <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="wi-pd-halo-white">
            <stop offset="0" stop-color="#ffffff" stop-opacity="0.72" />
            <stop offset="0.42" stop-color="#9fcaff" stop-opacity="0.28" />
            <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle :cx="sources.s1x" :cy="SY" r="24" fill="url(#wi-pd-halo-gold)" />
        <circle :cx="sources.s2x" :cy="SY" r="24" fill="url(#wi-pd-halo-gold)" />
        <circle :cx="probe.x" :cy="probe.y" r="24" fill="url(#wi-pd-halo-white)" />
        <g class="wi-pd-rays" filter="url(#wi-pd-soft)" opacity="0.7">
          <line :x1="sources.s1x" :y1="SY" :x2="probe.x" :y2="probe.y" stroke="#e2a846" />
          <line :x1="sources.s2x" :y1="SY" :x2="probe.x" :y2="probe.y" stroke="#60a5fa" />
        </g>
        <g class="wi-pd-rays">
          <line :x1="sources.s1x" :y1="SY" :x2="probe.x" :y2="probe.y" stroke="#e2a846" />
          <line :x1="sources.s2x" :y1="SY" :x2="probe.x" :y2="probe.y" stroke="#60a5fa" />
        </g>
        <g v-if="reveal" class="wi-pd-condition-lines">
          <g class="wi-pd-curve-glow" filter="url(#wi-pd-soft)" opacity="0.62">
            <path
              v-for="curve in weakCurves"
              :key="`glow-${curve.key}`"
              :d="curve.d"
              class="wi-curve-weak"
            />
            <path
              v-for="curve in strongCurves"
              :key="`glow-${curve.key}`"
              :d="curve.d"
              class="wi-curve-strong"
            />
          </g>
          <path v-for="curve in weakCurves" :key="curve.key" :d="curve.d" class="wi-curve-weak" />
          <path
            v-for="curve in strongCurves"
            :key="curve.key"
            :d="curve.d"
            class="wi-curve-strong"
          />
        </g>
        <circle
          :cx="sources.s1x"
          :cy="SY"
          r="6"
          fill="var(--c-accent)"
          stroke="#fff4d4"
          stroke-width="1.6"
        />
        <circle
          :cx="sources.s2x"
          :cy="SY"
          r="6"
          fill="var(--c-accent)"
          stroke="#fff4d4"
          stroke-width="1.6"
        />
        <circle
          :cx="probe.x"
          :cy="probe.y"
          r="8"
          fill="#0a1324"
          stroke="#eef4ff"
          stroke-width="2.6"
        />
        <circle :cx="probe.x" :cy="probe.y" r="2.6" fill="#eef4ff" />
        <text
          :x="probe.x + 10"
          :y="probe.y - 12"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="24"
          fill="#eef4ff"
        >
          P
        </text>
      </svg>
      <div class="wi-pd-legend" :class="{ 'is-shown': reveal }" aria-hidden="true">
        <span><i class="wi-legend-line wi-legend-strong" />加强</span>
        <span><i class="wi-legend-line wi-legend-weak" />减弱</span>
      </div>
    </div>

    <div class="wi-pd-side">
      <div class="wi-pd-controls">
        <CourseSlider
          v-model="ratio"
          :min="1.5"
          :max="4"
          :step="0.1"
          label="间距"
          label-tex="d/\lambda"
          label-width="5.3rem"
          accent="gold"
          aria-label="改变两波源间距与波长之比"
        />
        <CourseSlider
          v-model="probeX"
          :min="60"
          :max="480"
          :step="1"
          label="位置"
          label-tex="P"
          label-width="4.4rem"
          accent="blue"
          aria-label="左右移动观察点 P"
        >
          <template #value>
            <span class="wi-pd-way">左右</span>
          </template>
        </CourseSlider>
      </div>

      <div class="wi-pd-metric">
        <span class="wi-pd-metric-label">波程差</span>
        <span class="wi-pd-metric-value"
          ><Latex :tex="`\\Delta r=${probe.q.toFixed(2)}\\lambda`"
        /></span>
      </div>

      <div class="wi-pd-answer" :class="{ 'is-shown': reveal }">
        <div class="wi-pd-answer-row">
          <span class="wi-pd-state" :class="`wi-pd-state-${probe.kind}`">{{ probe.state }}</span>
          <span class="wi-pd-amp"><Latex :tex="`A=${probe.amp.toFixed(2)}A_0`" /></span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wi-pd-lab {
  display: grid;
  grid-template-columns: minmax(0, 1.62fr) minmax(0, 1fr);
  gap: 0.85rem;
  align-items: start;

  width: 100%;
}

.wi-pd-stage {
  position: relative;

  overflow: hidden;

  min-width: 0;
  border-radius: 0.9rem;

  background: #080d1c;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.wi-pd-canvas {
  display: block;
  width: 100%;
  height: auto;
}

.wi-pd-overlay {
  position: absolute;
  inset: 0;

  width: 100%;
  height: 100%;

  pointer-events: none;
}

.wi-pd-rays line {
  stroke-dasharray: 3 4;
  stroke-opacity: 0.8;
  stroke-width: 2;
}

.wi-curve-strong {
  fill: none;
  stroke: #ffdf9c;
  stroke-opacity: 0.92;
  stroke-width: 2.8;
}

.wi-curve-weak {
  fill: none;
  stroke: #a9c7ff;
  stroke-dasharray: 5 5;
  stroke-opacity: 0.9;
  stroke-width: 2.4;
}

.wi-pd-legend {
  position: absolute;
  top: 0.55rem;
  right: 0.65rem;

  display: flex;
  gap: 0.7rem;

  padding: 0.18rem 0.55rem;
  border: 1px solid rgb(148 163 184 / 22%);
  border-radius: 999px;

  background: rgb(8 13 28 / 75%);
  color: var(--c-text-dim);

  font-size: 0.72rem;

  transition: opacity 180ms ease;
}

.wi-pd-legend:not(.is-shown) {
  opacity: 0;
  visibility: hidden;
}

.wi-pd-legend span {
  display: inline-flex;
  gap: 0.28rem;
  align-items: center;
}

.wi-legend-line {
  display: inline-block;
  width: 16px;
  height: 0;
  border-top: 2px solid;
}

.wi-legend-strong {
  border-color: #ffdf9c;
}

.wi-legend-weak {
  border-color: #a9c7ff;
  border-top-style: dashed;
}

.wi-pd-side {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  min-width: 0;
  padding-top: 0.15rem;
}

.wi-pd-controls {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.wi-pd-way {
  color: var(--c-text-dim);
  font-size: 0.72rem;
  white-space: nowrap;
}

.wi-pd-metric {
  display: flex;
  gap: 0.5rem;
  align-items: baseline;
  justify-content: space-between;

  padding: 0.55rem 0.7rem;
  border: 1px solid rgb(148 163 184 / 20%);
  border-radius: 0.7rem;

  background: rgb(15 23 42 / 55%);
}

.wi-pd-metric-label {
  color: var(--c-text-dim);
  font-size: 0.72rem;
  white-space: nowrap;
}

.wi-pd-metric-value {
  color: #eef4ff;
  font-size: 0.86rem;
  white-space: nowrap;
}

.wi-pd-answer {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  min-height: 62px;
  padding: 0.55rem 0.15rem 0;

  transition: opacity 180ms ease;
}

.wi-pd-answer:not(.is-shown) {
  opacity: 0;
  visibility: hidden;
}

.wi-pd-answer-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  align-items: center;

  min-height: 36px;
}

.wi-pd-state {
  padding: 0.16rem 0.58rem;
  border-radius: 999px;

  font-size: 0.72rem;
  line-height: 1.45;
  white-space: nowrap;
}

.wi-pd-state-strong {
  border: 1px solid rgb(226 168 70 / 32%);
  background: rgb(226 168 70 / 16%);
  color: #f9d58a;
}

.wi-pd-state-weak {
  border: 1px solid rgb(96 165 250 / 28%);
  background: rgb(96 165 250 / 13%);
  color: #bcd1ff;
}

.wi-pd-state-middle {
  border: 1px solid rgb(148 163 184 / 24%);
  background: rgb(148 163 184 / 12%);
  color: #cbd5e1;
}

.wi-pd-amp {
  color: #eef4ff;
  font-size: 0.8rem;
  white-space: nowrap;
}
</style>
