<!--
  第 11 页交互：调谐选台。
  L 固定为 200 μH，滑块改变调谐电容 C；用真实公式 f = 1/(2π√(LC)) 计算
  调谐电路的固有频率。把回路等效为 R、L、C 串联，取等效损耗电阻 R = 100 Ω，
  相对电流 I/I0 = 1/√(1 + Q²(ω/ω0 - ω0/ω)²)，Q = ω0L/R。
  响应峰值随固有频率左右移动，峰值对准哪个电台，哪个电台的频率响应最强。
-->
<script setup lang="ts">
import { computed, ref } from "vue";

const L = 200e-6; // H
const R = 100; // Ω，调谐回路的等效损耗电阻
const C = ref(200); // pF

const angularFreq0 = computed(() => 1 / Math.sqrt(L * C.value * 1e-12));

/** 调谐电路的固有频率，单位 kHz */
const f0 = computed(() => angularFreq0.value / (2 * Math.PI) / 1000);

const stations = [
  { name: "甲台", freq: 640, color: "var(--c-sky)" },
  { name: "乙台", freq: 990, color: "var(--c-accent)" },
  { name: "丙台", freq: 1215, color: "var(--c-physics)" },
];

/** 串联 RLC 回路的相对电流幅值 I/I0；固有角频率处响应为 1 */
const responseAt = (f: number): number => {
  const omega = 2 * Math.PI * f * 1000;
  const q = (angularFreq0.value * L) / R;
  const detuning = omega / angularFreq0.value - angularFreq0.value / omega;
  return 1 / Math.sqrt(1 + (q * detuning) ** 2);
};

const rows = computed(() =>
  stations.map((station) => {
    const response = responseAt(station.freq);

    return { ...station, response, tuned: response >= 0.8 };
  }),
);

const tunedStation = computed(() => rows.value.find((row) => row.tuned) ?? null);

const curve = computed(() => [
  {
    formula: (f: number): number => responseAt(f),
    samples: 600,
    color: "var(--c-accent)",
    width: 2.4,
  },
]);

const stationLines = computed(() =>
  stations.map((station) => ({
    points: [
      { x: station.freq, y: 0 },
      { x: station.freq, y: 1.02 },
    ],
    color: station.color,
    width: 1.2,
    dashed: true,
    opacity: 0.55,
  })),
);

const chartLabels = computed(() => [
  ...stations.map((station) => ({
    x: station.freq,
    y: 1.06,
    text: String(station.freq),
    anchor: "top" as const,
    size: 11.5,
    color: station.color,
  })),
  { x: f0.value, y: 1, dot: 5, dotColor: "var(--c-accent)" },
]);
</script>

<template>
  <div class="rw-tuner">
    <div class="rw-tuner-chart">
      <CoordAxes
        :x-range="[540, 1520]"
        :y-range="[0, 1.12]"
        :x-axis="{ quantity: 'f', unit: 'kHz' }"
        :y-axis="{ quantity: 'I' }"
        :curves="[...stationLines, ...curve]"
        :labels="chartLabels"
        :ticks="{ x: [600, 800, 1000, 1200, 1400], y: [0.5, 1], origin: false }"
        :view="{ width: 620, height: 370 }"
      />
    </div>
    <div class="rw-tuner-panel">
      <div class="rw-tuner-readout">
        <span class="rw-tuner-readout-label">固有频率 <Latex tex="f" /></span>
        <span class="rw-tuner-f">{{ f0.toFixed(1) }}</span>
        <Latex tex="\text{kHz}" />
      </div>
      <div class="rw-slider-head">
        <span>调谐电容 <Latex tex="C" /></span>
        <span class="rw-c-value">{{ C.toFixed(1) }} <Latex tex="\text{pF}" /></span>
      </div>
      <CourseSlider
        v-model="C"
        :min="60"
        :max="400"
        :step="0.5"
        layout="bare"
        aria-label="调谐电容"
      />
      <div class="rw-formula">
        <Latex tex="f=\dfrac{1}{2\pi\sqrt{LC}}" />
        <span class="rw-formula-note"><Latex tex="L=200\ \mu\text{H}" /> 固定</span>
      </div>
      <div class="rw-stations">
        <div
          v-for="row in rows"
          :key="row.name"
          class="rw-station"
          :class="{ 'is-tuned': row.tuned }"
        >
          <span class="rw-station-name">{{ row.name }}</span>
          <span class="rw-station-freq">{{ row.freq }} <Latex tex="\text{kHz}" /></span>
          <span class="rw-bar">
            <span
              class="rw-bar-fill"
              :style="{ width: `${row.response * 100}%`, background: row.color }"
            ></span>
          </span>
          <span class="rw-badge" :class="{ 'is-on': row.tuned }">收到</span>
        </div>
      </div>
      <div class="rw-status" :class="{ 'is-tuned': tunedStation }">
        <template v-if="tunedStation">电谐振：{{ tunedStation.name }}的信号最强</template>
        <template v-else>还未对准任何电台</template>
      </div>
    </div>
  </div>
</template>
