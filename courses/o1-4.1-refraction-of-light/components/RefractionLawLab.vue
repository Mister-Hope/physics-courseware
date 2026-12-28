<!-- 4.1 第 5 页：折射定律演示；入射角可调，折射角与正弦比全部由 Snell 定律 computed 计算 -->
<template>
  <div class="refraction-lab">
    <div class="lab-figure">
      <RefractionRaySvg
        :theta1="theta1"
        :n1="1"
        :n2="medium.n"
        :medium-label="medium.label"
        :show-refracted="true"
        :show-angle1="true"
        :show-angle2="true"
        :show-ray-labels="false"
      />
    </div>
    <div class="lab-side">
      <div class="medium-picker" role="group" aria-label="选择介质">
        <button
          v-for="item in media"
          :key="item.label"
          type="button"
          class="medium-btn"
          :class="{ active: item.label === medium.label }"
          @click="selected = item.label"
        >
          {{ item.label === "水" ? "空气 → 水" : "空气 → 玻璃" }}
        </button>
      </div>
      <CourseSlider
        v-model="theta1"
        :min="5"
        :max="80"
        :step="1"
        label="入射角"
        label-tex="\theta_1"
        accent="gold"
      />
      <div class="lab-readouts">
        <div class="readout-row">
          <span class="readout-name">介质折射率 <Latex tex="n" /></span>
          <span class="readout-value">{{ medium.n.toFixed(2) }}</span>
        </div>
        <div class="readout-row">
          <span class="readout-name">折射角 <Latex tex="\theta_2" /></span>
          <span class="readout-value">{{ theta2Deg.toFixed(1) }}°</span>
        </div>
        <div class="readout-row">
          <span class="readout-name"><Latex tex="\dfrac{\sin\theta_1}{\sin\theta_2}" /></span>
          <span class="readout-value accent">{{ ratio.toFixed(2) }}</span>
        </div>
      </div>
      <div
        class="tip-hint lab-conclusion"
        :style="{ visibility: showConclusion ? 'visible' : 'hidden' }"
      >
        入射角增大，折射角也增大，但 <Latex tex="\theta_2 < \theta_1" />；<Latex
          tex="\dfrac{\sin\theta_1}{\sin\theta_2} = n"
        />
        保持不变。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const { showConclusion = false } = defineProps<{ showConclusion?: boolean }>();

const theta1 = ref(50);
const media = [
  { label: "水", n: 1.33 },
  { label: "玻璃", n: 1.5 },
];
const selected = ref("水");
const medium = computed(() => media.find((item) => item.label === selected.value) ?? media[0]);
const theta2Deg = computed(() => {
  const sin2 = Math.sin((theta1.value * Math.PI) / 180) / medium.value.n;
  return (Math.asin(Math.min(1, sin2)) * 180) / Math.PI;
});
const ratio = computed(() => {
  const s1 = Math.sin((theta1.value * Math.PI) / 180);
  const s2 = Math.sin((theta2Deg.value * Math.PI) / 180);
  return s1 / s2;
});
</script>

<style scoped>
.refraction-lab {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: center;

  width: 100%;
}

.lab-figure {
  justify-self: center;
  min-width: 0;
  max-width: 480px;
}

.lab-figure :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}

.lab-side {
  display: flex;
  flex-direction: column;
  gap: 0.72rem;
  min-width: 0;
}

.medium-picker {
  display: flex;
  gap: 0.5rem;
}

.medium-btn {
  display: inline-flex;
  flex: 1;
  gap: 0.32rem;
  align-items: center;
  justify-content: center;

  padding: 0.34rem 0.5rem;
  border: 1px solid var(--c-border);
  border-radius: 0.75rem;

  background: linear-gradient(180deg, rgb(30 41 59 / 58%), rgb(15 23 42 / 46%));
  color: var(--c-text-dim);

  font-size: 0.76rem;

  cursor: pointer;

  transition:
    color 0.2s,
    border-color 0.2s,
    background 0.2s,
    box-shadow 0.2s;
}

.medium-btn::before {
  content: "";

  flex: none;

  width: 0.34rem;
  height: 0.34rem;
  border-radius: 50%;

  background: radial-gradient(circle at 35% 30%, #f0f9ff, #7dd3fc 42%, #3b82f6 85%);
  box-shadow: 0 0 8px rgb(125 211 252 / 45%);

  opacity: 0.7;
}

.medium-btn:last-child::before {
  background: radial-gradient(circle at 35% 30%, #ecfeff, #67e8f9 45%, #0ea5e9 85%);
  box-shadow: 0 0 8px rgb(103 232 249 / 40%);
}

.medium-btn.active::before {
  box-shadow: 0 0 10px rgb(251 191 36 / 55%);
  opacity: 1;
}

.medium-btn.active {
  border-color: rgb(226 168 70 / 55%);
  background: linear-gradient(180deg, rgb(226 168 70 / 20%), rgb(226 168 70 / 7%));
  color: var(--c-accent);
  box-shadow:
    0 0 18px rgb(226 168 70 / 10%),
    inset 0 1px 0 rgb(255 255 255 / 12%);
}

.lab-readouts {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;

  padding: 0.55rem 0.75rem;
  border: 1px solid var(--c-border);
  border-radius: 0.85rem;

  background: linear-gradient(160deg, rgb(30 41 59 / 52%), rgb(15 23 42 / 42%) 58%);
  box-shadow: inset 0 1px 0 rgb(148 163 184 / 8%);
}

.readout-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 4.2rem;
  gap: 0.4rem;
  align-items: center;

  font-size: 0.82rem;
  line-height: 1.55;
}

.readout-name {
  color: var(--c-text-dim);
}

.readout-value {
  color: var(--c-text);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.readout-value.accent {
  color: var(--c-accent-2);
  text-shadow: 0 0 16px rgb(96 165 250 / 35%);
}

.lab-conclusion {
  margin-top: 0;
  font-size: 0.76rem;
  line-height: 1.55;
}

.lab-conclusion :deep(.katex) {
  font-size: 1em;
}
</style>
