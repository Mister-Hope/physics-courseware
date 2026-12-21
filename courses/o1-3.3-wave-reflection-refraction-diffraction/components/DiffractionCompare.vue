<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

import {
  buildDiffractionBuffers,
  DIFFRACTION_PALETTE,
  writeWaveColor,
} from "../utils/diffractionField";

/** 3.3 P5 波的衍射：左右两幅真实惠更斯子波叠加的波场。 左：宽缝（d≈6λ）波几乎沿直线穿过；右：窄缝（d≈0.65λ）波从缝后绕到各个方向。 */
const W = 280;
const H = 190;
const SLIT_X = 58;
const LAMBDA = 16;
const SPEED = 21;
const K = (2 * Math.PI) / LAMBDA;
const RATIO_WIDE = 6;
const RATIO_NARROW = 0.65;

const root = ref<HTMLElement | null>(null);
const wideCanvas = ref<HTMLCanvasElement | null>(null);
const narrowCanvas = ref<HTMLCanvasElement | null>(null);

interface PanelState {
  ctx: CanvasRenderingContext2D;
  image: ImageData;
  buffers: ReturnType<typeof buildDiffractionBuffers>;
}

const panels: PanelState[] = [];
let raf = 0;
let last = 0;
let elapsed = 0;

const gapWide = computed(() => ({
  top: H / 2 - (RATIO_WIDE * LAMBDA) / 2,
  bottom: H / 2 + (RATIO_WIDE * LAMBDA) / 2,
}));
const gapNarrow = computed(() => ({
  top: H / 2 - (RATIO_NARROW * LAMBDA) / 2,
  bottom: H / 2 + (RATIO_NARROW * LAMBDA) / 2,
}));

const makePanel = (el: HTMLCanvasElement | null, ratio: number): PanelState | null => {
  if (!el) return null;
  const ctx = el.getContext("2d");
  if (!ctx) return null;
  return {
    ctx,
    image: ctx.createImageData(W, H),
    buffers: buildDiffractionBuffers(W, H, SLIT_X, LAMBDA, ratio),
  };
};

const paint = (panel: PanelState, theta: number): void => {
  const { data } = panel.image;
  const { cosBasis, sinBasis } = panel.buffers;
  const rightWidth = W - SLIT_X;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  for (let y = 0; y < H; y += 1) {
    const row = y * W;
    for (let x = 0; x < W; x += 1) {
      let field: number;
      if (x < SLIT_X) {
        field = Math.cos(K * (x - SLIT_X) - theta);
      } else {
        const index = y * rightWidth + (x - SLIT_X);
        field = (cosBasis[index] ?? 0) * cosT + (sinBasis[index] ?? 0) * sinT;
      }
      writeWaveColor(data, (row + x) * 4, field, DIFFRACTION_PALETTE);
    }
  }
  panel.ctx.putImageData(panel.image, 0, 0);
};

const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const visible = root.value && root.value.getClientRects().length > 0;
  const [first, second] = panels;
  if (visible && first && second) {
    elapsed = (elapsed + dt) % 1000;
    const theta = (K * SPEED * elapsed) % (2 * Math.PI);
    paint(first, theta);
    paint(second, theta);
  }
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  const a = makePanel(wideCanvas.value, RATIO_WIDE);
  const b = makePanel(narrowCanvas.value, RATIO_NARROW);
  if (a) panels.push(a);
  if (b) panels.push(b);
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div ref="root" class="diff-compare">
    <div class="diff-panel">
      <div class="diff-stage">
        <canvas ref="wideCanvas" :width="W" :height="H" class="diff-canvas" aria-hidden="true" />
        <svg class="diff-wall" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <rect :x="SLIT_X - 4" y="0" width="7" :height="gapWide.top" rx="2" fill="#8fa2bb" />
          <rect
            :x="SLIT_X - 4"
            :y="gapWide.bottom"
            width="7"
            :height="H - gapWide.bottom"
            rx="2"
            fill="#8fa2bb"
          />
        </svg>
        <span class="diff-badge">宽缝</span>
      </div>
    </div>
    <div class="diff-panel">
      <div class="diff-stage">
        <canvas ref="narrowCanvas" :width="W" :height="H" class="diff-canvas" aria-hidden="true" />
        <svg class="diff-wall" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <rect :x="SLIT_X - 4" y="0" width="7" :height="gapNarrow.top" rx="2" fill="#8fa2bb" />
          <rect
            :x="SLIT_X - 4"
            :y="gapNarrow.bottom"
            width="7"
            :height="H - gapNarrow.bottom"
            rx="2"
            fill="#8fa2bb"
          />
        </svg>
        <span class="diff-badge">窄缝</span>
      </div>
    </div>
  </div>
</template>
