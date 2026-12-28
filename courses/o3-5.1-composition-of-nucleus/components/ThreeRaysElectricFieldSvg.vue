<!-- 5.1 P5：电场中三种射线的偏转——上极板负极、下极板正极，电场向上；初态只画虚线极板与“？”，点击第 2 步才显出极性、电场与偏转轨迹 -->
<script setup lang="ts">
import { computed, useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

/** Step = 当前页已点击数；≥2 时揭晓极板极性、电场方向与三种射线的轨迹 */
const { step = 0 } = defineProps<{ step?: number }>();

const revealed = computed(() => step >= 2);

/** 电场线的横坐标（从下极板指向上极板，即由正极指向负极） */
const FIELD_X = [112, 168, 226, 284, 340];
</script>

<template>
  <svg viewBox="0 0 460 330" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-plate-neg`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.3" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.14" />
      </linearGradient>
      <linearGradient :id="`${uid}-plate-pos`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.28" />
        <stop offset="1" stop-color="#b91c1c" stop-opacity="0.14" />
      </linearGradient>
    </defs>
    <template v-if="!revealed">
      <rect x="72" y="66" width="308" height="10" rx="5" fill="none" stroke="var(--c-border)" stroke-width="2" stroke-dasharray="8 7" />
      <rect x="72" y="252" width="308" height="10" rx="5" fill="none" stroke="var(--c-border)" stroke-width="2" stroke-dasharray="8 7" />
      <text x="226" y="180" text-anchor="middle" font-size="42" font-weight="700" fill="var(--c-text-mute)">?</text>
    </template>
    <template v-else>
      <rect x="72" y="66" width="308" height="10" rx="5" :fill="paint('plate-neg')" stroke="var(--c-border)" stroke-width="2" />
      <rect x="72" y="252" width="308" height="10" rx="5" :fill="paint('plate-pos')" stroke="var(--c-border)" stroke-width="2" />
      <text x="44" y="79" text-anchor="middle" font-size="32" font-weight="700" fill="var(--c-velocity)">−</text>
      <text x="44" y="270" text-anchor="middle" font-size="32" font-weight="700" fill="var(--c-danger)">+</text>
      <text x="72" y="50" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">负极</text>
      <text x="72" y="286" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">正极</text>
      <g stroke="var(--c-text-dim)" stroke-width="2" opacity="0.55">
        <g v-for="x in FIELD_X" :key="x">
          <line :x1="x" y1="246" :x2="x" y2="88" />
          <polygon :points="`${x},76 ${x - 5},89 ${x + 5},89`" fill="var(--c-text-dim)" stroke="none" />
        </g>
      </g>
      <text x="362" y="142" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text-dim)">E</text>
      <path
        d="M 16 160 L 76 160 C 170 160 232 98 326 98 L 386 98"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="9"
        stroke-linecap="round"
        opacity="0.14"
      />
      <path
        d="M 16 160 L 76 160 C 170 160 232 222 326 222 L 386 222"
        fill="none"
        stroke="var(--c-velocity)"
        stroke-width="9"
        stroke-linecap="round"
        opacity="0.14"
      />
      <line x1="16" y1="160" x2="386" y2="160" stroke="var(--c-text-dim)" stroke-width="8" stroke-linecap="round" opacity="0.12" />
      <path d="M 16 160 L 76 160 C 170 160 232 98 326 98 L 386 98" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linecap="round" />
      <polygon points="400,98 386,91 386,105" fill="var(--c-accent)" />
      <path d="M 16 160 L 76 160 C 170 160 232 222 326 222 L 386 222" fill="none" stroke="var(--c-velocity)" stroke-width="3" stroke-linecap="round" />
      <polygon points="400,222 386,215 386,229" fill="var(--c-velocity)" />
      <line x1="16" y1="160" x2="386" y2="160" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-linecap="round" />
      <polygon points="400,160 386,154 386,166" fill="var(--c-text-dim)" />
      <text x="406" y="103" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">α</tspan> 射线
      </text>
      <text x="406" y="166" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">
        <tspan font-family="KaTeX_Math" font-style="italic">γ</tspan> 射线
      </text>
      <text x="406" y="227" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-velocity)">
        <tspan font-family="KaTeX_Math" font-style="italic">β</tspan> 射线
      </text>
    </template>
  </svg>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
