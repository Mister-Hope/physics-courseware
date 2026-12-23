<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/** 3.3 P2 波的反射：斜射的平面波碰到平面挡板。 左半屏画入射波（暖金），右半屏画反射波（冷蓝），两边在界面上的相位严格相等； 拖动入射角 i，反射波按反射定律 r=i 同步改变。 */
const { step = 0 } = defineProps<{ step?: number }>();

const W = 560;
const H = 280;
const YB = 280;
const X0 = 280;
const LAMBDA = 30;
const K = (2 * Math.PI) / LAMBDA;
const OMEGA = 4.2;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));
const PW = W * PIXEL_SCALE;
const PH = H * PIXEL_SCALE;
const PIXEL_X0 = X0 * PIXEL_SCALE;

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);
const angle = ref(42);

const theta = computed(() => (angle.value * Math.PI) / 180);
const incidentStart = computed(() => {
  const length = 218;
  return {
    x: X0 - Math.sin(theta.value) * length,
    y: YB - Math.cos(theta.value) * length,
  };
});
const reflectedEnd = computed(() => {
  const length = 218;
  return {
    x: X0 + Math.sin(theta.value) * length,
    y: YB - Math.cos(theta.value) * length,
  };
});
const spoke = 64;
const incidentArc = computed(() => {
  const x = X0 - spoke * Math.sin(theta.value);
  const y = YB - spoke * Math.cos(theta.value);
  return `M ${X0} ${YB - spoke} A ${spoke} ${spoke} 0 0 0 ${x} ${y}`;
});
const reflectedArc = computed(() => {
  const x = X0 + spoke * Math.sin(theta.value);
  const y = YB - spoke * Math.cos(theta.value);
  return `M ${X0} ${YB - spoke} A ${spoke} ${spoke} 0 0 1 ${x} ${y}`;
});
const incidentLabel = computed(() => {
  const a = theta.value / 2;
  return {
    x: X0 - (spoke + 21) * Math.sin(a),
    y: YB - (spoke + 21) * Math.cos(a) + 6,
  };
});
const reflectedLabel = computed(() => {
  const a = theta.value / 2;
  return {
    x: X0 + (spoke + 21) * Math.sin(a),
    y: YB - (spoke + 21) * Math.cos(a) + 6,
  };
});

let raf = 0;
let last = 0;
let phase = 0;
let context: CanvasRenderingContext2D | null = null;
let imageData: ImageData | null = null;
let cachedAngle = Number.NaN;
let cosY = new Float32Array(PH);
let sinY = new Float32Array(PH);
let cosX = new Float32Array(PW);
let sinX = new Float32Array(PW);

/* oxlint-disable-next-line max-statements, complexity -- 逐像素波场渲染：波前、入射/反射配色共用同一帧缓冲，拆分不改变逻辑但更易错 */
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
      const th = (angle.value * Math.PI) / 180;
      const ky = K * Math.cos(th);
      for (let y = 0; y < PH; y += 1) {
        const a = ky * (y / PIXEL_SCALE - YB);
        cosY[y] = Math.cos(a);
        sinY[y] = Math.sin(a);
      }
    }

    const th = (angle.value * Math.PI) / 180;
    const kx = K * Math.sin(th);
    for (let x = 0; x < PW; x += 1) {
      const a = kx * (x / PIXEL_SCALE - X0) - phase;
      cosX[x] = Math.cos(a);
      sinX[x] = Math.sin(a);
    }

    const { data } = imageData;
    for (let y = 0; y < PH; y += 1) {
      const cy = cosY[y] ?? 0;
      const sy = sinY[y] ?? 0;
      const rowStart = y * PW;
      for (let x = 0; x < PW; x += 1) {
        const cx = cosX[x] ?? 0;
        const sx = sinX[x] ?? 0;
        const index = (rowStart + x) * 4;
        const baseR = 12;
        const baseG = 18;
        const baseB = 34;
        // 反射波第一次点击后才出现，符合“先预测后观察”
        if (x >= PIXEL_X0 && step < 1) {
          data[index] = baseR;
          data[index + 1] = baseG;
          data[index + 2] = baseB;
          data[index + 3] = 255;
          continue;
        }
        // 入射：cos(A + B)；反射：cos(A − B)，界面 y=YB 上两者相位相同
        const field = x < PIXEL_X0 ? cx * cy - sx * sy : cx * cy + sx * sy;
        if (field >= 0) {
          // 峰顶叠一层偏白的热核高光，让波前有发光的层次
          const hot = field ** 4 * 44;
          // oxlint-disable-next-line max-depth -- 入射/反射各两种符号，四种配色共用同一个像素循环
          if (x < PIXEL_X0) {
            data[index] = baseR + 228 * field + hot;
            data[index + 1] = baseG + 156 * field + hot * 0.86;
            data[index + 2] = baseB + 38 * field + hot * 0.72;
          } else {
            data[index] = baseR + 80 * field + hot * 0.72;
            data[index + 1] = baseG + 145 * field + hot * 0.86;
            data[index + 2] = baseB + 212 * field + hot;
          }
        } else if (x < PIXEL_X0) {
          const k = -field;
          data[index] = baseR + 20 * k;
          data[index + 1] = baseG + 30 * k;
          data[index + 2] = baseB + 46 * k;
        } else {
          const k = -field;
          data[index] = baseR + 16 * k;
          data[index + 1] = baseG + 28 * k;
          data[index + 2] = baseB + 54 * k;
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
  <div ref="root" class="reflect-lab">
    <div class="reflect-stage">
      <canvas ref="canvas" :width="PW" :height="PH" class="reflect-canvas" aria-hidden="true" />
      <svg
        class="reflect-overlay"
        :viewBox="`0 0 ${W} 306`"
        role="img"
        aria-label="平面波在挡板上反射的动态示意图"
      >
        <defs>
          <filter id="rfl-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="560" height="306">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <radialGradient id="rfl-core">
            <stop offset="0%" stop-color="#fffdf0" stop-opacity="0.95" />
            <stop offset="34%" stop-color="#ffe8b0" stop-opacity="0.55" />
            <stop offset="100%" stop-color="#f6bd66" stop-opacity="0" />
          </radialGradient>
          <linearGradient
            id="rfl-interface"
            gradientUnits="userSpaceOnUse"
            x1="24"
            y1="0"
            x2="536"
            y2="0"
          >
            <stop offset="0%" stop-color="#f6bd66" stop-opacity="0" />
            <stop offset="50%" stop-color="#fff7d6" stop-opacity="0.78" />
            <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
          </linearGradient>
        </defs>
        <SurfaceHatch
          :from="{ x: 0, y: YB }"
          :to="{ x: W, y: YB }"
          side="below"
          :thickness="15"
          :gap="19"
        />
        <line
          :x1="24"
          :y1="YB"
          :x2="W - 24"
          :y2="YB"
          stroke="url(#rfl-interface)"
          stroke-width="8"
          opacity="0.32"
        />
        <line
          :x1="24"
          :y1="YB"
          :x2="W - 24"
          :y2="YB"
          stroke="var(--c-neutral-300)"
          stroke-width="2.4"
        />
        <line
          :x1="24"
          :y1="YB"
          :x2="W - 24"
          :y2="YB"
          stroke="url(#rfl-interface)"
          stroke-width="2.2"
        />
        <line
          :x1="X0"
          :y1="12"
          :x2="X0"
          :y2="YB"
          stroke="var(--c-text-dim)"
          stroke-width="1.8"
          stroke-dasharray="9 8"
          opacity="0.8"
        />
        <text
          :x="X0 + 12"
          y="32"
          fill="#e2e8f0"
          font-size="18"
          font-weight="600"
          font-family="system-ui, sans-serif"
          paint-order="stroke"
          stroke="#0b1222"
          stroke-width="5"
        >
          法线
        </text>

        <line
          :x1="incidentStart.x"
          :y1="incidentStart.y"
          :x2="X0"
          :y2="YB"
          stroke="#f6bd66"
          stroke-width="9"
          stroke-linecap="round"
          opacity="0.24"
          filter="url(#rfl-soft)"
        />
        <CourseArrow
          :from="incidentStart"
          :to="{ x: X0, y: YB }"
          stroke="#f6bd66"
          :stroke-width="2.6"
        />
        <circle :cx="X0" :cy="YB - 2" r="4.2" fill="var(--c-text)" />
        <circle :cx="X0" :cy="YB - 2" r="21" fill="url(#rfl-core)" />

        <text
          :x="(incidentStart.x + X0) / 2 - 46"
          :y="(incidentStart.y + YB) / 2 - 8"
          fill="#f7c873"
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
            :x2="reflectedEnd.x"
            :y2="reflectedEnd.y"
            stroke="#7dd3fc"
            stroke-width="9"
            stroke-linecap="round"
            opacity="0.24"
            filter="url(#rfl-soft)"
          />
          <CourseArrow
            :from="{ x: X0, y: YB }"
            :to="reflectedEnd"
            stroke="#7dd3fc"
            :stroke-width="2.6"
          />
          <text
            :x="(reflectedEnd.x + X0) / 2 + 10"
            :y="(reflectedEnd.y + YB) / 2 - 8"
            fill="#93ddff"
            font-size="19"
            font-family="system-ui, sans-serif"
            paint-order="stroke"
            stroke="#0b1222"
            stroke-width="5"
          >
            反射波
          </text>
        </g>

        <g :opacity="step >= 2 ? 1 : 0">
          <path
            :d="incidentArc"
            fill="none"
            stroke="#f7c873"
            stroke-width="8"
            opacity="0.3"
            filter="url(#rfl-soft)"
          />
          <path
            :d="reflectedArc"
            fill="none"
            stroke="#93ddff"
            stroke-width="8"
            opacity="0.3"
            filter="url(#rfl-soft)"
          />
          <path :d="incidentArc" fill="none" stroke="#f7c873" stroke-width="2.4" />
          <path :d="reflectedArc" fill="none" stroke="#93ddff" stroke-width="2.4" />
          <text
            :x="incidentLabel.x"
            :y="incidentLabel.y"
            text-anchor="middle"
            fill="#f7c873"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="25"
          >
            i
          </text>
          <text
            :x="reflectedLabel.x"
            :y="reflectedLabel.y"
            text-anchor="middle"
            fill="#93ddff"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="25"
          >
            r
          </text>
        </g>
      </svg>
    </div>

    <div class="reflect-panel">
      <div class="reflect-card is-revealed">
        <span class="reflect-card-name">入射角 <Latex tex="i" /></span>
        <strong class="reflect-card-value">{{ angle }}<Latex tex="^\circ" /></strong>
      </div>
      <div class="reflect-card reflect-card--blue" :class="{ 'is-revealed': step >= 2 }">
        <span class="reflect-card-name">反射角 <Latex tex="r" /></span>
        <strong class="reflect-card-value">{{ angle }}<Latex tex="^\circ" /></strong>
      </div>
      <div class="reflect-slider">
        <CourseSlider
          v-model="angle"
          :min="15"
          :max="75"
          :step="1"
          layout="bare"
          accent="blue"
          aria-label="改变入射角 i"
        />
        <div class="reflect-scale">
          <span>15°</span><span>小</span><span>大</span><span>75°</span>
        </div>
      </div>
      <div class="reflect-law" :class="{ 'is-revealed': step >= 2 }">
        <Latex tex="i=r" />
      </div>
    </div>
  </div>
</template>
