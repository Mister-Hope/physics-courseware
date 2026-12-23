<script setup lang="ts">
/** 第 6 页：阻尼受迫振动的振幅-驱动频率曲线。 同一弱阻尼振子 f0=1Hz；实线 ζ=0.18，虚线 ζ=0.085，振幅按 A=(F0/k)/sqrt(...) 计算。 */
import { computed, ref } from "vue";

const F0_OVER_K = 1.2; // cm
const F0 = 1;
const ZETA_BIG = 0.18;
const ZETA_SMALL = 0.085;
const driveFreq = ref(0.8);

const amplitudeAt = (f: number, zeta: number): number =>
  F0_OVER_K / Math.hypot(1 - (f / F0) ** 2, 2 * zeta * (f / F0));

const makeCurve = (zeta: number): { x: number; y: number }[] =>
  Array.from({ length: 121 }, (_, i) => {
    const f = 0.3 + (1.6 * i) / 120;
    return { x: f, y: amplitudeAt(f, zeta) };
  });

const curves = [
  { points: makeCurve(ZETA_BIG), color: "var(--c-accent)", width: 8, opacity: 0.12 },
  { points: makeCurve(ZETA_BIG), color: "var(--c-accent)", width: 3 },
  { points: makeCurve(ZETA_SMALL), color: "var(--c-accent-2)", width: 2.4, dashed: true },
];

const ratio = computed(() => driveFreq.value / F0);
const amplitude = computed(() => amplitudeAt(driveFreq.value, ZETA_BIG));
const phase = computed(
  () => (Math.atan2(2 * ZETA_BIG * ratio.value, 1 - ratio.value ** 2) * 180) / Math.PI,
);

const fTex = computed(() => `f_{\\text{驱}}=${driveFreq.value.toFixed(2)}\\ \\text{Hz}`);
const ampTex = computed(() => `A=${amplitude.value.toFixed(2)}\\ \\text{cm}`);
const phiTex = computed(() => `\\varphi=${phase.value.toFixed(0)}^{\\circ}`);
const f0Tex = String.raw`f_0=1.00\ \text{Hz}`;
</script>

<template>
  <div class="o126-res-lab">
    <div class="figure o126-res-figure">
      <div class="o126-res-legend">
        <span><i class="o126-line o126-line--solid" />阻尼较大</span>
        <span><i class="o126-line o126-line--dash" />阻尼较小</span>
      </div>
      <CoordAxes
        :x-range="[0.3, 1.9]"
        :y-range="[0, 8.6]"
        :x-axis="{ quantity: 'f', unit: 'Hz' }"
        :y-axis="{ quantity: 'A', unit: 'cm' }"
        :ticks="{ x: [0.5, 1, 1.5], y: [2, 4, 6, 8] }"
        :curves="curves"
        :view="{ width: 600, height: 300 }"
      >
        <template #overlay="{ x, y }">
          <line
            :x1="x(1)"
            :x2="x(1)"
            :y1="y(7.8)"
            :y2="y(0)"
            stroke="var(--c-text-dim)"
            stroke-width="1.4"
            stroke-dasharray="4 7"
            opacity="0.55"
          />
          <text
            :x="x(1)"
            :y="y(8.35)"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="22"
            fill="var(--c-text-dim)"
            text-anchor="middle"
            >f<tspan font-size="14" dy="4">0</tspan></text
          >
          <line
            :x1="x(driveFreq)"
            :x2="x(driveFreq)"
            :y1="y(amplitude)"
            :y2="y(0)"
            stroke="var(--c-accent)"
            stroke-width="1.6"
            opacity="0.7"
          />
          <circle
            :cx="x(driveFreq)"
            :cy="y(amplitude)"
            r="14"
            fill="none"
            stroke="var(--c-accent)"
            stroke-width="1.2"
            opacity="0.35"
          />
          <circle
            :cx="x(driveFreq)"
            :cy="y(amplitude)"
            r="7"
            fill="var(--c-accent)"
            stroke="#0c1122"
            stroke-width="2"
          />
        </template>
      </CoordAxes>
    </div>
    <aside class="o126-res-side">
      <div class="o126-res-head"><Latex :tex="f0Tex" /></div>
      <div class="o126-res-current"><Latex :tex="fTex" /></div>
      <CourseSlider
        v-model="driveFreq"
        :min="0.4"
        :max="1.8"
        :step="0.05"
        layout="bare"
        aria-label="驱动力频率"
      />
      <div class="o126-res-read">
        <div><span>当前振幅</span><Latex :tex="ampTex" /></div>
        <div><span>位移滞后</span><Latex :tex="phiTex" /></div>
      </div>
    </aside>
  </div>
</template>
