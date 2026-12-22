<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import {
  buildDiffractionBuffers,
  DIFFRACTION_PALETTE,
  writeWaveColor,
} from "../utils/diffractionField";

/** 3.3 P6 明显衍射的条件：波长不变，拖动缝宽与波长之比 d/λ（0.2～5）。 与 P5 同一套惠更斯子波叠加；比值越小，缝后波面越接近圆弧、能绕到挡板后方。 */
const { showStatus = true } = defineProps<{ showStatus?: boolean }>();

const W = 440;
const H = 240;
const SLIT_X = 74;
const LAMBDA = 22;
const OMEGA = 8.4;
const PIXEL_SCALE = Math.max(3, Math.min(4, Math.ceil((globalThis.devicePixelRatio ?? 1) * 2)));
const SW = W * PIXEL_SCALE;
const SH = H * PIXEL_SCALE;
const SLIT_PX = SLIT_X * PIXEL_SCALE;

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);
const ratio = ref(1);
const ratioText = computed(() => ratio.value.toFixed(1));
const gap = computed(() => ({
  top: H / 2 - (ratio.value * LAMBDA) / 2,
  bottom: H / 2 + (ratio.value * LAMBDA) / 2,
}));

const strong = computed(() => ratio.value <= 1.2);
const statusText = computed(() => (strong.value ? "衍射明显" : "衍射不明显"));
const statusDetail = computed(() => {
  if (strong.value) return "波从缝后向各个方向展开，能绕到挡板后面。";
  if (ratio.value > 3) return "波近似沿直线传播，挡板后方阴影明显。";
  return "波仍会绕过边缘，但衍射现象不再明显。";
});

let raf = 0;
let last = 0;
let phase = 0;
let context: CanvasRenderingContext2D | null = null;
let imageData: ImageData | null = null;
let buffers: ReturnType<typeof buildDiffractionBuffers> | null = null;
let cachedRatio = Number.NaN;

const render = (now: number): void => {
  if (!context || !imageData) return;
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const visible = root.value && root.value.getClientRects().length > 0;

  if (visible) {
    if (cachedRatio !== ratio.value || !buffers) {
      cachedRatio = ratio.value;
      buffers = buildDiffractionBuffers(SW, SH, SLIT_PX, LAMBDA * PIXEL_SCALE, ratio.value);
      // 换缝宽时保留当前相位，波场重新求和即可
    }
    phase = (phase + dt * OMEGA) % (2 * Math.PI);
    const cosT = Math.cos(phase);
    const sinT = Math.sin(phase);
    const { data } = imageData;
    const { cosBasis, sinBasis, k } = buffers;
    const rightWidth = SW - SLIT_PX;

    for (let y = 0; y < SH; y += 1) {
      const row = y * SW;
      for (let x = 0; x < SW; x += 1) {
        let field: number;
        if (x < SLIT_PX) {
          field = Math.cos(k * (x - SLIT_PX) - phase);
        } else {
          const index = y * rightWidth + (x - SLIT_PX);
          field = (cosBasis[index] ?? 0) * cosT + (sinBasis[index] ?? 0) * sinT;
        }
        writeWaveColor(data, (row + x) * 4, field, DIFFRACTION_PALETTE);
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
    imageData = context?.createImageData(SW, SH) ?? null;
  }
  raf = requestAnimationFrame(render);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div ref="root" class="diff-lab">
    <div class="diff-lab-stage">
      <canvas ref="canvas" :width="SW" :height="SH" class="diff-lab-canvas" aria-hidden="true" />
      <svg
        class="diff-lab-wall"
        :viewBox="`0 0 ${W} ${H}`"
        role="img"
        aria-label="改变缝宽时缝后水波传播的动态波场"
      >
        <rect :x="SLIT_X - 4" y="0" width="8" :height="gap.top" rx="2" fill="#94a8c2" />
        <rect
          :x="SLIT_X - 4"
          :y="gap.bottom"
          width="8"
          :height="H - gap.bottom"
          rx="2"
          fill="#94a8c2"
        />
        <line
          :x1="SLIT_X - 4"
          :y1="gap.top"
          :x2="SLIT_X + 4"
          :y2="gap.top"
          stroke="#dbe7f5"
          stroke-width="1.6"
        />
        <line
          :x1="SLIT_X - 4"
          :y1="gap.bottom"
          :x2="SLIT_X + 4"
          :y2="gap.bottom"
          stroke="#dbe7f5"
          stroke-width="1.6"
        />
      </svg>
    </div>

    <div class="diff-lab-panel">
      <div class="diff-lab-read">
        <span class="diff-lab-read-label">缝宽与波长之比</span>
        <strong class="diff-lab-ratio"><Latex :tex="`\\dfrac{d}{\\lambda}=${ratioText}`" /></strong>
      </div>
      <CourseSlider
        v-model="ratio"
        :min="0.2"
        :max="5"
        :step="0.1"
        layout="bare"
        accent="gold"
        aria-label="改变缝宽与波长之比 d 比 λ"
      />
      <div class="diff-lab-ends">
        <span><Latex tex="0.2" /></span><span><Latex tex="5.0" /></span>
      </div>
      <div
        class="diff-lab-status"
        :class="[strong ? 'is-strong' : 'is-weak', { 'is-revealed': showStatus }]"
      >
        <span class="diff-lab-dot" />
        <div>
          <strong>{{ statusText }}</strong>
          <small>{{ statusDetail }}</small>
        </div>
      </div>
    </div>
  </div>
</template>
