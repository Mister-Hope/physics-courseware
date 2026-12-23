<!-- 3.2 第 6 页：Q、W 各取离散值，按 ΔU=Q+W 实时计算，并显示能量流入/流出系统的方向 -->
<script setup lang="ts">
import { computed, ref } from "vue";

import EnergyFlowSvg from "./EnergyFlowSvg.vue";

const options = [-200, 0, 200];
const q = ref(0);
const w = ref(0);
const deltaU = computed<number>(() => q.value + w.value);
const barWidth = computed<number>(() => Math.abs(deltaU.value) / 4);
const stateText = computed<string>(() => {
  if (deltaU.value > 0) return `内能增加 ${deltaU.value} J`;
  if (deltaU.value < 0) return `内能减少 ${-deltaU.value} J`;
  return "内能不变";
});
const qTerm = computed<string>(() => (q.value < 0 ? `(${q.value})` : `${q.value}`));
const wTerm = computed<string>(() => (w.value < 0 ? `(${w.value})` : `${w.value}`));
const qLabel = (value: number): string =>
  value > 0 ? "吸热 200 J" : value < 0 ? "放热 200 J" : "不传热";
const wLabel = (value: number): string =>
  value > 0 ? "外界做功 200 J" : value < 0 ? "对外做功 200 J" : "不做功";
</script>

<template>
  <div class="flx">
    <div class="flx-controls">
      <div class="flx-row">
        <span class="flx-key">Q</span>
        <button
          v-for="value in options"
          :key="`q${value}`"
          type="button"
          class="flx-btn"
          :class="{ 'flx-btn--on': q === value }"
          :aria-pressed="q === value"
          @click="q = value"
        >
          {{ qLabel(value) }}
        </button>
      </div>
      <div class="flx-row">
        <span class="flx-key">W</span>
        <button
          v-for="value in options"
          :key="`w${value}`"
          type="button"
          class="flx-btn"
          :class="{ 'flx-btn--on': w === value }"
          :aria-pressed="w === value"
          @click="w = value"
        >
          {{ wLabel(value) }}
        </button>
      </div>
      <div class="flx-result">
        <div class="flx-eq">
          <Latex tex="\Delta U=Q+W" />
          <span class="flx-nums"
            >= {{ qTerm }} + {{ wTerm }} = <strong>{{ deltaU }}</strong> <Latex tex="\text{ J}"
          /></span>
        </div>
        <div
          class="flx-state"
          :class="deltaU > 0 ? 'flx-up' : deltaU < 0 ? 'flx-down' : 'flx-flat'"
        >
          {{ stateText }}
        </div>
      </div>
      <div class="flx-track">
        <div class="flx-axis"></div>
        <div
          class="flx-fill"
          :class="deltaU < 0 ? 'flx-fill--down' : ''"
          :style="
            deltaU >= 0
              ? { left: '50%', width: `${barWidth}%` }
              : { right: '50%', width: `${barWidth}%` }
          "
        ></div>
      </div>
      <div class="flx-scale">
        <span>内能减少</span>
        <span>内能增加</span>
      </div>
    </div>
    <div class="flx-flow">
      <EnergyFlowSvg :q="q" :w="w" :delta-u="deltaU" />
    </div>
  </div>
</template>

<style scoped>
.flx {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 0.3rem 1.4rem;
  align-items: center;
}

.flx-controls {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  min-width: 0;
}

.flx-flow {
  min-width: 0;
}

.flx-flow :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
  max-height: 292px;
}

.flx-row {
  display: flex;
  gap: 0.55rem;
  align-items: center;
}

.flx-key {
  width: 1.45rem;
  color: var(--c-accent);
  font-weight: 700;
  font-size: 1.05rem;
}

.flx-btn {
  flex: 1;

  min-width: 0;
  padding: 0.44rem 0.12rem;
  border: 1px solid var(--c-border);
  border-radius: 0.6rem;

  background: var(--c-surface);
  color: var(--c-text-dim);

  font-size: 0.78rem;
  line-height: 1.3;
  white-space: nowrap;

  cursor: pointer;

  transition: 0.15s;
}

.flx-btn--on {
  border-color: var(--c-accent);
  background: var(--c-accent-soft);
  color: var(--c-accent);
}

.flx-result {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding-top: 0.18rem;
}

.flx-eq {
  display: flex;
  gap: 0.3rem;
  align-items: baseline;

  font-size: 0.94rem;
  white-space: nowrap;
}

.flx-eq :deep(.katex) {
  font-size: 1.04em;
}

.flx-nums {
  font-variant-numeric: tabular-nums;
}

.flx-state {
  font-weight: 700;
  font-size: 0.92rem;
}

.flx-up {
  color: var(--c-ok);
}

.flx-down {
  color: var(--c-danger);
}

.flx-flat {
  color: var(--c-text-dim);
}

.flx-track {
  position: relative;

  overflow: hidden;

  height: 11px;
  border-radius: 6px;

  background: var(--c-surface-solid);
}

.flx-axis {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;

  width: 2px;

  background: var(--c-border-glow);

  transform: translateX(-50%);
}

.flx-fill {
  position: absolute;
  top: 2px;
  bottom: 2px;

  border-radius: 4px;

  background: var(--c-ok);

  transition: width 0.2s;
}

.flx-fill--down {
  background: var(--c-danger);
}

.flx-scale {
  display: flex;
  justify-content: space-between;

  margin-top: -0.55rem;

  color: var(--c-text-dim);

  font-size: 0.72rem;
}
</style>
