<!-- 第 11 页互动：油膜面积 S 改变时，由 d=V/S 实时算出分子直径 d。 -->
<script setup lang="ts">
import { computed, ref } from "vue";

const V = 2e-11;
const S = ref(0.2);

const d = computed(() => V / S.value);
const radius = computed(() => 108 * Math.sqrt(S.value / 0.4));
const sTex = computed(() => `${S.value.toFixed(2)}\\ \\text{m}^2`);
const dTex = computed(() => {
  const [mantissa, exponent] = d.value.toExponential(1).split("e");
  return `${mantissa}\\times10^{${Number(exponent)}}\\ \\text{m}`;
});
</script>

<template>
  <div class="area-demo">
    <div class="area-figure">
      <svg viewBox="0 0 460 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="ad-water" cx="50%" cy="46%" r="64%">
            <stop offset="0%" stop-color="#1e4e8a" />
            <stop offset="58%" stop-color="#0f3358" />
            <stop offset="100%" stop-color="#0a2039" />
          </radialGradient>
          <radialGradient id="ad-film" cx="42%" cy="36%" r="68%">
            <stop offset="0%" stop-color="#fde68a" stop-opacity="0.55" />
            <stop offset="55%" stop-color="#e2a846" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#e2a846" stop-opacity="0.15" />
          </radialGradient>
          <linearGradient id="ad-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.9" />
            <stop offset="100%" stop-color="#475569" stop-opacity="0.8" />
          </linearGradient>
          <clipPath id="ad-clip"><rect x="34" y="34" width="392" height="232" rx="12" /></clipPath>
        </defs>
        <rect
          x="30"
          y="30"
          width="400"
          height="240"
          rx="14"
          fill="url(#ad-water)"
          stroke="url(#ad-rim)"
          stroke-width="2.4"
        />
        <g clip-path="url(#ad-clip)">
          <path
            d="M56 62 Q 140 52 232 62 M60 88 Q 118 79 168 88"
            stroke="#93c5fd"
            stroke-opacity="0.2"
            stroke-width="1.6"
            fill="none"
          />
          <circle
            cx="230"
            cy="150"
            :r="radius + 10"
            stroke="var(--c-accent)"
            stroke-opacity="0.28"
            stroke-width="1.4"
            stroke-dasharray="5 7"
          />
          <circle
            cx="230"
            cy="150"
            :r="radius"
            fill="url(#ad-film)"
            stroke="var(--c-accent)"
            stroke-width="2.2"
          />
          <circle
            cx="230"
            cy="150"
            :r="radius - 7"
            stroke="var(--c-accent-light)"
            stroke-opacity="0.28"
            stroke-width="1"
          />
          <path
            :d="`M ${230 - radius * 0.75} ${150 - radius * 0.55} A ${radius} ${radius} 0 0 1 ${230 - radius * 0.1} ${150 - radius * 0.95}`"
            stroke="#ffffff"
            stroke-opacity="0.26"
            stroke-width="3"
            stroke-linecap="round"
            fill="none"
          />
          <text x="230" y="157" fill="var(--c-accent-light)" font-size="20" text-anchor="middle">
            油膜
          </text>
        </g>
        <text x="46" y="290" fill="var(--c-text-dim)" font-size="16">浅盘</text>
      </svg>
    </div>
    <div class="area-panel">
      <CourseSlider
        v-model="S"
        :min="0.05"
        :max="0.4"
        :step="0.01"
        label="油膜面积"
        label-tex="S"
        accent="gold"
      />
      <div class="area-readouts">
        <div class="area-readout">
          <span class="area-k">油膜面积 <Latex tex="S" /></span>
          <span class="area-v"><Latex :tex="sTex" /></span>
        </div>
        <div class="area-readout">
          <span class="area-k">分子直径 <Latex tex="d" /></span>
          <span class="area-v"><Latex :tex="dTex" /></span>
        </div>
      </div>
      <div class="area-hint">
        纯油酸体积取
        <Latex tex="V = 2.0\times10^{-11}\ \text{m}^3" />（某次实验数据）。
      </div>
    </div>
  </div>
</template>
