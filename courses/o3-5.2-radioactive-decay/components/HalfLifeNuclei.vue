<!-- 第 9 页：16 个氡 222 原子核逐轮衰变的统计示意——每点一次只让约一半核“衰变”，计数与图形同步 -->
<script setup lang="ts">
import { computed } from "vue";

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
        :style="{ animationDelay: `${(i - 1) * 0.11}s` }"
      />
    </div>
    <div class="hl-timeline">
      <div
        v-for="(n, i) in counts"
        :key="i"
        class="hl-stop"
        :class="{ 'is-pending': step < i, 'is-reached': step >= i }"
      >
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

  color: var(--c-text-dim);

  font-size: 0.78rem;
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

  background: radial-gradient(circle at 34% 28%, #fff6d5 0%, #e2a846 45%, #8a5a10 100%);
  box-shadow: 0 0 0.45rem color-mix(in srgb, var(--c-accent) 45%, transparent);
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
  display: grid;
  place-items: center;

  width: 2.1rem;
  height: 2.1rem;
  border: 2px solid color-mix(in srgb, var(--c-accent) 36%, transparent);
  border-radius: 50%;

  background: radial-gradient(circle at 34% 28%, #fff6d5 0%, #e2a846 44%, #8a5a10 100%);
  box-shadow:
    inset 0 -0.24rem 0.45rem rgb(0 0 0 / 24%),
    0 0 0.75rem color-mix(in srgb, var(--c-accent) 40%, transparent);

  transition:
    border-color 0.25s,
    opacity 0.25s,
    box-shadow 0.25s;

  animation: hl-breathe 2.8s ease-in-out infinite;
}

@keyframes hl-breathe {
  0%,
  100% {
    box-shadow:
      inset 0 -0.24rem 0.45rem rgb(0 0 0 / 24%),
      0 0 0.65rem color-mix(in srgb, var(--c-accent) 32%, transparent);
  }

  50% {
    box-shadow:
      inset 0 -0.24rem 0.45rem rgb(0 0 0 / 24%),
      0 0 1rem color-mix(in srgb, var(--c-accent) 55%, transparent);
  }
}

.hl-nucleus[data-state="decayed"] {
  border-style: dashed;
  border-color: color-mix(in srgb, var(--c-text-dim) 70%, transparent);

  background: transparent;
  box-shadow: none;

  opacity: 0.6;

  animation: none;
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

  background: var(--c-surface);

  text-align: center;
}

.hl-stop.is-pending {
  visibility: hidden;
}

.hl-stop.is-reached {
  border-color: color-mix(in srgb, var(--c-accent) 32%, var(--c-border));
  box-shadow: inset 0 0 0.8rem color-mix(in srgb, var(--c-accent) 6%, transparent);
}

.hl-when {
  color: var(--c-text-dim);
  font-size: 0.82rem;
  line-height: 1.4;
}

.hl-left {
  color: var(--c-text-dim);
  font-size: 0.82rem;
  line-height: 1.4;
}

.hl-count {
  display: inline-block;

  width: 1.55em;
  margin-right: 0.2em;

  color: var(--c-accent);

  font-weight: 700;
  font-size: 1.35rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  text-align: right;
}
</style>
