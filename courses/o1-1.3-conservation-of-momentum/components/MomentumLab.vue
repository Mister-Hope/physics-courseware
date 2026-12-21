<!-- 第 6 页：碰撞前后动量怎样分配。碰后 A 的速度由滑块给定，B 的速度用动量守恒真实算出。 -->
<script setup lang="ts">
import { computed, ref } from "vue";

const m1 = 2;
const m2 = 3;
const v1 = 4;

const v1After = ref(1);

const pTotal = computed(() => m1 * v1);
const p1After = computed(() => m1 * v1After.value);
const p2After = computed(() => pTotal.value - p1After.value);
const v2After = computed(() => p2After.value / m2);

const p1Percent = computed(() => (p1After.value / pTotal.value) * 100);
const p2Percent = computed(() => (p2After.value / pTotal.value) * 100);
</script>

<template>
  <div class="lab">
    <div class="lab-bars">
      <div class="lab-row">
        <span class="lab-name">碰前</span>
        <div class="lab-bar">
          <span class="lab-seg seg-a" style="width: 100%">A</span>
        </div>
      </div>
      <div class="lab-row">
        <span class="lab-name">碰后</span>
        <div class="lab-bar">
          <span class="lab-seg seg-a" :style="{ width: `${p1Percent}%` }">A</span>
          <span class="lab-seg seg-b" :style="{ width: `${p2Percent}%` }">B</span>
        </div>
      </div>
      <div class="lab-row">
        <span class="lab-name">总动量</span>
        <div class="lab-bar lab-bar-total">
          <span class="lab-seg seg-total">
            {{ pTotal.toFixed(1) }}<Latex tex="\ \text{kg}\cdot\text{m/s}" />
          </span>
        </div>
      </div>
    </div>

    <CourseSlider
      v-model="v1After"
      :min="0"
      :max="1.6"
      :step="0.1"
      label="碰后 A 的速度"
      label-tex="v_1'"
      label-width="8.8rem"
    />

    <div class="lab-readout">
      <div class="lab-cell">
        <div class="lab-key"><Latex tex="p_1'" /></div>
        <div class="lab-val">
          {{ p1After.toFixed(1) }}<Latex tex="\ \text{kg}\cdot\text{m/s}" />
        </div>
      </div>
      <div class="lab-cell">
        <div class="lab-key"><Latex tex="p_2'" /></div>
        <div class="lab-val">
          {{ p2After.toFixed(1) }}<Latex tex="\ \text{kg}\cdot\text{m/s}" />
        </div>
      </div>
      <div class="lab-cell">
        <div class="lab-key"><Latex tex="v_2'" /></div>
        <div class="lab-val">{{ v2After.toFixed(2) }}<Latex tex="\ \text{m/s}" /></div>
      </div>
    </div>

    <div v-click="1" class="lab-conclusion tip-hint">
      A 减少的动量转移到 B；系统总动量保持 {{ pTotal.toFixed(1)
      }}<Latex tex="\ \text{kg}\cdot\text{m/s}" /> 不变。
    </div>
  </div>
</template>

<style scoped>
.lab {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  width: 100%;
  min-width: 0;
}

.lab-bars {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.lab-row {
  display: grid;
  grid-template-columns: 5.2rem minmax(0, 1fr);
  gap: 0.7rem;
  align-items: center;
}

.lab-name {
  color: var(--c-text-dim);
  font-size: 1rem;
}

.lab-bar {
  display: flex;

  overflow: hidden;

  height: 2.05rem;
  border-radius: 0.6rem;

  background: rgb(255 255 255 / 6%);
}

.lab-bar-total {
  height: 1.55rem;
}

.lab-seg {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;

  overflow: hidden;

  min-width: 0;

  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;

  transition: width 0.25s ease;
}

.seg-a {
  border-right: 1px solid rgb(226 168 70 / 60%);
  background: rgb(226 168 70 / 28%);
  color: var(--c-accent);
}

.seg-b {
  background: rgb(96 165 250 / 24%);
  color: var(--c-velocity);
}

.seg-total {
  width: 100%;
  background: rgb(148 163 184 / 18%);
  color: var(--c-text-dim);
}

.lab-readout {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}

.lab-cell {
  min-width: 0;
  padding: 0.5rem 0.8rem;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 0.9rem;

  background: rgb(255 255 255 / 5%);
}

.lab-key {
  color: var(--c-text-dim);
  font-size: 0.85rem;
  line-height: 1.2;
}

.lab-val {
  display: flex;
  gap: 0.15rem;
  align-items: baseline;

  font-weight: 700;
  font-size: 1.25rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.35;
  white-space: nowrap;
}

.lab-conclusion {
  font-size: 0.95rem;
}
</style>
