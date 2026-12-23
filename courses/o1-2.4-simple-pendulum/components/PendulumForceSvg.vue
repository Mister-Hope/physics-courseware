<script setup lang="ts">
import { computed, useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId();

// 第 4 页：单摆在 P 点的受力与分解。取 θ = 22°，所有分力长度都由 mg 与 θ 计算得到
const PIVOT = { x: 250, y: 30 };
const L = 250;
const THETA = (22 * Math.PI) / 180;
const SIN = Math.sin(THETA);
const COS = Math.cos(THETA);
const G_LEN = 78;

const bob = computed(() => ({ x: PIVOT.x + L * SIN, y: PIVOT.y + L * COS }));
const origin = { x: PIVOT.x, y: PIVOT.y + L };

const gravity = computed(() => ({ x: bob.value.x, y: bob.value.y + G_LEN }));
const tension = computed(() => ({ x: bob.value.x - 95 * SIN, y: bob.value.y - 95 * COS }));
/** 切向分力：大小 mg sinθ，方向指向平衡位置 */
const tangent = computed(() => ({
  x: bob.value.x - G_LEN * SIN * COS,
  y: bob.value.y + G_LEN * SIN * SIN,
}));
/** 沿摆线方向的分力：大小 mg cosθ，背离悬点 */
const radial = computed(() => ({
  x: bob.value.x + G_LEN * COS * SIN,
  y: bob.value.y + G_LEN * COS * COS,
}));
</script>

<template>
  <!-- 第 4 页：单摆摆球在 P 点的受力（G、F_T）与重力沿切向、径向的分解；step 2 突出回复力 -->
  <svg viewBox="0 0 500 390" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="单摆回复力示意图">
    <defs>
      <radialGradient :id="`pf24-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`pf24-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path
      d="M110 30 H390 M118 30 L110 22 M138 30 L130 22 M158 30 L150 22 M178 30 L170 22 M198 30 L190 22 M218 30 L210 22 M238 30 L230 22 M258 30 L250 22 M278 30 L270 22 M298 30 L290 22 M318 30 L310 22 M338 30 L330 22 M358 30 L350 22 M378 30 L370 22"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity=".4"
    />
    <line x1="110" y1="30" x2="390" y2="30" stroke="var(--c-text-dim)" stroke-width="3" stroke-linecap="round" />
    <circle :cx="PIVOT.x" :cy="PIVOT.y" r="5" fill="var(--c-text-dim)" />
    <line :x1="PIVOT.x" :y1="PIVOT.y" :x2="origin.x" :y2="origin.y" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 7" stroke-opacity=".45" />
    <line :x1="PIVOT.x" :y1="PIVOT.y" :x2="bob.x" :y2="bob.y" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
    <circle :cx="bob.x" :cy="bob.y" r="40" :fill="`url(#pf24-${uid}-glow)`" />
    <circle :cx="bob.x" :cy="bob.y" r="14" :fill="`url(#pf24-${uid}-ball)`" stroke="#fde68a" stroke-width="2" />
    <ellipse :cx="bob.x - 5" :cy="bob.y - 5" rx="4.2" ry="2.6" :transform="`rotate(-24 ${bob.x} ${bob.y})`" fill="#fff" opacity="0.5" />
    <circle :cx="origin.x" :cy="origin.y" r="4" fill="var(--c-text-dim)" />
    <path
      :d="`M${PIVOT.x} ${PIVOT.y + L} A${L} ${L} 0 0 1 ${bob.x} ${bob.y}`"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.6"
      stroke-dasharray="6 6"
      stroke-opacity=".55"
    />
    <path :d="`M${PIVOT.x} ${PIVOT.y + 42} A42 42 0 0 1 ${PIVOT.x + 42 * SIN} ${PIVOT.y + 42 * COS}`" fill="none" stroke="var(--c-accent)" stroke-width="1.8" />
    <text :x="PIVOT.x + 26" :y="PIVOT.y + 62" font-size="22" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">θ</text>
    <text :x="origin.x - 28" :y="origin.y + 20" font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">O</text>
    <text :x="bob.x + 10" :y="bob.y - 18" font-size="20" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">P</text>
    <g v-if="step >= 1">
      <CourseArrow :from="bob" :to="gravity" stroke="var(--c-danger)" :stroke-width="3.2" :head-size="12" />
      <CourseArrow :from="bob" :to="tension" stroke="var(--c-velocity)" :stroke-width="3.2" :head-size="12" />
      <text :x="bob.x + 8" :y="gravity.y + 22" font-size="22" fill="var(--c-danger)" font-family="KaTeX_Math" font-style="italic">G</text>
      <text :x="tension.x - 8" :y="tension.y + 6" font-size="22" fill="var(--c-velocity)" text-anchor="end">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan><tspan font-family="KaTeX_Main" font-size="15" dy="5">T</tspan>
      </text>
    </g>
    <g v-if="step >= 1">
      <line
        :x1="gravity.x"
        :y1="gravity.y"
        :x2="tangent.x"
        :y2="tangent.y"
        stroke="var(--c-text-dim)"
        stroke-width="1.3"
        stroke-dasharray="4 5"
        stroke-opacity=".65"
      />
      <line
        :x1="gravity.x"
        :y1="gravity.y"
        :x2="radial.x"
        :y2="radial.y"
        stroke="var(--c-text-dim)"
        stroke-width="1.3"
        stroke-dasharray="4 5"
        stroke-opacity=".65"
      />
      <CourseArrow :from="bob" :to="tangent" stroke="var(--c-accent)" :stroke-width="2.8" :head-size="11" />
      <CourseArrow :from="bob" :to="radial" stroke="var(--c-accent)" :stroke-width="2.8" :head-size="11" />
      <text v-if="step < 2" :x="tangent.x - 8" :y="tangent.y - 6" font-size="19" fill="var(--c-accent)" text-anchor="end">
        <tspan font-family="KaTeX_Math" font-style="italic">mg</tspan><tspan font-family="KaTeX_Main"> sin</tspan
        ><tspan font-family="KaTeX_Math" font-style="italic">θ</tspan>
      </text>
      <text :x="radial.x + 10" :y="radial.y + 4" font-size="19" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">mg</tspan><tspan font-family="KaTeX_Main"> cos</tspan
        ><tspan font-family="KaTeX_Math" font-style="italic">θ</tspan>
      </text>
    </g>
    <g v-if="step >= 2">
      <CourseArrow :from="bob" :to="tangent" stroke="var(--c-accent-light)" :stroke-width="5.2" :head-size="14" />
      <text :x="tangent.x - 10" :y="tangent.y - 14" font-size="21" fill="var(--c-accent-light)" text-anchor="end">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan><tspan font-family="KaTeX_Main"> = </tspan
        ><tspan font-family="KaTeX_Math" font-style="italic">mg</tspan><tspan font-family="KaTeX_Main"> sin</tspan
        ><tspan font-family="KaTeX_Math" font-style="italic">θ</tspan>
      </text>
    </g>
  </svg>
</template>
