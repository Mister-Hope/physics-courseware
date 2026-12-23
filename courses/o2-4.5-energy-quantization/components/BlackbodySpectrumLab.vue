<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 第 4 页：黑体辐射的强度—波长分布随温度变化。
 *
 * 曲线逐点由普朗克公式 B(λ,T)=2hc²/λ⁵·1/(e^(hc/λkT)−1) 算出，所有温度共用同一个归一化，
 * 所以升高温度时曲线整体升高、峰值向左（短波）移动。温度是连续可调的教学对象，故用滑块； 图是定性读图，纵轴只写相对强度，不显示数值刻度。
 */

const H = 6.62607015e-34;
const C = 2.99792458e8;
const KB = 1.380649e-23;

const LAM_MIN = 200;
const LAM_MAX = 1500;
const NORMALIZING_T = 6500;
const SAMPLES = 96;

const X_RANGE: [number, number] = [LAM_MIN, LAM_MAX];
const Y_RANGE: [number, number] = [0, 1.12];

/** 辐射强度按波长的谱密度（整体比例可任意，形状与相对高度由普朗克公式决定） */
const planck = (lamNm: number, t: number): number => {
  const lam = lamNm * 1e-9;
  return (2 * H * C * C) / lam ** 5 / (Math.exp((H * C) / (lam * KB * t)) - 1);
};

const sampleCurve = (t: number): { x: number; y: number }[] => {
  const points: { x: number; y: number }[] = [];
  for (let index = 0; index <= SAMPLES; index += 1) {
    const lam = LAM_MIN + ((LAM_MAX - LAM_MIN) * index) / SAMPLES;
    points.push({ x: lam, y: planck(lam, t) });
  }
  return points;
};

const highestPeak = sampleCurve(NORMALIZING_T).reduce((best, p) => (p.y > best.y ? p : best)).y;

const temperature = ref(6000);

const curvePoints = computed(() =>
  sampleCurve(temperature.value).map((p) => ({
    x: Math.round(p.x),
    y: p.y / highestPeak,
  })),
);

const peak = computed(() => {
  const best = curvePoints.value.reduce((a, b) => (b.y > a.y ? b : a));
  return { x: best.x, y: best.y };
});

const curves = computed(() => [
  {
    points: curvePoints.value,
    stroke: "var(--c-accent)",
    width: 3.4,
  },
]);

/** 可见光彩色带的位置（波长口径 400–760 nm），作读图参照，不是另一条曲线 */
const BAND_EDGES = [400, 450, 500, 560, 600, 645, 760];
const BAND_COLORS = ["#5400ff", "#00c0ff", "#5cff00", "#ffff00", "#ff6e00", "#ff0000"];

const bandAreas = BAND_EDGES.slice(0, -1).map((lo, index) => {
  const hi = BAND_EDGES[index + 1];
  return {
    points: [
      { x: lo, y: 0 },
      { x: hi, y: 0 },
      { x: hi, y: 0.11 },
      { x: lo, y: 0.11 },
    ],
    fill: BAND_COLORS[index],
    fillOpacity: 0.85,
  };
});
</script>

<template>
  <div class="bb-lab">
    <CoordAxes
      :x-range="X_RANGE"
      :y-range="Y_RANGE"
      :x-axis="{ quantity: 'λ', unit: 'nm' }"
      :y-axis="{}"
      :curves="curves"
      :areas="bandAreas"
      :ticks="{ labels: false }"
      :view="{ width: 960, height: 292 }"
      :step="99"
    >
      <template #overlay="{ x, y, px2user }">
        <text x="4" :y="y(1.12) - 8" font-size="19" fill="var(--c-text-dim)">
          辐射强度（相对）
        </text>
        <g stroke="var(--c-accent)" stroke-width="1.6" stroke-dasharray="7 5" stroke-opacity="0.8">
          <line :x1="x(peak.x)" :y1="y(peak.y)" :x2="x(peak.x)" :y2="y(0)" />
        </g>
        <circle
          :cx="x(peak.x)"
          :cy="y(peak.y)"
          r="6"
          fill="var(--c-accent)"
          stroke="var(--c-bg)"
          stroke-width="2"
        />
        <text
          :x="x(peak.x)"
          :y="y(peak.y) - 12 * px2user"
          text-anchor="middle"
          font-size="20"
          fill="var(--c-accent)"
        >
          峰值
        </text>
        <text
          :x="x(300)"
          :y="y(0) + 38 * px2user"
          text-anchor="middle"
          font-size="18"
          fill="var(--c-text-dim)"
        >
          紫外线
        </text>
        <text
          :x="x(580)"
          :y="y(0) + 38 * px2user"
          text-anchor="middle"
          font-size="18"
          fill="var(--c-text-dim)"
        >
          可见光
        </text>
        <text
          :x="x(1130)"
          :y="y(0) + 38 * px2user"
          text-anchor="middle"
          font-size="18"
          fill="var(--c-text-dim)"
        >
          红外线
        </text>
      </template>
    </CoordAxes>

    <CourseSlider
      v-model="temperature"
      :min="3000"
      :max="6500"
      :step="100"
      label="黑体温度"
      label-tex="T"
      accent="gold"
    >
      <template #value>{{ temperature }}<Latex tex="\ \text{K}" /></template>
    </CourseSlider>
  </div>
</template>

<style scoped>
.bb-lab {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  width: 100%;
  min-width: 0;
}
</style>
