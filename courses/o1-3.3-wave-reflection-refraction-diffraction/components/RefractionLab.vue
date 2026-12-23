<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 3.3 P3 波的折射：深水区（上）→ 浅水区（下）。 深水 λ1=44px、浅水 λ2=0.62λ1：波前间距变小，波线向法线偏折。 拖动入射角 θ1，折射角严格按 sinθ2 =
 * (v2/v1)sinθ1 计算并实时改变。
 */
const { step = 0 } = defineProps<{ step?: number }>();

const W = 560;
const H = 280;
const YB = 140;
const X0 = 280;
const LAMBDA1 = 44;
const RATIO = 0.62; // v2 / v1 = λ2 / λ1
const LAMBDA2 = LAMBDA1 * RATIO;
const K1 = (2 * Math.PI) / LAMBDA1;
const K2 = (2 * Math.PI) / LAMBDA2;
const OMEGA = 4;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));
const PW = W * PIXEL_SCALE;
const PH = H * PIXEL_SCALE;
const PYB = YB * PIXEL_SCALE;

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);
const angle = ref(40);

const theta1 = computed(() => (angle.value * Math.PI) / 180);
const theta2 = computed(() => Math.asin(RATIO * Math.sin(theta1.value)));
const angle2Deg = computed(() => Math.round((theta2.value * 180) / Math.PI));
const incidentStart = computed(() => ({
  x: X0 - Math.sin(theta1.value) * 204,
  y: YB - Math.cos(theta1.value) * 204,
}));
const refractedEnd = computed(() => ({
  x: X0 + Math.sin(theta2.value) * 166,
  y: YB + Math.cos(theta2.value) * 166,
}));

const R1 = 58;
const R2 = 52;
const arc1 = computed(() => {
  const x = X0 - R1 * Math.sin(theta1.value);
  const y = YB - R1 * Math.cos(theta1.value);
  return `M ${X0} ${YB - R1} A ${R1} ${R1} 0 0 0 ${x} ${y}`;
});
const arc2 = computed(() => {
  const x = X0 + R2 * Math.sin(theta2.value);
  const y = YB + R2 * Math.cos(theta2.value);
  return `M ${X0} ${YB + R2} A ${R2} ${R2} 0 0 0 ${x} ${y}`;
});
const label1 = computed(() => {
  const a = theta1.value / 2;
  return { x: X0 - (R1 + 19) * Math.sin(a), y: YB - (R1 + 19) * Math.cos(a) + 6 };
});
const label2 = computed(() => {
  const a = theta2.value / 2;
  return { x: X0 + (R2 + 19) * Math.sin(a), y: YB + (R2 + 19) * Math.cos(a) + 6 };
});

let raf = 0;
let last = 0;
let phase = 0;
let context: CanvasRenderingContext2D | null = null;
let imageData: ImageData | null = null;
let cachedAngle = Number.NaN;
let cosTopY = new Float32Array(PYB);
let sinTopY = new Float32Array(PYB);
let cosBottomY = new Float32Array(PH - PYB);
let sinBottomY = new Float32Array(PH - PYB);
let cosX = new Float32Array(PW);
let sinX = new Float32Array(PW);

// oxlint-disable-next-line max-statements, complexity -- 逐像素波场渲染：两种介质共用同一帧缓冲，拆分会打散相位匹配与配色
const render = (now: number): void => {
  if (!context || !imageData) return;
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const visible = root.value && root.value.getClientRects().length > 0;

  if (visible) {
    phase = (phase + dt * OMEGA) % (2 * Math.PI);

    if (cachedAngle !== angle.value) {
      cachedAngle = angle.value;
      const th1 = (angle.value * Math.PI) / 180;
      const sin2 = Math.min(0.999, RATIO * Math.sin(th1));
      const th2 = Math.asin(sin2);
      const ky1 = K1 * Math.cos(th1);
      const ky2 = K2 * Math.cos(th2);
      for (let y = 0; y < PYB; y += 1) {
        const a = ky1 * (y / PIXEL_SCALE - YB);
        cosTopY[y] = Math.cos(a);
        sinTopY[y] = Math.sin(a);
      }
      for (let y = PYB; y < PH; y += 1) {
        const a = ky2 * (y / PIXEL_SCALE - YB);
        cosBottomY[y - PYB] = Math.cos(a);
        sinBottomY[y - PYB] = Math.sin(a);
      }
    }

    // 界面处相位匹配：k1 sinθ1 = k2 sinθ2（正是折射定律）
    const th1 = (angle.value * Math.PI) / 180;
    const kx = K1 * Math.sin(th1);
    for (let x = 0; x < PW; x += 1) {
      const a = kx * (x / PIXEL_SCALE - X0) - phase;
      cosX[x] = Math.cos(a);
      sinX[x] = Math.sin(a);
    }

    const { data } = imageData;
    const showRefracted = step >= 1;
    for (let y = 0; y < PH; y += 1) {
      const top = y < PYB;
      for (let x = 0; x < PW; x += 1) {
        if (!top && !showRefracted) {
          const index = (y * PW + x) * 4;
          data[index] = 12;
          data[index + 1] = 18;
          data[index + 2] = 34;
          data[index + 3] = 255;
        }
      }
      const cy = top ? (cosTopY[y] ?? 0) : (cosBottomY[y - PYB] ?? 0);
      const sy = top ? (sinTopY[y] ?? 0) : (sinBottomY[y - PYB] ?? 0);
      if (!top && !showRefracted) continue;
      const rowStart = y * PW;
      for (let x = 0; x < PW; x += 1) {
        const field = (cosX[x] ?? 0) * cy - (sinX[x] ?? 0) * sy;
        const index = (rowStart + x) * 4;
        const k = Math.abs(field);
        const hot = k ** 4 * 42;
        if (top) {
          // 深水区：冷蓝
          // oxlint-disable-next-line max-depth -- 深水/浅水各两种位移符号，四种配色共用同一个像素循环
          if (field >= 0) {
            data[index] = 12 + 80 * k + hot;
            data[index + 1] = 18 + 145 * k + hot * 0.86;
            data[index + 2] = 34 + 210 * k + hot * 0.72;
          } else {
            data[index] = 12 + 18 * k;
            data[index + 1] = 18 + 30 * k;
            data[index + 2] = 34 + 52 * k;
          }
        } else if (field >= 0) {
          // 浅水区：暖金
          data[index] = 12 + 226 * k + hot;
          data[index + 1] = 18 + 154 * k + hot * 0.86;
          data[index + 2] = 34 + 36 * k + hot * 0.72;
        } else {
          data[index] = 12 + 22 * k;
          data[index + 1] = 18 + 28 * k;
          data[index + 2] = 34 + 40 * k;
        }
        data[index + 3] = 255;
      }
    }
    context.putImageData(imageData, 0, 0);
  }

  raf = requestAnimationFrame(render);
};

onMounted(() => {
  const el = canvas.value;
  if (el) {
    context = el.getContext("2d");
    imageData = context?.createImageData(PW, PH) ?? null;
  }
  raf = requestAnimationFrame(render);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div ref="root" class="refract-lab">
    <div class="refract-stage">
      <canvas ref="canvas" :width="PW" :height="PH" class="refract-canvas" aria-hidden="true" />
      <svg
        class="refract-overlay"
        :viewBox="`0 0 ${W} ${H}`"
        role="img"
        aria-label="水波从深水区斜射入浅水区的动态波前示意图"
      >
        <defs>
          <filter id="rfr-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="560" height="280">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <radialGradient id="rfr-core">
            <stop offset="0%" stop-color="#fffdf0" stop-opacity="0.95" />
            <stop offset="34%" stop-color="#ffe8b0" stop-opacity="0.52" />
            <stop offset="100%" stop-color="#f6c26a" stop-opacity="0" />
          </radialGradient>
          <linearGradient
            id="rfr-interface"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2="280"
          >
            <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.7" />
            <stop offset="50%" stop-color="#fff7d6" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#f6c26a" stop-opacity="0.7" />
          </linearGradient>
        </defs>
        <line
          :x1="0"
          :y1="YB"
          :x2="W"
          :y2="YB"
          stroke="url(#rfr-interface)"
          stroke-width="8"
          opacity="0.3"
        />
        <line
          :x1="0"
          :y1="YB"
          :x2="W"
          :y2="YB"
          stroke="var(--c-neutral-300)"
          stroke-width="2"
          opacity="0.9"
        />
        <line
          :x1="0"
          :y1="YB"
          :x2="W"
          :y2="YB"
          stroke="url(#rfr-interface)"
          stroke-width="2.2"
        />
        <line
          :x1="X0"
          :y1="10"
          :x2="X0"
          :y2="H - 10"
          stroke="var(--c-text)"
          stroke-width="1.7"
          stroke-dasharray="9 8"
          opacity="0.72"
        />
        <text
          x="16"
          y="30"
          fill="#c2e6ff"
          font-size="18"
          font-weight="600"
          font-family="system-ui, sans-serif"
          paint-order="stroke"
          stroke="#0b1222"
          stroke-width="5"
        >
          深水区
        </text>
        <text
          x="16"
          :y="H - 16"
          fill="#ffe0a3"
          font-size="18"
          font-weight="600"
          font-family="system-ui, sans-serif"
          paint-order="stroke"
          stroke="#0b1222"
          stroke-width="5"
        >
          浅水区
        </text>

        <line
          :x1="incidentStart.x"
          :y1="incidentStart.y"
          :x2="X0"
          :y2="YB"
          stroke="#93ddff"
          stroke-width="9"
          stroke-linecap="round"
          opacity="0.26"
          filter="url(#rfr-soft)"
        />
        <CourseArrow
          :from="incidentStart"
          :to="{ x: X0, y: YB }"
          stroke="#93ddff"
          :stroke-width="2.6"
        />
        <circle :cx="X0" :cy="YB" r="4.2" fill="var(--c-text)" />
        <circle :cx="X0" :cy="YB" r="21" fill="url(#rfr-core)" />

        <text
          :x="(incidentStart.x + X0) / 2 - 48"
          :y="(incidentStart.y + YB) / 2 - 10"
          fill="#a9e3ff"
          font-size="19"
          font-family="system-ui, sans-serif"
          paint-order="stroke"
          stroke="#0b1222"
          stroke-width="5"
        >
          入射波
        </text>
        <g :opacity="step >= 1 ? 1 : 0">
          <line
            :x1="X0"
            :y1="YB"
            :x2="refractedEnd.x"
            :y2="refractedEnd.y"
            stroke="#f6c26a"
            stroke-width="9"
            stroke-linecap="round"
            opacity="0.26"
            filter="url(#rfr-soft)"
          />
          <CourseArrow
            :from="{ x: X0, y: YB }"
            :to="refractedEnd"
            stroke="#f6c26a"
            :stroke-width="2.6"
          />
          <text
            :x="(refractedEnd.x + X0) / 2 + 8"
            :y="(refractedEnd.y + YB) / 2 + 24"
            fill="#ffd58a"
            font-size="19"
            font-family="system-ui, sans-serif"
            paint-order="stroke"
            stroke="#0b1222"
            stroke-width="5"
          >
            折射波
          </text>
        </g>

        <g :opacity="step >= 2 ? 1 : 0">
          <path
            :d="arc1"
            fill="none"
            stroke="#a9e3ff"
            stroke-width="8"
            opacity="0.3"
            filter="url(#rfr-soft)"
          />
          <path
            :d="arc2"
            fill="none"
            stroke="#ffd58a"
            stroke-width="8"
            opacity="0.3"
            filter="url(#rfr-soft)"
          />
          <path :d="arc1" fill="none" stroke="#a9e3ff" stroke-width="2.2" />
          <path :d="arc2" fill="none" stroke="#ffd58a" stroke-width="2.2" />
          <text
            :x="label1.x"
            :y="label1.y"
            text-anchor="middle"
            fill="#a9e3ff"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="24"
          >
            θ<tspan baseline-shift="sub" font-size="15">1</tspan>
          </text>
          <text
            :x="label2.x"
            :y="label2.y"
            text-anchor="middle"
            fill="#ffd58a"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="24"
          >
            θ<tspan baseline-shift="sub" font-size="15">2</tspan>
          </text>
        </g>
      </svg>
    </div>

    <div class="refract-panel">
      <div class="refract-card is-revealed">
        <span class="refract-card-name">入射角 <Latex tex="\theta_1" /></span>
        <strong class="refract-card-value"><Latex :tex="`${angle}^\\circ`" /></strong>
      </div>
      <div class="refract-card refract-card--gold" :class="{ 'is-revealed': step >= 2 }">
        <span class="refract-card-name">折射角 <Latex tex="\theta_2" /></span>
        <strong class="refract-card-value"><Latex :tex="`${angle2Deg}^\\circ`" /></strong>
      </div>
      <CourseSlider
        v-model="angle"
        :min="0"
        :max="75"
        :step="1"
        layout="bare"
        accent="blue"
        aria-label="改变入射角 θ1"
      />
      <div class="refract-law" :class="{ 'is-revealed': step >= 2 }">
        <Latex tex="\theta_2<\theta_1" />
      </div>
    </div>
  </div>
</template>
