<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 第 27 页交互：光滑水平面上受恒力由静止开始运动。拖动时间 t，由 a=F/m、x=½at²、v=at 实时计算做功与平均/瞬时功率。 数据取自《高一下 答案》学案中的数值例：m=3
 * kg、F=6 N、a=2 m/s²；t=3 s 时 W=54 J、P̄=18 W、P=36 W。
 */
const M = 3;
const F = 6;
const A = F / M;

/** 从静止开始计时的时间（s） */
const time = ref(3);
const tText = computed(() => time.value.toFixed(1));

const x = computed(() => 0.5 * A * time.value ** 2);
const v = computed(() => A * time.value);
const work = computed(() => F * x.value);
const pAvg = computed(() => work.value / time.value);
const pNow = computed(() => F * v.value);

const xFormula = computed(() => String.raw`x=\frac{1}{2}at^2=${x.value.toFixed(2)}\ \text{m}`);
const vFormula = computed(() => String.raw`v=at=${v.value.toFixed(1)}\ \text{m/s}`);
const wFormula = computed(() => String.raw`W=Fx=${work.value.toFixed(1)}\ \text{J}`);

const pAvgFormula = computed(
  () =>
    String.raw`\bar P=\frac{W}{t}=\frac{${work.value.toFixed(1)}\ \text{J}}{${tText.value}\ \text{s}}=${pAvg.value.toFixed(1)}\ \text{W}`,
);
const pNowFormula = computed(
  () =>
    String.raw`P=Fv=${F.toFixed(1)}\ \text{N}\times ${v.value.toFixed(1)}\ \text{m/s}=${pNow.value.toFixed(1)}\ \text{W}`,
);
</script>

<template>
  <div class="apl">
    <div class="apl-const">
      <Latex tex="m=3.0\ \text{kg}" />，<Latex tex="F=6.0\ \text{N}" />（恒定），
      <Latex tex="a=\frac{F}{m}=2.0\ \text{m/s}^2" />，由静止开始
    </div>

    <CourseSlider
      v-model="time"
      :min="0.5"
      :max="6"
      :step="0.1"
      label="运动时间"
      label-tex="t"
      label-width="5.4rem"
      accent="gold"
    >
      <template #value>{{ tText }}<Latex tex="\ \text{s}" /></template>
    </CourseSlider>

    <div class="apl-track">
      <span><Latex :tex="xFormula" /></span>
      <span><Latex :tex="vFormula" /></span>
      <span><Latex :tex="wFormula" /></span>
    </div>

    <div class="apl-cards">
      <div class="apl-card apl-card-avg">
        <div class="apl-cap">这段时间内的平均功率</div>
        <Latex :tex="pAvgFormula" display />
      </div>
      <div class="apl-card apl-card-now">
        <div class="apl-cap">这一时刻的瞬时功率</div>
        <Latex :tex="pNowFormula" display />
      </div>
    </div>
  </div>
</template>

<style scoped>
.apl {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
}

.apl-const {
  color: var(--c-text-dim);
  font-size: 0.8rem;
  line-height: 1.45;
}

.apl-track {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;

  font-size: 0.9rem;
  text-align: center;
}

.apl-track :deep(.katex) {
  font-size: 0.95em;
}

.apl-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
}

.apl-card {
  min-width: 0;
  padding: 0.35rem 0.6rem 0.25rem;
  border-top: 2px solid var(--c-border);
}

.apl-card-avg {
  border-top-color: var(--c-accent);
}

.apl-card-now {
  border-top-color: var(--c-force);
}

.apl-cap {
  margin-bottom: 0.1rem;
  color: var(--c-text-dim);
  font-size: 0.85rem;
}

.apl-card :deep(.katex) {
  font-size: 0.86em;
}
</style>
