<!-- 第 7 页交互：动量变化固定，调节作用时间 Δt，按 F̄=Δp/Δt 实时计算平均力。 -->
<template>
  <div class="bfd">
    <div class="bfd-given">
      <span class="bfd-tag">上题垒球</span>
      <Latex tex="\Delta p" /> = <span class="bfd-given-num">{{ dpText }}</span>
      <Latex tex="\ \text{kg·m/s}" />
    </div>
    <CourseSlider
      v-model="dtMs"
      :min="1"
      :max="20"
      :step="1"
      label="作用时间"
      label-tex="\Delta t"
      label-width="8.6rem"
      accent="gold"
    >
      <template #value>
        <span class="bfd-time">
          <span class="bfd-time-num">{{ dtMs }}</span>
          <Latex tex="\ \text{ms}" />
        </span>
      </template>
    </CourseSlider>
    <div class="bfd-result">
      <span class="bfd-result-label">平均力 <Latex tex="\bar F" /></span>
      <span class="bfd-value">
        <span class="bfd-num">{{ forceText }}</span>
        <Latex tex="\ \text{N}" />
      </span>
    </div>
    <div class="bfd-meter" aria-hidden="true">
      <div class="bfd-fill" :style="{ width: barWidth }" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";

const MASS = 0.18;
const V_IN = 25;
const V_OUT = -45;

/** 与上题相同的动量变化大小：|m(v' - v)| = 12.6 kg·m/s */
const dp = Math.abs(MASS * (V_OUT - V_IN));
const dpText = dp.toFixed(1);

const dtMs = ref(2);
const force = computed(() => dp / (dtMs.value / 1000));
const forceText = computed(() => Math.round(force.value).toLocaleString("en-US"));
const barWidth = computed(() => `${(force.value / (dp / 0.001)) * 100}%`);
</script>
<style scoped>
.bfd {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;

  width: 100%;
  padding: 0.9rem 1.15rem;
  border: 1px solid var(--c-border);
  border-radius: 1.1rem;

  background: var(--c-surface);
}

.bfd-given {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: baseline;

  color: var(--c-text-dim);

  font-size: 0.9rem;
}

.bfd-tag {
  margin-right: 0.35rem;
  color: var(--c-accent);
  font-weight: 700;
}

.bfd-given-num {
  color: var(--c-text);
  font-variant-numeric: tabular-nums;
}

.bfd-time {
  display: inline-flex;
  gap: 0.15rem;
  align-items: baseline;
  justify-content: flex-end;

  width: 4.6rem;
}

.bfd-time-num {
  display: inline-block;
  width: 2ch;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.bfd-result {
  display: flex;
  gap: 1rem;
  align-items: baseline;
  justify-content: space-between;

  padding-top: 0.2rem;
}

.bfd-result-label {
  color: var(--c-text-dim);
  font-size: 1rem;
}

.bfd-value {
  display: inline-flex;
  align-items: baseline;

  color: var(--c-accent);

  font-weight: 700;
  font-size: 1.75rem;
  line-height: 1.15;
}

.bfd-num {
  display: inline-block;
  min-width: 6.2ch;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.bfd-meter {
  overflow: hidden;
  height: 0.5rem;
  border-radius: 999px;
  background: var(--c-neutral-700);
}

.bfd-fill {
  height: 100%;
  border-radius: inherit;
  background: var(--c-accent);
  transition: width 0.16s ease;
}
</style>
