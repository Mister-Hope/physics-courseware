<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from "vue";

// 第 7 页：三组双摆对照实验（振幅 / 质量 / 摆长），两个摆都按 T = 2π√(l/g) 的真实周期摆动
interface PendulumSpec {
  theta0: number;
  l: number;
  m: number;
}
interface CaseDef {
  tab: string;
  a: PendulumSpec;
  b: PendulumSpec;
}

const CASES: CaseDef[] = [
  { tab: "振幅不同", a: { theta0: 3, l: 0.8, m: 50 }, b: { theta0: 6, l: 0.8, m: 50 } },
  { tab: "质量不同", a: { theta0: 5, l: 0.8, m: 50 }, b: { theta0: 5, l: 0.8, m: 200 } },
  { tab: "摆长不同", a: { theta0: 5, l: 0.4, m: 50 }, b: { theta0: 5, l: 0.8, m: 50 } },
];

const G = 9.8;
const PX_PER_M = 220;
const PIVOT_A = 170;
const PIVOT_B = 430;
const PIVOT_Y = 34;
const uid = useId();

const idx = ref(0);
const angles = ref([CASES[0].a.theta0, CASES[0].b.theta0]);
const root = ref<HTMLElement | null>(null);

let raf = 0;
let startTime = 0;

const period = (spec: PendulumSpec): number => 2 * Math.PI * Math.sqrt(spec.l / G);

const tick = (now: number): void => {
  if (!startTime) startTime = now;
  if (root.value && root.value.getClientRects().length > 0 && !document.hidden) {
    const t = (now - startTime) / 1000;
    const c = CASES[idx.value];
    angles.value = [
      c.a.theta0 * Math.cos((2 * Math.PI * t) / period(c.a)),
      c.b.theta0 * Math.cos((2 * Math.PI * t) / period(c.b)),
    ];
  }
  raf = requestAnimationFrame(tick);
};

const select = (i: number): void => {
  idx.value = i;
  startTime = 0;
  const c = CASES[i];
  angles.value = [c.a.theta0, c.b.theta0];
};

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const bobAt = (
  pivotX: number,
  spec: PendulumSpec,
  angle: number,
): { x: number; y: number; r: number } => {
  const lpx = spec.l * PX_PER_M;
  const rad = (angle * Math.PI) / 180;
  return {
    x: pivotX + lpx * Math.sin(rad),
    y: PIVOT_Y + lpx * Math.cos(rad),
    r: 9 + Math.sqrt(spec.m / 50) * 4,
  };
};

const bobs = computed(() => {
  const c = CASES[idx.value];
  return [bobAt(PIVOT_A, c.a, angles.value[0]), bobAt(PIVOT_B, c.b, angles.value[1])];
});
</script>

<template>
  <!-- 第 7 页：双摆对照实验，按钮切换“振幅不同 / 质量不同 / 摆长不同”，rAF 按真实周期摆动 -->
  <div ref="root" class="pcl">
    <div class="pcl-tabs">
      <button
        v-for="(item, i) in CASES"
        :key="item.tab"
        type="button"
        class="pcl-tab"
        :class="{ 'is-active': idx === i }"
        @click.stop="select(i)"
      >
        {{ item.tab }}
      </button>
    </div>
    <svg
      viewBox="0 0 600 250"
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="双摆对照实验"
    >
      <defs>
        <radialGradient :id="`pc24-${uid}-ball`" cx="32%" cy="27%" r="76%">
          <stop offset="0" stop-color="#fff7d6" />
          <stop offset="0.3" stop-color="#f7c968" />
          <stop offset="0.72" stop-color="#e2a846" />
          <stop offset="1" stop-color="#9a5b17" />
        </radialGradient>
        <radialGradient :id="`pc24-${uid}-glow`" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
          <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M70 34 H530 M78 34 L70 26 M98 34 L90 26 M118 34 L110 26 M138 34 L130 26 M158 34 L150 26 M178 34 L170 26 M198 34 L190 26 M218 34 L210 26 M238 34 L230 26 M258 34 L250 26 M278 34 L270 26 M298 34 L290 26 M318 34 L310 26 M338 34 L330 26 M358 34 L350 26 M378 34 L370 26 M398 34 L390 26 M418 34 L410 26 M438 34 L430 26 M458 34 L450 26 M478 34 L470 26 M498 34 L490 26 M518 34 L510 26"
        fill="none"
        stroke="var(--c-text-dim)"
        stroke-width="1.4"
        stroke-linecap="round"
        stroke-opacity=".4"
      />
      <line
        x1="70"
        y1="34"
        x2="530"
        y2="34"
        stroke="var(--c-text-dim)"
        stroke-width="3"
        stroke-linecap="round"
      />
      <line
        :x1="PIVOT_A"
        :y1="PIVOT_Y"
        :x2="PIVOT_A"
        :y2="PIVOT_Y + 220"
        stroke="var(--c-text-dim)"
        stroke-width="1.2"
        stroke-dasharray="5 7"
        stroke-opacity=".28"
      />
      <line
        :x1="PIVOT_B"
        :y1="PIVOT_Y"
        :x2="PIVOT_B"
        :y2="PIVOT_Y + 220"
        stroke="var(--c-text-dim)"
        stroke-width="1.2"
        stroke-dasharray="5 7"
        stroke-opacity=".28"
      />
      <circle :cx="PIVOT_A" :cy="PIVOT_Y" r="5" fill="var(--c-text-dim)" />
      <circle :cx="PIVOT_B" :cy="PIVOT_Y" r="5" fill="var(--c-text-dim)" />
      <line
        :x1="PIVOT_A"
        :y1="PIVOT_Y"
        :x2="bobs[0].x"
        :y2="bobs[0].y"
        stroke="var(--c-accent)"
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <line
        :x1="PIVOT_B"
        :y1="PIVOT_Y"
        :x2="bobs[1].x"
        :y2="bobs[1].y"
        stroke="var(--c-accent)"
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <circle
        :cx="bobs[0].x"
        :cy="bobs[0].y"
        :r="bobs[0].r + 24"
        :fill="`url(#pc24-${uid}-glow)`"
      />
      <circle
        :cx="bobs[1].x"
        :cy="bobs[1].y"
        :r="bobs[1].r + 24"
        :fill="`url(#pc24-${uid}-glow)`"
      />
      <circle
        :cx="bobs[0].x"
        :cy="bobs[0].y"
        :r="bobs[0].r"
        :fill="`url(#pc24-${uid}-ball)`"
        stroke="#fde68a"
        stroke-width="2"
      />
      <circle
        :cx="bobs[1].x"
        :cy="bobs[1].y"
        :r="bobs[1].r"
        :fill="`url(#pc24-${uid}-ball)`"
        stroke="#fde68a"
        stroke-width="2"
      />
      <ellipse
        :cx="bobs[0].x - bobs[0].r * 0.3"
        :cy="bobs[0].y - bobs[0].r * 0.32"
        :rx="bobs[0].r * 0.34"
        :ry="bobs[0].r * 0.22"
        :transform="`rotate(-24 ${bobs[0].x} ${bobs[0].y})`"
        fill="#fff"
        opacity="0.5"
      />
      <ellipse
        :cx="bobs[1].x - bobs[1].r * 0.3"
        :cy="bobs[1].y - bobs[1].r * 0.32"
        :rx="bobs[1].r * 0.34"
        :ry="bobs[1].r * 0.22"
        :transform="`rotate(-24 ${bobs[1].x} ${bobs[1].y})`"
        fill="#fff"
        opacity="0.5"
      />
      <text :x="PIVOT_A - 32" :y="62" font-size="20" fill="var(--c-text)" font-weight="700">A</text>
      <text :x="PIVOT_B - 32" :y="62" font-size="20" fill="var(--c-text)" font-weight="700">B</text>
    </svg>
    <div class="pcl-caption">
      <template v-if="idx === 0">
        <span
          >A：<Latex tex="\theta_0=3^\circ" />，B：<Latex tex="\theta_0=6^\circ" />；摆长
          <Latex tex="l=0.8\ \text{m}" />、质量 <Latex tex="m=50\ \text{g}" /> 相同</span
        >
      </template>
      <template v-else-if="idx === 1">
        <span
          >A：<Latex tex="m=50\ \text{g}" />，B：<Latex tex="m=200\ \text{g}" />；摆长
          <Latex tex="l=0.8\ \text{m}" />、振幅 <Latex tex="\theta_0=5^\circ" /> 相同</span
        >
      </template>
      <template v-else>
        <span
          >A：<Latex tex="l=0.4\ \text{m}" />，B：<Latex tex="l=0.8\ \text{m}" />；质量
          <Latex tex="m=50\ \text{g}" />、振幅 <Latex tex="\theta_0=5^\circ" /> 相同</span
        >
      </template>
    </div>
  </div>
</template>

<style scoped>
.pcl > svg {
  display: block;
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
}

.pcl {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.pcl-tabs {
  display: flex;
  gap: 0.55rem;
  align-items: center;
}

.pcl-tab {
  padding: 0.18rem 0.8rem;
  border: 1px solid var(--c-border);
  border-radius: 999px;

  background: var(--c-surface);
  color: var(--c-text-dim);

  font-size: 0.78rem;
  font-family: inherit;

  cursor: pointer;

  transition:
    color 0.15s,
    background 0.15s,
    border-color 0.15s;
}

.pcl-tab.is-active {
  border-color: var(--c-accent);
  background: var(--c-accent);
  color: var(--c-bg);
  font-weight: 700;
}

.pcl-caption {
  color: var(--c-text-dim);
  font-size: 0.8rem;
  line-height: 1.4;
  text-align: center;
}
</style>
