<script setup lang="ts">
import { computed, ref } from "vue";

const delta = ref(Math.PI / 2);

const curves = computed(() => [
  {
    formula: (t: number): number => Math.sin(2 * Math.PI * t),
    samples: 500,
    color: "var(--c-accent)",
    width: 2.4,
  },
  {
    formula: (t: number): number => Math.sin(2 * Math.PI * t + delta.value),
    samples: 500,
    color: "var(--c-sky)",
    width: 2.4,
  },
]);

const status = computed(() => {
  if (Math.abs(delta.value) < 0.01) return "同相";
  if (Math.abs(Math.abs(delta.value) - Math.PI) < 0.01) return "反相";
  return delta.value > 0 ? "乙的相位比甲超前" : "乙的相位比甲落后";
});
</script>

<template>
  <div class="shm-phase">
    <div class="shm-chart">
      <CoordAxes
        :x-range="[0, 2]"
        :y-range="[-1.2, 1.2]"
        :x-axis="{ quantity: 't', unit: 's' }"
        :y-axis="{ quantity: 'x', unit: 'm' }"
        :curves="curves"
        :ticks="{ x: [0, 0.5, 1, 1.5, 2], y: [-1, 0, 1], origin: false }"
        :view="{ width: 700, height: 320 }"
      />
    </div>
    <div class="shm-phase-controls">
      <div class="shm-legend">
        <span><i class="shm-dot" style="background: var(--c-accent)"></i>甲</span>
        <span><i class="shm-dot" style="background: var(--c-sky)"></i>乙</span>
      </div>
      <CourseSlider
        v-model="delta"
        :min="-Math.PI"
        :max="Math.PI"
        :step="0.01"
        label="相位差"
        accent="blue"
        layout="tight"
      />
      <div class="shm-phase-status">{{ status }}</div>
      <div class="shm-phase-readout">
        <Latex tex="\Delta\varphi" /> = {{ delta.toFixed(2) }} <Latex tex="\text{rad}" />（{{
          (delta / Math.PI).toFixed(2)
        }}<Latex tex="\pi" />）
      </div>
      <div class="shm-formula"><Latex tex="\Delta\varphi=\varphi_2-\varphi_1" /></div>
      <div class="mini-note">两振动频率相同，相位差恒定。</div>
    </div>
  </div>
</template>
