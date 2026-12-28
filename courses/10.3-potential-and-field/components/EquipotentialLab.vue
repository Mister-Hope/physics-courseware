<template>
  <!-- 第 6 页：相邻等势线电势差固定为 20 V，电场强度越大等势线越密 -->
  <div class="eqlab">
    <svg viewBox="0 0 560 248" width="560" height="248" font-family="Inter, system-ui, sans-serif">
      <defs>
        <marker
          id="eq-f"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="var(--c-field)" />
        </marker>
        <marker
          id="eq-d1"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="var(--c-text-dim)" />
        </marker>
        <linearGradient id="eq-plate-pos" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="var(--c-accent-glow)" stop-opacity="0.7" />
          <stop offset="0.5" stop-color="var(--c-accent-light)" stop-opacity="0.95" />
          <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.7" />
        </linearGradient>
        <linearGradient id="eq-plate-neg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="var(--c-accent-2-glow)" stop-opacity="0.5" />
          <stop offset="0.5" stop-color="var(--c-velocity-light)" stop-opacity="0.95" />
          <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.65" />
        </linearGradient>
        <linearGradient id="eq-wash" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.1" />
          <stop offset="0.5" stop-color="var(--c-field)" stop-opacity="0.03" />
          <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.08" />
        </linearGradient>
      </defs>
      <rect x="58" y="44" width="450" height="166" rx="12" fill="url(#eq-wash)" />
      <rect
        x="44"
        y="28"
        width="13"
        height="164"
        rx="3"
        fill="var(--c-accent)"
        fill-opacity="0.2"
        stroke="var(--c-accent)"
        stroke-width="1.4"
      />
      <rect
        x="46.5"
        y="34"
        width="4"
        height="152"
        rx="2"
        fill="url(#eq-plate-pos)"
        opacity="0.85"
      />
      <text
        x="38"
        y="115"
        text-anchor="end"
        fill="var(--c-accent)"
        font-size="12"
        font-weight="700"
      >
        +
      </text>
      <rect
        x="504"
        y="28"
        width="13"
        height="164"
        rx="3"
        fill="var(--c-accent-2)"
        fill-opacity="0.2"
        stroke="var(--c-accent-2)"
        stroke-width="1.4"
      />
      <rect
        x="506.5"
        y="34"
        width="4"
        height="152"
        rx="2"
        fill="url(#eq-plate-neg)"
        opacity="0.85"
      />
      <text x="524" y="115" fill="var(--c-accent-2)" font-size="12.5" font-weight="700">−</text>
      <g stroke="var(--c-field)" stroke-width="2" stroke-opacity="0.75">
        <line x1="66" y1="66" x2="492" y2="66" />
        <line x1="66" y1="110" x2="492" y2="110" />
        <line x1="66" y1="154" x2="492" y2="154" />
      </g>
      <g fill="var(--c-field)" fill-opacity="0.9">
        <path d="M 196 61 L 208 66 L 196 71 Z" />
        <path d="M 336 61 L 348 66 L 336 71 Z" />
        <path d="M 196 105 L 208 110 L 196 115 Z" />
        <path d="M 336 105 L 348 110 L 336 115 Z" />
        <path d="M 196 149 L 208 154 L 196 159 Z" />
        <path d="M 336 149 L 348 154 L 336 159 Z" />
      </g>
      <g v-for="(x, i) in eqXs" :key="i">
        <line
          :x1="x"
          y1="32"
          :x2="x"
          y2="188"
          stroke="var(--c-physics)"
          stroke-width="7"
          stroke-opacity="0.1"
        />
        <line
          :x1="x"
          y1="30"
          :x2="x"
          y2="190"
          stroke="var(--c-physics)"
          stroke-width="1.8"
          stroke-opacity="0.9"
        />
        <text
          v-if="showLabels"
          :x="x"
          y="22"
          text-anchor="middle"
          fill="var(--c-accent-light)"
          font-size="10.5"
          font-family="KaTeX_Main"
        >
          {{ 100 - 20 * i }} V
        </text>
      </g>
      <line
        :x1="eqXs[0]"
        y1="204"
        :x2="eqXs[1]"
        y2="204"
        stroke="var(--c-text-dim)"
        stroke-width="1.2"
        marker-start="url(#eq-d1)"
        marker-end="url(#eq-d1)"
      />
      <text
        :x="(eqXs[0] + eqXs[1]) / 2"
        y="226"
        text-anchor="middle"
        fill="var(--c-neutral-300)"
        font-size="11"
      >
        <tspan font-family="Inter, system-ui, sans-serif">间距</tspan>
        <tspan font-family="KaTeX_Main">{{ spacingM }} m</tspan>
      </text>
    </svg>
    <div class="eqpanel">
      <CourseSlider
        v-model="eField"
        :min="20"
        :max="60"
        :step="10"
        label="电场强度"
        label-tex="E"
        accent="blue"
        layout="tight"
        label-width="5.4rem"
      />
      <div class="eqrow">
        <span>相邻等势线间距</span
        ><span class="eqv"><Latex tex="d = \dfrac{\Delta U}{E}" /> = {{ spacingM }} m</span>
      </div>
      <div class="eqnote">
        板间共画 {{ eqXs.length }} 条等势线，相邻两条电势差都是 20 V；板间电势差 = E × 板间距离 =
        {{ plateU }} V
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const eField = ref(20);
/** 每伏对应的像素数：间距 px = ΔU / E × PPM = 1200 / E */
const PPM = 60;
const START = 80;
const LIMIT = 480;

const spacingPx = computed(() => (20 / eField.value) * PPM);
const spacingM = computed(() => (20 / eField.value).toFixed(2));
const eqXs = computed(() => {
  const out: number[] = [];
  for (let x = START; x <= LIMIT + 0.01; x += spacingPx.value) out.push(Math.round(x * 10) / 10);
  return out;
});
const showLabels = computed(() => spacingPx.value >= 39);
/** 板间距离固定 440 px = 440 / PPM m */
const plateU = computed(() => Math.round(eField.value * (440 / PPM)));
</script>

<style scoped>
.eqlab {
  display: flex;
  gap: 1.4rem;
  align-items: center;
  min-width: 0;
}

.eqlab svg {
  flex: none;
}

.eqpanel {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.7rem;

  min-width: 0;
}

.eqrow {
  display: flex;
  gap: 0.6rem;
  align-items: baseline;
  justify-content: space-between;

  color: var(--c-text-dim);

  font-size: 0.72rem;
}

.eqv {
  color: var(--c-text);
  font-size: 0.8rem;
  white-space: nowrap;
}

.eqnote {
  color: var(--c-text-dim);
  font-size: 0.66rem;
}
</style>
