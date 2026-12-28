<script setup lang="ts">
/**
 * 第 5 页：改变驱动频率，看受迫振动稳定后的 x-t 图像、周期、振幅与相位差。 弱阻尼受迫振子：A=(F0/k)/sqrt((1-r^2)^2+(2ζr)^2)，r=f驱/f0；
 * 位移比驱动力滞后 φ=atan2(2ζr, 1-r^2)。f0=1.00 Hz，ζ=0.18，F0/k=1.20 cm。
 */
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const F0_OVER_K = 1.2; // cm
const ZETA = 0.18;
const F0 = 1;
const driveFreq = ref(0.8);

const ratio = computed(() => driveFreq.value / F0);
const amplitude = computed(
  () => F0_OVER_K / Math.hypot(1 - ratio.value ** 2, 2 * ZETA * ratio.value),
);
const phase = computed(() => Math.atan2(2 * ZETA * ratio.value, 1 - ratio.value ** 2));
const period = computed(() => 1 / driveFreq.value);

const curvePoints = computed(() =>
  Array.from({ length: 121 }, (_, i) => {
    const t = (4 * i) / 120;
    return { x: t, y: amplitude.value * Math.cos(2 * Math.PI * driveFreq.value * t - phase.value) };
  }),
);
const curves = computed(() => [
  { points: curvePoints.value, color: "var(--c-accent)", width: 8, opacity: 0.12 },
  { points: curvePoints.value, color: "var(--c-accent)", width: 3 },
]);

const tNow = ref(0);
let raf = 0;
let start = 0;
const tick = (now: number): void => {
  if (!start) start = now;
  tNow.value = ((now - start) / 1000) % 4;
  raf = requestAnimationFrame(tick);
};
onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const xNow = computed(
  () => amplitude.value * Math.cos(2 * Math.PI * driveFreq.value * tNow.value - phase.value),
);
const phi = computed(() => (phase.value * 180) / Math.PI);

const fTex = computed(() => `f_{\\text{驱}}=${driveFreq.value.toFixed(2)}\\ \\text{Hz}`);
const stableTex = computed(() => `f=${driveFreq.value.toFixed(2)}\\ \\text{Hz}`);
const periodTex = computed(() => `T=${period.value.toFixed(2)}\\ \\text{s}`);
const ampTex = computed(() => `A=${amplitude.value.toFixed(2)}\\ \\text{cm}`);
const phiTex = computed(() => `\\varphi=${phi.value.toFixed(0)}^{\\circ}`);
const f0Tex = `f_0=1.00\\ \\text{Hz}`;
</script>

<template>
  <div class="o126-force-lab">
    <div class="figure o126-force-chart">
      <CoordAxes
        :x-range="[0, 4]"
        :y-range="[-3.9, 3.9]"
        :x-axis="{ quantity: 't', unit: 's' }"
        :y-axis="{ quantity: 'x', unit: 'cm' }"
        :ticks="{ x: [1, 2, 3, 4], y: [-3, 0, 3] }"
        :curves="curves"
        :view="{ width: 600, height: 300 }"
      >
        <template #overlay="{ x, y }">
          <line
            :x1="x(tNow)"
            :y1="y(3.75)"
            :x2="x(tNow)"
            :y2="y(-3.75)"
            stroke="var(--c-text-dim)"
            stroke-width="1.4"
            stroke-dasharray="4 7"
            opacity="0.65"
          />
          <circle
            :cx="x(tNow)"
            :cy="y(xNow)"
            r="18"
            fill="none"
            stroke="var(--c-accent)"
            stroke-width="1.2"
            opacity="0.32"
          />
          <circle :cx="x(tNow)" :cy="y(xNow)" r="12" fill="var(--c-accent)" opacity="0.22" />
          <circle :cx="x(tNow)" :cy="y(xNow)" r="6" fill="var(--c-accent)" />
        </template>
      </CoordAxes>
    </div>
    <div class="o126-force-side">
      <div class="o126-run-label">驱动力频率</div>
      <div class="o126-force-f"><Latex :tex="fTex" /></div>
      <CourseSlider
        v-model="driveFreq"
        :min="0.5"
        :max="1.6"
        :step="0.05"
        layout="bare"
        aria-label="驱动力频率"
      />
      <div class="o126-force-fixed"><Latex :tex="f0Tex" /></div>
      <div class="o126-force-reads">
        <div><span>稳定后的频率</span><Latex :tex="stableTex" /></div>
        <div><span>周期</span><Latex :tex="periodTex" /></div>
        <div><span>振幅</span><Latex :tex="ampTex" /></div>
        <div><span>位移滞后</span><Latex :tex="phiTex" /></div>
      </div>
    </div>
  </div>
</template>
