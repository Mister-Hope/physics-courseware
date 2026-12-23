<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from "vue";

// 第 10 页：摆长与重力加速度可调，T = 2π√(l/g) 真实计算；摆动由 rAF 驱动，θ = 5° cos(2πt/T)
const length = ref<number>(1);
const g = ref<number>(9.8);
const uid = useId();

const planets = [
  { name: "地球", value: 9.8 },
  { name: "月球", value: 1.6 },
  { name: "火星", value: 3.7 },
];

const period = computed<number>(() => 2 * Math.PI * Math.sqrt(length.value / g.value));
const periodText = computed<string>(() => period.value.toFixed(2));
/** 图上的摆线长度与真实摆长成正比：1 m 对应 170 个 viewBox 单位 */
const stringLength = computed<number>(() => length.value * 170);

const THETA0 = (5 * Math.PI) / 180;
const angle = ref(THETA0);
const root = ref<HTMLElement | null>(null);
let raf = 0;
let last = 0;
let phase = 0;

const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (root.value && root.value.getClientRects().length > 0 && !document.hidden) {
    phase += (2 * Math.PI * dt) / period.value;
    angle.value = THETA0 * Math.cos(phase);
  }
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const bob = computed(() => ({
  x: 150 + stringLength.value * Math.sin(angle.value),
  y: 26 + stringLength.value * Math.cos(angle.value),
}));
</script>

<template>
  <!-- 第 10 页：摆长、g 可调的单摆周期演示；周期读数由 T=2π√(l/g) 计算，摆动周期与读数一致 -->
  <div ref="root" class="sp-lab">
    <div class="sp-lab-fig">
      <svg
        viewBox="0 0 300 310"
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="单摆周期演示"
      >
        <defs>
          <radialGradient :id="`pl24-${uid}-ball`" cx="32%" cy="27%" r="76%">
            <stop offset="0" stop-color="#fff7d6" />
            <stop offset="0.3" stop-color="#f7c968" />
            <stop offset="0.72" stop-color="#e2a846" />
            <stop offset="1" stop-color="#9a5b17" />
          </radialGradient>
          <radialGradient :id="`pl24-${uid}-glow`" cx="50%" cy="50%" r="50%">
            <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
            <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M70 26 H230 M78 26 L70 18 M98 26 L90 18 M118 26 L110 18 M138 26 L130 18 M158 26 L150 18 M178 26 L170 18 M198 26 L190 18 M218 26 L210 18"
          fill="none"
          stroke="var(--c-text-dim)"
          stroke-width="1.3"
          stroke-linecap="round"
          stroke-opacity=".4"
        />
        <line
          x1="70"
          y1="26"
          x2="230"
          y2="26"
          stroke="var(--c-text-dim)"
          stroke-width="3"
          stroke-linecap="round"
        />
        <line
          x1="150"
          y1="26"
          x2="150"
          y2="290"
          stroke="var(--c-text-dim)"
          stroke-width="1.2"
          stroke-dasharray="5 7"
          stroke-opacity=".32"
        />
        <line
          x1="150"
          y1="26"
          :x2="bob.x"
          :y2="bob.y"
          stroke="var(--c-accent)"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <circle :cx="bob.x" :cy="bob.y" r="34" :fill="`url(#pl24-${uid}-glow)`" />
        <circle
          :cx="bob.x"
          :cy="bob.y"
          r="12"
          :fill="`url(#pl24-${uid}-ball)`"
          stroke="#fde68a"
          stroke-width="2"
        />
        <ellipse
          :cx="bob.x - 3.6"
          :cy="bob.y - 3.8"
          rx="3.8"
          ry="2.3"
          :transform="`rotate(-24 ${bob.x} ${bob.y})`"
          fill="#fff"
          opacity="0.5"
        />
        <circle cx="150" cy="26" r="5" fill="var(--c-text-dim)" />
        <text
          x="160"
          y="304"
          font-size="18"
          fill="var(--c-text-dim)"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          O
        </text>
      </svg>
    </div>
    <div class="sp-lab-panel">
      <CourseSlider
        v-model="length"
        :min="0.2"
        :max="1.5"
        :step="0.01"
        label="摆长"
        label-tex="l"
        label-width="5.5rem"
        accent="gold"
      >
        <template #value>{{ length.toFixed(2) }}<Latex tex="\text{ m}" /></template>
      </CourseSlider>
      <div class="sp-g">
        <span class="sp-g-label">重力加速度</span>
        <button
          v-for="item in planets"
          :key="item.name"
          type="button"
          class="sp-g-btn"
          :class="{ 'is-active': g === item.value }"
          @click.stop="g = item.value"
        >
          {{ item.name }}
        </button>
        <span class="sp-g-value"
          ><Latex tex="g" /> = {{ g.toFixed(1) }}<Latex tex="\text{ m/s}^2"
        /></span>
      </div>
      <div class="sp-readout">
        <span class="sp-readout-label">周期</span>
        <span class="sp-readout-value"
          ><Latex tex="T" /> = {{ periodText }}<Latex tex="\text{ s}"
        /></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sp-lab {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 2rem;
  align-items: center;

  min-width: 0;
}

.sp-lab-fig {
  width: 300px;
}

.sp-lab-panel {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  min-width: 0;
}

.sp-g {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.sp-g-label {
  color: var(--c-text-dim);
  font-size: 0.8rem;
  white-space: nowrap;
}

.sp-g-btn {
  padding: 0.18rem 0.65rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-sm);

  background: var(--c-surface);
  color: var(--c-text-dim);

  font-size: 0.8rem;
  font-family: inherit;

  cursor: pointer;

  transition:
    color 0.15s,
    background 0.15s,
    border-color 0.15s;
}

.sp-g-btn.is-active {
  border-color: var(--c-accent);
  background: var(--c-accent);
  color: var(--c-bg);
  font-weight: 700;
}

.sp-g-value {
  margin-left: auto;

  color: var(--c-text-dim);

  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.sp-readout {
  display: flex;
  gap: 0.7rem;
  align-items: baseline;

  padding: 0.35rem 0.8rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);

  background: var(--c-surface);
}

.sp-readout-label {
  color: var(--c-text-dim);
  font-size: 0.78rem;
}

.sp-readout-value {
  min-width: 8.5rem;
  font-size: 1.05rem;
  font-variant-numeric: tabular-nums;
}
</style>
