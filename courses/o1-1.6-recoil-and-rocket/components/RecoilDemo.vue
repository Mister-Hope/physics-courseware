<script setup lang="ts">
import { computed, ref } from "vue";

/** 第 5 页：炮身反冲的可调演示。炮弹质量、炮身质量变化时，按 V反 = mv / M 实时重算。 */
const shellMass = ref(10);
const gunMass = ref(1000);
const shellSpeed = 800;

const recoil = computed(() => (shellMass.value * shellSpeed) / gunMass.value);

const recoilTex = computed(
  () =>
    `V_{\\text{反}}=\\frac{m v}{M}=\\frac{${shellMass.value}\\times ${shellSpeed}}{${gunMass.value}}\\ \\text{m/s}=${recoil.value.toFixed(1)}\\ \\text{m/s}`,
);
const ratioTex = computed(() => `\\frac{M}{m}=${(gunMass.value / shellMass.value).toFixed(1)}`);
const recoilValueTex = computed(() => `${recoil.value.toFixed(1)}\\ \\text{m/s}`);
const shellValueTex = `${shellSpeed}\\ \\text{m/s}`;

const recoilBarWidth = computed(
  () => `${Math.max(1, (recoil.value / shellSpeed) * 100).toFixed(2)}%`,
);
</script>

<template>
  <div class="o16-recoil-lab">
    <div class="o16-recoil-controls">
      <div class="o16-recoil-control">
        <div class="o16-recoil-head">
          <span>炮弹质量 <Latex tex="m" /></span>
          <span class="o16-recoil-value"><Latex :tex="`${shellMass}\\ \\text{kg}`" /></span>
        </div>
        <CourseSlider
          v-model="shellMass"
          :min="5"
          :max="50"
          :step="1"
          layout="bare"
          aria-label="炮弹质量"
        />
      </div>
      <div class="o16-recoil-control">
        <div class="o16-recoil-head">
          <span>炮身质量 <Latex tex="M" /></span>
          <span class="o16-recoil-value"><Latex :tex="`${gunMass}\\ \\text{kg}`" /></span>
        </div>
        <CourseSlider
          v-model="gunMass"
          :min="500"
          :max="5000"
          :step="100"
          layout="bare"
          aria-label="炮身质量"
        />
      </div>
    </div>
    <div class="o16-recoil-result">
      <Latex :tex="recoilTex" />
    </div>
    <div class="o16-speed-bars">
      <div class="o16-speed-row">
        <span class="o16-speed-name">炮弹</span>
        <div class="o16-speed-track">
          <i class="o16-speed-fill o16-speed-fill--shell" style="width: 100%" />
        </div>
        <span class="o16-speed-number"><Latex :tex="shellValueTex" /></span>
      </div>
      <div class="o16-speed-row">
        <span class="o16-speed-name">炮身</span>
        <div class="o16-speed-track">
          <i class="o16-speed-fill o16-speed-fill--gun" :style="{ width: recoilBarWidth }" />
        </div>
        <span class="o16-speed-number"><Latex :tex="recoilValueTex" /></span>
      </div>
    </div>
    <div class="o16-recoil-meta">
      <span>质量比 <Latex :tex="ratioTex" /></span>
      <span><Latex tex="m v + M V = 0" /></span>
    </div>
  </div>
</template>
