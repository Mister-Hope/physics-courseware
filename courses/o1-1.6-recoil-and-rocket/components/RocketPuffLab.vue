<script setup lang="ts">
import { computed, ref } from "vue";

/** 第 9 页：火箭一次喷气的速度增量。按 Δv = (Δm/m)u 实时计算。 */
const exhaustSpeed = ref(3000);
const massRatio = ref(0.1);

const deltaV = computed(() => exhaustSpeed.value * massRatio.value);
const deltaVTex = computed(
  () =>
    `\\Delta v=\\frac{\\Delta m}{m}u=${massRatio.value.toFixed(2)}\\times ${exhaustSpeed.value}\\ \\text{m/s}=${deltaV.value.toFixed(0)}\\ \\text{m/s}`,
);
const ratioTex = computed(() => `${massRatio.value.toFixed(2)}`);
</script>

<template>
  <div class="o16-puff-lab">
    <div class="o16-puff-controls">
      <div class="o16-puff-control">
        <div class="o16-puff-head">
          <span>喷气速度 <Latex tex="u" /></span>
          <span class="o16-puff-value"><Latex :tex="`${exhaustSpeed}\\ \\text{m/s}`" /></span>
        </div>
        <CourseSlider
          v-model="exhaustSpeed"
          :min="2000"
          :max="5000"
          :step="100"
          layout="bare"
          aria-label="喷气速度"
        />
      </div>
      <div class="o16-puff-control">
        <div class="o16-puff-head">
          <span>喷出质量比 <Latex tex="\Delta m/m" /></span>
          <span class="o16-puff-value"><Latex :tex="ratioTex" /></span>
        </div>
        <CourseSlider
          v-model="massRatio"
          :min="0.02"
          :max="0.2"
          :step="0.01"
          layout="bare"
          aria-label="喷出燃气质量与喷气后火箭质量之比"
        />
      </div>
    </div>
    <div class="o16-puff-result">
      <Latex :tex="deltaVTex" />
    </div>
    <div class="o16-puff-note">
      <Latex tex="\Delta v" /> 只由一次喷气的 <Latex tex="u" /> 和 <Latex tex="\Delta m/m" /> 决定。
    </div>
  </div>
</template>
