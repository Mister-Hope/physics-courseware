<!-- 第 9 页：16 个氡 222 原子核逐轮衰变的统计示意——每点一次只让约一半核“衰变”，计数与图形同步 -->
<script setup lang="ts">
import { computed } from 'vue';

const { step = 0 } = defineProps<{ step?: number }>();

/** 第 i 个半衰期后仍未衰变的核（编号 0–15）。具体哪些核先衰变只是示意：单个核何时衰变是随机的。 */
const aliveAt: number[][] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  [0, 1, 4, 5, 8, 11, 12, 14],
  [0, 4, 11, 14],
  [4, 14],
];

const round = computed(() => Math.min(step, 3));
const alive = computed(() => new Set(aliveAt[round.value]));
const counts = aliveAt.map((set) => set.length);
const dates = ["t=0", "t=T", "t=2T", "t=3T"];
</script>

<template>
  <div class="hl-wrap">
    <div class="hl-legend">
      <span class="hl-legend-item"><i class="hl-swatch" />未衰变</span>
      <span class="hl-legend-item"><i class="hl-swatch is-decayed" />已衰变</span>
      <span class="hl-legend-note">示意：每个圆代表 1 个氡 222 原子核</span>
    </div>
    <div class="hl-grid">
      <i
        v-for="i in 16"
        :key="i"
        class="hl-nucleus"
        :data-state="alive.has(i - 1) ? 'alive' : 'decayed'"
      />
    </div>
    <div class="hl-timeline">
      <div v-for="(n, i) in counts" :key="i" class="hl-stop" :class="{ 'is-pending': step < i }">
        <div class="hl-when"><Latex :tex="dates[i]" /></div>
        <div class="hl-left"><span class="hl-count">{{ n }}</span><span>个未衰变</span></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hl-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  align-items: center;
  width: 100%;
}

.hl-legend {
  display: flex;
  gap: 1rem;
  align-items: center;
  font-size: 0.78rem;
  color: var(--c-text-dim);
}

.hl-legend-item {
  display: inline-flex;
  gap: 0.32rem;
  align-items: center;
}

.hl-legend-note {
  margin-left: 0.5rem;
}

.hl-swatch {
  display: inline-block;
  width: 0.7rem;
  height: 0.7rem;
  border-radius: 50%;
  background: var(--c-accent);
}

.hl-swatch.is-decayed {
  border: 2px dashed color-mix(in srgb, var(--c-text-dim) 70%, transparent);
  background: transparent;
}

.hl-grid {
  display: grid;
  grid-template-columns: repeat(8, 2.1rem);
  gap: 0.42rem 0.8rem;
  justify-content: center;
}

.hl-nucleus {
  width: 2.1rem;
  height: 2.1rem;
  border: 2px solid transparent;
  border-radius: 50%;
  background: var(--c-accent);
  box-shadow: 0 0 0.65rem color-mix(in srgb, var(--c-accent) 35%, transparent);
  transition:
    background-color 0.25s,
    border-color 0.25s,
    opacity 0.25s;
}

.hl-nucleus[data-state='decayed'] {
  border-color: color-mix(in srgb, var(--c-text-dim) 70%, transparent);
  border-style: dashed;
  background: transparent;
  box-shadow: none;
  opacity: 0.6;
}

.hl-timeline {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.5rem;
  width: 100%;
}

.hl-stop {
  padding: 0.28rem 0.3rem 0.36rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
  text-align: center;
  background: var(--c-surface);
}

.hl-stop.is-pending {
  visibility: hidden;
}

.hl-when {
  font-size: 0.82rem;
  line-height: 1.4;
  color: var(--c-text-dim);
}

.hl-left {
  font-size: 0.82rem;
  line-height: 1.4;
  color: var(--c-text-dim);
}

.hl-count {
  display: inline-block;
  width: 1.55em;
  margin-right: 0.2em;
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.2;
  text-align: right;
  color: var(--c-accent);
  font-variant-numeric: tabular-nums;
}
</style>
