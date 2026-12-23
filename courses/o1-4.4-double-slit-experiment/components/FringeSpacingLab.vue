<!-- 第 9 页：λ、d、l 联动，读数由 Δx = lλ/d 实时计算，屏上条纹间距按同一结果绘制 -->
<template>
  <div class="fsl">
    <div class="fsl-stage">
      <svg viewBox="0 0 760 158" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="fsl-glass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#17243d" />
            <stop offset="1" stop-color="#0b1323" />
          </linearGradient>
          <radialGradient id="fsl-center" cx="50%" cy="50%" r="50%">
            <stop offset="0" :stop-color="lightColor" stop-opacity="0.2" />
            <stop offset="0.55" :stop-color="lightColor" stop-opacity="0.07" />
            <stop offset="1" :stop-color="lightColor" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="fsl-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" :stop-color="lightColor" stop-opacity="0.08" />
            <stop offset="0.45" :stop-color="lightColor" stop-opacity="0.96" />
            <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.92" />
            <stop offset="0.55" :stop-color="lightColor" stop-opacity="0.96" />
            <stop offset="1" :stop-color="lightColor" stop-opacity="0.08" />
          </linearGradient>
          <linearGradient id="fsl-screen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff" stop-opacity="0.05" />
            <stop offset="0.5" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="1" stop-color="#020617" stop-opacity="0.22" />
          </linearGradient>
          <filter id="fsl-bloom" x="-12%" y="-30%" width="124%" height="160%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <rect
          x="12"
          y="8"
          width="736"
          height="142"
          rx="16"
          fill="url(#fsl-glass)"
          stroke="var(--c-border)"
          stroke-width="1.6"
        />
        <rect x="20" y="16" width="720" height="126" rx="10" fill="url(#fsl-center)" />
        <g filter="url(#fsl-bloom)" opacity="0.62">
          <rect
            v-for="bar in bars"
            :key="`glow-${bar.k}`"
            :x="bar.x - bar.w / 2 - 2.6"
            y="24"
            :width="bar.w + 5.2"
            height="110"
            :rx="(bar.w + 5.2) / 2"
            :fill="lightColor"
            :opacity="bar.opacity * 0.5"
          />
        </g>
        <g>
          <rect
            v-for="bar in bars"
            :key="bar.k"
            :x="bar.x - bar.w / 2"
            y="23"
            :width="bar.w"
            height="112"
            :rx="bar.w / 2"
            fill="url(#fsl-bar)"
            :opacity="bar.opacity"
          />
          <rect
            v-for="bar in bars"
            :key="`core-${bar.k}`"
            :x="bar.x - 0.75"
            y="34"
            width="1.5"
            height="90"
            rx="0.75"
            fill="#ffffff"
            :opacity="bar.opacity * 0.62"
          />
        </g>
        <rect x="20" y="16" width="720" height="126" rx="10" fill="url(#fsl-screen)" />
        <rect
          x="20"
          y="16"
          width="720"
          height="126"
          rx="10"
          fill="none"
          stroke="var(--c-border)"
          stroke-opacity="0.5"
          stroke-width="1"
        />
      </svg>
    </div>

    <div class="fsl-controls">
      <div class="fsl-row">
        <div class="fsl-label"><Latex tex="\lambda" /></div>
        <CourseSlider
          v-model="lambda"
          :min="450"
          :max="650"
          :step="5"
          layout="bare"
          aria-label="光的波长（纳米）"
        />
        <div class="fsl-value"><Latex :tex="`\\lambda=${lambda}\\ \\text{nm}`" /></div>
      </div>
      <div class="fsl-row">
        <div class="fsl-label"><Latex tex="d" /></div>
        <CourseSlider
          v-model="gap"
          :min="0.2"
          :max="0.3"
          :step="0.01"
          layout="bare"
          aria-label="双缝间距（毫米）"
        />
        <div class="fsl-value"><Latex :tex="`d=${gap.toFixed(2)}\\ \\text{mm}`" /></div>
      </div>
      <div class="fsl-row">
        <div class="fsl-label"><Latex tex="l" /></div>
        <CourseSlider
          v-model="distance"
          :min="0.8"
          :max="1.2"
          :step="0.05"
          layout="bare"
          aria-label="双缝到屏的距离（米）"
        />
        <div class="fsl-value"><Latex :tex="`l=${distance.toFixed(2)}\\ \\text{m}`" /></div>
      </div>
    </div>

    <div class="fsl-readout" data-role="spacing-readout">
      <Latex tex="\Delta x=\dfrac{l\lambda}{d}" />
      <span class="fsl-eq">=</span>
      <span class="fsl-result"><Latex :tex="`${spacingMm.toFixed(2)}\\ \\text{mm}`" /></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const lambda = ref(545);
const gap = ref(0.3);
const distance = ref(1.2);
const PX_PER_MM = 60;

// l 用 m，λ 用 nm，d 用 mm；l·λ/d 得出 m，再乘 1000 换为 mm
const spacingMm = computed(
  () => ((distance.value * lambda.value * 1e-9) / (gap.value * 1e-3)) * 1000,
);

const lightColor = computed(() => {
  if (lambda.value >= 590) return "#f87171";
  if (lambda.value >= 560) return "#fbbf24";
  if (lambda.value >= 495) return "#4ade80";
  return "#60a5fa";
});

const bars = computed(() => {
  const spacingPx = spacingMm.value * PX_PER_MM;
  const maxK = Math.min(9, Math.ceil(350 / spacingPx));
  return Array.from({ length: 2 * maxK + 1 }, (_, index) => {
    const k = index - maxK;
    return {
      k,
      x: 380 + k * spacingPx,
      w: Math.max(6, Math.min(14, spacingPx * 0.14)),
      opacity: Math.max(0.3, 0.98 - 0.085 * Math.abs(k)),
    };
  });
});
</script>

<style scoped>
.fsl {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.fsl-stage {
  min-width: 0;
}

.fsl-stage svg {
  display: block;
  width: 100%;
  height: auto;
}

.fsl-controls {
  display: flex;
  flex-direction: column;
  gap: 0.18rem;

  padding: 0.24rem 0.65rem;
  border: 1px solid var(--c-border);
  border-radius: 1rem;

  background: color-mix(in srgb, var(--c-surface) 72%, transparent);
}

.fsl-row {
  display: grid;
  grid-template-columns: 2.3rem minmax(0, 1fr) 9.3rem;
  gap: 0.55rem;
  align-items: center;

  min-width: 0;
}

.fsl-label {
  color: var(--c-text);
  font-size: 1.02rem;
  text-align: center;
}

.fsl-value {
  color: var(--c-text);

  font-size: 0.84rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.25;
  white-space: nowrap;
}

.fsl-readout {
  display: flex;
  gap: 0.55rem;
  align-items: center;
  justify-content: center;

  min-height: 2.1rem;

  color: var(--c-text);

  font-size: 0.98rem;
  line-height: 1.25;
}

.fsl-eq {
  color: var(--c-text-dim);
}

.fsl-result {
  display: inline-block;

  min-width: 5.8rem;

  color: var(--c-accent-light);

  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-align: center;
}
</style>
