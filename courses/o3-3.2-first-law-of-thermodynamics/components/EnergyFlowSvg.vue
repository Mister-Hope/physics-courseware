<!-- 3.2 第 6 页：按 Q、W 的实际取值画出能量进出系统的方向，并标出 ΔU 的符号 -->
<script setup lang="ts">
import { computed, useId } from "vue";

const { q, w, deltaU } = defineProps<{ q: number; w: number; deltaU: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const heatColor = computed<string>(() => (q > 0 ? "var(--c-accent)" : q < 0 ? "var(--c-danger)" : "var(--c-text-dim)"));
const workColor = computed<string>(() => (w > 0 ? "var(--c-sky)" : w < 0 ? "var(--c-velocity)" : "var(--c-text-dim)"));
const stateColor = computed<string>(() => (deltaU > 0 ? "var(--c-ok)" : deltaU < 0 ? "var(--c-danger)" : "var(--c-text-dim)"));
const stateTint = computed<string>(() => (deltaU > 0 ? "rgba(52, 211, 153, 0.10)" : deltaU < 0 ? "rgba(248, 113, 113, 0.10)" : "rgba(148, 163, 184, 0.08)"));
const heatArrow = computed(() => (q > 0 ? { from: { x: 94, y: 162 }, to: { x: 160, y: 162 } } : { from: { x: 160, y: 162 }, to: { x: 94, y: 162 } }));
const workArrow = computed(() => (w > 0 ? { from: { x: 348, y: 162 }, to: { x: 290, y: 162 } } : { from: { x: 290, y: 162 }, to: { x: 348, y: 162 } }));
const signedU = computed<string>(() => (deltaU > 0 ? `+${deltaU}` : `${deltaU}`));
</script>

<template>
  <svg viewBox="0 0 440 280" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient :id="`${uid}-state`">
        <stop offset="0" :stop-color="stateColor" stop-opacity="0.18" />
        <stop offset="0.65" :stop-color="stateColor" stop-opacity="0.08" />
        <stop offset="1" :stop-color="stateColor" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-mol`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#f1f5f9" />
        <stop offset="0.55" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </radialGradient>
    </defs>
    <circle cx="225" cy="162" r="92" :fill="paint('state')" />
    <!-- 左侧：热传递 -->
    <rect
      x="14"
      y="132"
      width="78"
      height="60"
      rx="14"
      :fill="q !== 0 ? 'rgba(226, 168, 70, 0.09)' : 'var(--c-surface)'"
      stroke="var(--c-border)"
      stroke-width="1.6"
    />
    <text x="53" y="167" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">
      {{ q > 0 ? "高温热源" : q < 0 ? "低温热源" : "热传递" }}
    </text>

    <line v-if="q === 0" x1="94" y1="162" x2="160" y2="162" stroke="var(--c-border)" stroke-width="2" stroke-dasharray="4 5" />
    <CourseArrow v-else :from="heatArrow.from" :to="heatArrow.to" :stroke="heatColor" :stroke-width="4.2" :head-size="14" />
    <text x="127" y="130" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="18" :fill="heatColor">
      {{ q > 0 ? "Q > 0" : q < 0 ? "Q < 0" : "Q = 0" }}
    </text>
    <text x="127" y="199" text-anchor="middle" font-size="15" :fill="heatColor">
      {{ q > 0 ? "吸热" : q < 0 ? "放热" : "不传热" }}
    </text>

    <!-- 中间：热力学系统 -->
    <rect x="164" y="98" width="122" height="128" rx="22" :fill="stateTint" :stroke="stateColor" stroke-width="2.4" />
    <g :fill="paint('mol')" opacity="0.92">
      <circle cx="188" cy="124" r="4.5" />
      <circle cx="213" cy="117" r="4.5" />
      <circle cx="241" cy="123" r="4.5" />
      <circle cx="262" cy="139" r="4.5" />
      <circle cx="197" cy="143" r="4.5" />
      <circle cx="228" cy="140" r="4.5" />
    </g>
    <text x="225" y="178" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">内能变化</text>
    <text x="225" y="210" text-anchor="middle" font-family="KaTeX_Main" font-size="25" font-weight="700" :fill="stateColor">{{ signedU }} J</text>

    <!-- 右侧：外界做功 -->
    <rect
      x="348"
      y="132"
      width="78"
      height="60"
      rx="14"
      :fill="w !== 0 ? 'rgba(96, 165, 250, 0.09)' : 'var(--c-surface)'"
      stroke="var(--c-border)"
      stroke-width="1.6"
    />
    <text x="387" y="167" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">外界</text>

    <line v-if="w === 0" x1="290" y1="162" x2="348" y2="162" stroke="var(--c-border)" stroke-width="2" stroke-dasharray="4 5" />
    <CourseArrow v-else :from="workArrow.from" :to="workArrow.to" :stroke="workColor" :stroke-width="4.2" :head-size="14" />
    <text x="319" y="130" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="18" :fill="workColor">
      {{ w > 0 ? "W > 0" : w < 0 ? "W < 0" : "W = 0" }}
    </text>
    <text x="319" y="199" text-anchor="middle" font-size="15" :fill="workColor">
      {{ w > 0 ? "外界做功" : w < 0 ? "对外做功" : "不做功" }}
    </text>
  </svg>
</template>
