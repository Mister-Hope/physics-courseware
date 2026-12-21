<!-- 4.3 第 7 页：调波长与双缝间距，条纹间距按 Δx=lλ/d 实时变化；屏幕上条纹位置采用固定线性比例，不截断 -->
<template>
  <div class="li-exp">
    <div class="li-exp-screen">
      <svg viewBox="0 0 800 224" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect
          x="14"
          y="10"
          width="772"
          height="198"
          rx="18"
          fill="var(--c-surface-solid)"
          stroke="var(--c-border)"
          stroke-width="1.5"
        />
        <rect
          v-for="bar in bars"
          :key="bar.k"
          :x="bar.x - bar.w / 2"
          y="24"
          :width="bar.w"
          height="170"
          rx="3"
          :fill="lightColor"
        />
        <line x1="34" y1="208" x2="766" y2="208" stroke="var(--c-border)" stroke-width="1.5" />
      </svg>
    </div>
    <div class="li-exp-controls">
      <div class="li-exp-control">
        <div class="li-exp-label"><Latex tex="\lambda" /></div>
        <CourseSlider
          v-model="lambda"
          :min="400"
          :max="700"
          :step="10"
          layout="bare"
          aria-label="光的波长（纳米）"
        />
        <div class="li-exp-value"><Latex :tex="lambdaLabel" /></div>
      </div>
      <div class="li-exp-control">
        <div class="li-exp-label"><Latex tex="d" /></div>
        <CourseSlider
          v-model="gap"
          :min="0.1"
          :max="0.5"
          :step="0.01"
          layout="bare"
          aria-label="双缝间距（毫米）"
        />
        <div class="li-exp-value"><Latex :tex="gapLabel" /></div>
      </div>
    </div>
    <div class="li-exp-read"><Latex :tex="dxLabel" /></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

interface Bar {
  k: number;
  x: number;
  w: number;
}

const lambda = ref(600);
const gap = ref(0.2);
const L = 1;
const pxPerMm = 20;
const cx = 400;

// 真实物理公式：Δx = lλ/d（国际单位制计算后再换算为 mm）
const spacingMm = computed(() => ((L * (lambda.value * 1e-9)) / (gap.value * 1e-3)) * 1000);
const spacingPx = computed(() => spacingMm.value * pxPerMm);

const bars = computed<Bar[]>(() => {
  const spacing = spacingPx.value;
  const width = Math.min(9, Math.max(4, spacing * 0.13));
  const list: Bar[] = [];
  for (let k = -24; k <= 24; k += 1) {
    const x = cx + k * spacing;
    if (x - width / 2 < 26 || x + width / 2 > 774) continue;
    list.push({ k, x, w: width });
  }
  return list;
});

// 按可见光波长粗略着色，仅用于区分不同色光
const lightColor = computed(() => {
  const nm = lambda.value;
  if (nm < 450) return "#a78bfa";
  if (nm < 495) return "#60a5fa";
  if (nm < 570) return "#4ade80";
  if (nm < 590) return "#facc15";
  if (nm < 620) return "#fb923c";
  return "#f87171";
});

const lambdaLabel = computed(() => `\\lambda=${lambda.value}\\ \\text{nm}`);
const gapLabel = computed(() => `d=${gap.value.toFixed(2)}\\ \\text{mm}`);
const dxLabel = computed(
  () => `\\Delta x=\\dfrac{l\\lambda}{d}=${spacingMm.value.toFixed(2)}\\ \\text{mm}`,
);
</script>
