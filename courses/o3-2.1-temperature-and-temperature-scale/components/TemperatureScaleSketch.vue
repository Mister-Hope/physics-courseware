<!-- 2.1 第 15 页：正比物理量 X(T)=kT 的 X-T 与 X-t 草图；X-t 的横轴截距点击后才标出 -->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

/** 取 k>0 便于作图：X = kT，T = t + 273.15 K → X = k(t + 273.15) */
const k = 0.0025;

const curvesXT = computed(() => [
  {
    formula: (T: number): number => k * T,
    color: "var(--c-accent)",
    width: 3.2,
    showAt: 1,
  },
]);

const curvesXt = computed(() => [
  {
    formula: (t: number): number => k * (t + 273.15),
    color: "var(--c-physics)",
    width: 3.2,
    showAt: 2,
  },
]);

/** 点击第 3 步才点出横轴截距 t = −273.15 °C */
const labelsXt = computed(() => [
  {
    x: -273.15,
    y: 0,
    tex: "-273.15",
    anchor: "bottom-right" as const,
    color: "var(--c-danger)",
    size: 17,
    dot: 4.5,
    dotColor: "var(--c-danger)",
    showAt: 3,
  },
]);

const noTicks = { x: [], y: [], origin: false };
</script>

<template>
  <div class="temp-graph-pair">
    <div class="temp-graph-card">
      <CoordAxes
        :x-range="[0, 400]"
        :y-range="[0, 1.12]"
        :x-axis="{ quantity: 'T', unit: 'K', side: 'bottom' }"
        :y-axis="{ quantity: 'X', side: 'left' }"
        :ticks="noTicks"
        :curves="curvesXT"
        :view="{ width: 520, height: 228 }"
        :step="step"
      />
    </div>
    <div class="temp-graph-card">
      <CoordAxes
        :x-range="[-330, 110]"
        :y-range="[0, 1.12]"
        :x-axis="{ quantity: 't', unit: '°C', side: 'bottom' }"
        :y-axis="{ quantity: 'X', side: 'left' }"
        :ticks="noTicks"
        :curves="curvesXt"
        :labels="labelsXt"
        :view="{ width: 520, height: 228 }"
        :step="step"
      />
    </div>
  </div>
</template>
