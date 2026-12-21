<!-- 4.2 第 3 页：全反射探究滑块；由 Snell 定律实时计算临界角、折射角和两束光的相对强弱 -->
<template>
  <div class="tir-lab">
    <div class="lab-figure">
      <svg viewBox="0 0 520 420" width="520" height="420" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="tir-medium-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#3b82f6" stop-opacity="0.22" />
            <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.07" />
          </linearGradient>
        </defs>
        <rect x="0" y="225" width="520" height="195" fill="url(#tir-medium-bg)" />
        <line
          x1="20"
          y1="225"
          x2="500"
          y2="225"
          stroke="var(--c-neutral-300)"
          stroke-width="2"
          opacity="0.72"
        />
        <line
          x1="260"
          y1="20"
          x2="260"
          y2="406"
          stroke="var(--c-text-mute)"
          stroke-width="1.8"
          stroke-dasharray="8 8"
          opacity="0.9"
        />
        <text x="22" y="41" fill="var(--c-text-dim)" font-size="26">空气</text>
        <text x="22" y="401" fill="var(--c-text-dim)" font-size="26">{{ medium.label }}</text>
        <path :d="incidentArc" fill="none" stroke="var(--c-accent)" stroke-width="2.3" />
        <text
          :x="incidentLabel.x"
          :y="incidentLabel.y"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="26"
          text-anchor="middle"
        >
          θ<tspan font-size="17" dy="5">1</tspan>
        </text>
        <g :opacity="reflectedOpacity">
          <CourseArrow
            :from="O"
            :to="reflectedEnd"
            stroke="var(--c-velocity)"
            :stroke-width="3.2"
          />
        </g>
        <g v-if="theta2Deg !== null" :opacity="refractedOpacity">
          <path :d="refractedArc" fill="none" stroke="var(--c-physics)" stroke-width="2.3" />
          <CourseArrow :from="O" :to="refractedEnd" stroke="var(--c-physics)" :stroke-width="3.2" />
          <text
            :x="refractedLabel.x"
            :y="refractedLabel.y"
            fill="var(--c-physics)"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="26"
            text-anchor="middle"
          >
            θ<tspan font-size="17" dy="5">2</tspan>
          </text>
        </g>
        <CourseArrow :from="incidentStart" :to="O" stroke="var(--c-accent)" :stroke-width="3.4" />
        <circle :cx="O.x" :cy="O.y" r="4.5" fill="var(--c-text)" />
        <text
          x="270"
          y="247"
          fill="var(--c-text)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="24"
        >
          O
        </text>
      </svg>
    </div>
    <div class="lab-side">
      <div class="medium-picker" role="group" aria-label="选择光密介质">
        <button
          v-for="item in media"
          :key="item.label"
          type="button"
          class="medium-btn"
          :class="{ active: item.label === selected }"
          @click="selected = item.label"
        >
          {{ item.label }}
        </button>
      </div>
      <CourseSlider
        v-model="theta1"
        :min="5"
        :max="85"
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
          <span class="readout-name">临界角 <Latex tex="C" /></span>
          <span class="readout-value">{{ criticalDeg.toFixed(1) }}°</span>
        </div>
        <div class="readout-row">
          <span class="readout-name">折射角 <Latex tex="\theta_2" /></span>
          <span class="readout-value">{{
            theta2Deg === null ? "不存在" : theta2Deg.toFixed(1) + "°"
          }}</span>
        </div>
      </div>
      <div class="lab-status" :class="{ total: isTotal }">
        {{ isTotal ? "折射光消失，只剩反射光" : "折射光和反射光同时存在" }}
      </div>
      <div
        class="tip-hint lab-conclusion"
        :style="{ visibility: showConclusion ? 'visible' : 'hidden' }"
      >
        <Latex tex="\theta_1" /> 增大时，<Latex tex="\theta_2" />
        增大，折射光变弱、反射光变强；<Latex tex="\theta_1\ge C" /> 时折射光消失，只发生全反射。
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const { showConclusion = false } = defineProps<{ showConclusion?: boolean }>();

const O = { x: 260, y: 225 };
const L = 150;
const toRad = (deg: number): number => (deg * Math.PI) / 180;
const toDeg = (rad: number): number => (rad * 180) / Math.PI;
const polar = (radius: number, angleDeg: number): { x: number; y: number } => ({
  x: O.x + radius * Math.cos(toRad(angleDeg)),
  y: O.y + radius * Math.sin(toRad(angleDeg)),
});
const arcPath = (radius: number, fromDeg: number, toDegrees: number): string => {
  const a = polar(radius, fromDeg);
  const b = polar(radius, toDegrees);
  return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`;
};

const theta1 = ref(40);
const media = [
  { label: "水", n: 1.33 },
  { label: "玻璃", n: 1.5 },
  { label: "金刚石", n: 2.42 },
];
const selected = ref("水");
const medium = computed(() => media.find((item) => item.label === selected.value) ?? media[0]);
const criticalDeg = computed(() => toDeg(Math.asin(1 / medium.value.n)));
const isTotal = computed(() => theta1.value >= criticalDeg.value);
const theta2Deg = computed<number | null>(() => {
  if (isTotal.value) return null;
  const value = medium.value.n * Math.sin(toRad(theta1.value));
  return toDeg(Math.asin(Math.min(1, Math.max(-1, value))));
});
const progress = computed(() => Math.min(1, theta1.value / criticalDeg.value));
const refractedOpacity = computed(() => Math.max(0.24, 0.96 - 0.72 * progress.value ** 2.2));
const reflectedOpacity = computed(() => Math.min(1, 0.5 + 0.5 * progress.value));

const incidentStart = computed(() => {
  const rad = toRad(theta1.value);
  return { x: O.x - L * Math.sin(rad), y: O.y + L * Math.cos(rad) };
});
const reflectedEnd = computed(() => {
  const rad = toRad(theta1.value);
  return { x: O.x + L * Math.sin(rad), y: O.y + L * Math.cos(rad) };
});
const refractedEnd = computed(() => {
  const deg = theta2Deg.value ?? 0;
  const rad = toRad(deg);
  return { x: O.x + L * Math.sin(rad), y: O.y - L * Math.cos(rad) };
});
const incidentArc = computed(() => arcPath(44, 90, 90 + theta1.value));
const refractedArc = computed(() => arcPath(44, -90, -90 + (theta2Deg.value ?? 0)));
const incidentLabel = computed(() => {
  const p = polar(69, 90 + theta1.value / 2);
  return { x: p.x, y: p.y + 7 };
});
const refractedLabel = computed(() => {
  const p = polar(69, -90 + (theta2Deg.value ?? 0) / 2);
  return { x: p.x, y: p.y + 7 };
});
</script>

<style scoped>
.tir-lab {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 1.45rem;
  align-items: center;

  width: 100%;
  min-width: 0;
}

.lab-figure {
  justify-self: center;
  min-width: 0;
  max-width: 490px;
}

.lab-figure svg {
  display: block;
  width: 100%;
  height: auto;
}

.lab-side {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
}

.medium-picker {
  display: flex;
  gap: 0.45rem;
}

.medium-btn {
  flex: 1;

  padding: 0.32rem 0.4rem;
  border: 1px solid var(--c-border);
  border-radius: 0.75rem;

  background: rgb(15 23 42 / 48%);
  color: var(--c-text-dim);

  font-size: 0.76rem;
  font-family: inherit;

  cursor: pointer;

  transition:
    color 0.2s,
    border-color 0.2s,
    background 0.2s;
}

.medium-btn.active {
  border-color: rgb(226 168 70 / 55%);
  background: rgb(226 168 70 / 10%);
  color: var(--c-accent);
}

.lab-readouts {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  padding: 0.48rem 0.72rem;
  border: 1px solid var(--c-border);
  border-radius: 0.85rem;

  background: rgb(15 23 42 / 42%);
}

.readout-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 4.6rem;
  gap: 0.35rem;
  align-items: center;

  font-size: 0.8rem;
  line-height: 1.52;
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

.lab-status {
  display: flex;
  align-items: center;
  justify-content: center;

  min-height: 2.45rem;
  padding: 0.3rem 0.55rem;
  border: 1px solid var(--c-border);
  border-radius: 0.75rem;

  background: rgb(15 23 42 / 38%);
  color: var(--c-text);

  font-size: 0.78rem;
  line-height: 1.45;
  text-align: center;
}

.lab-status.total {
  border-color: rgb(226 168 70 / 38%);
  background: rgb(226 168 70 / 8%);
  color: var(--c-accent);
}

.lab-conclusion {
  margin: 0;
  font-size: 0.74rem;
  line-height: 1.58;
}

.lab-conclusion :deep(.katex) {
  font-size: 1em;
}
</style>
