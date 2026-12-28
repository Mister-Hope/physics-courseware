<script setup lang="ts">
/** 第 3 页（弹性碰撞架）：两辆小车相撞的三帧。 before：A 以速度 v 撞向静止的 B；compress：两车之间带弹簧的碰撞架被压缩； after：弹性势能恢复，两车分离。 */
import { computed } from "vue";

const { stage = "before" } = defineProps<{ stage?: "before" | "compress" | "after" }>();

const AX = computed(() => (stage === "compress" ? 324 : 158));
const BX = computed(() => (stage === "compress" ? 492 : 572));
const CART_W = 124;
const CART_H = 56;
const BODY_Y = 104;
const WHEEL_Y = 170;
const RAIL_Y = 188;
const stageLabel = computed(() => ({ before: "碰前", compress: "碰撞时", after: "碰后" })[stage]);

/** 水平弹簧折线，x0 < x1，围绕 y 上下摆动。 */
const springPath = (x0: number, x1: number, y: number): string => {
  const n = 4;
  const points = [`${x0},${y}`];
  for (let i = 0; i < n * 2; i += 1) {
    const x = x0 + ((i + 0.5) / (n * 2)) * (x1 - x0);
    points.push(`${x.toFixed(1)},${(y + (i % 2 === 0 ? -9 : 9)).toFixed(1)}`);
  }
  points.push(`${x1},${y}`);
  return `M${points.join(" L")}`;
};

const springA = computed(() => {
  const start = AX.value + CART_W;
  return springPath(start, start + (stage === "compress" ? 22 : 42), BODY_Y + CART_H / 2);
});
const springB = computed(() => {
  const end = BX.value;
  return springPath(end - (stage === "compress" ? 22 : 42), end, BODY_Y + CART_H / 2);
});
const carts = computed(() => [
  { key: "A", x: AX.value, color: "var(--c-accent)", label: "A" },
  { key: "B", x: BX.value, color: "var(--c-physics)", label: "B" },
]);
const railTicks = Array.from({ length: 26 }, (_, i) => 46 + i * 32);
</script>

<template>
  <svg viewBox="0 0 900 236" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ec-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.34" stop-color="#f5bd5b" />
        <stop offset="1" stop-color="#b96a1d" />
      </linearGradient>
      <linearGradient id="ec-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.34" stop-color="#7cb8fb" />
        <stop offset="1" stop-color="#2f63bd" />
      </linearGradient>
      <radialGradient id="ec-wheel" cx="36%" cy="30%" r="72%">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.42" stop-color="#64748b" />
        <stop offset="1" stop-color="#1e293b" />
      </radialGradient>
      <linearGradient id="ec-rail" x1="0" x2="1">
        <stop offset="0" stop-color="var(--c-text-mute)" stop-opacity="0.15" />
        <stop offset="0.5" stop-color="var(--c-text-mute)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-text-mute)" stop-opacity="0.15" />
      </linearGradient>
    </defs>
    <text x="22" y="32" font-size="24" fill="var(--c-text-dim)">{{ stageLabel }}</text>

    <line :x1="36" :y1="RAIL_Y" :x2="864" :y2="RAIL_Y" stroke="url(#ec-rail)" stroke-width="3" />
    <line v-for="x in railTicks" :key="x" :x1="x" :y1="RAIL_Y" :x2="x - 9" :y2="RAIL_Y + 10" stroke="var(--c-text-mute)" stroke-width="1.5" opacity="0.55" />

    <g v-for="cart in carts" :key="cart.key">
      <ellipse :cx="cart.x + CART_W / 2" :cy="183" rx="56" ry="4.5" fill="#000" opacity="0.32" />
      <rect
        :x="cart.x"
        :y="BODY_Y"
        :width="CART_W"
        :height="CART_H"
        rx="10"
        :fill="cart.key === 'A' ? 'url(#ec-gold)' : 'url(#ec-blue)'"
        :stroke="cart.color"
        stroke-width="2.2"
      />
      <rect :x="cart.x + 9" :y="BODY_Y + 7" :width="CART_W - 18" height="8" rx="4" fill="#fff" opacity="0.33" />
      <circle :cx="cart.x + 30" :cy="WHEEL_Y" r="12" fill="url(#ec-wheel)" :stroke="cart.color" stroke-width="1.8" />
      <circle :cx="cart.x + 94" :cy="WHEEL_Y" r="12" fill="url(#ec-wheel)" :stroke="cart.color" stroke-width="1.8" />
      <circle :cx="cart.x + 30" :cy="WHEEL_Y" r="3.2" fill="#e2e8f0" opacity="0.5" />
      <circle :cx="cart.x + 94" :cy="WHEEL_Y" r="3.2" fill="#e2e8f0" opacity="0.5" />
      <text
        :x="cart.x + CART_W / 2"
        :y="BODY_Y + 36"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="28"
        :fill="cart.key === 'A' ? '#3b2208' : '#10204a'"
        text-anchor="middle"
      >
        {{ cart.label }}
      </text>
    </g>

    <rect :x="AX + CART_W - 4" :y="BODY_Y + 16" width="5" height="24" rx="1.5" fill="var(--c-accent)" opacity="0.8" />
    <rect :x="BX - 1" :y="BODY_Y + 16" width="5" height="24" rx="1.5" fill="var(--c-physics)" opacity="0.8" />
    <path :d="springA" fill="none" stroke="var(--c-accent)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.13" />
    <path :d="springB" fill="none" stroke="var(--c-physics)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.13" />
    <path :d="springA" fill="none" stroke="var(--c-accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
    <path :d="springB" fill="none" stroke="var(--c-physics)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

    <g v-if="stage === 'before'">
      <CourseArrow :from="{ x: AX + 42, y: 76 }" :to="{ x: AX + 132, y: 76 }" stroke="var(--c-accent)" :stroke-width="3.2" :head-size="12" />
      <text :x="AX + 68" y="62" font-family="KaTeX_Math" font-style="italic" font-size="25" fill="var(--c-accent)">v</text>
      <text :x="BX + CART_W / 2" y="78" font-size="24" fill="var(--c-text-dim)" text-anchor="middle">静止</text>
    </g>

    <g v-if="stage === 'after'">
      <CourseArrow :from="{ x: AX + 46, y: 76 }" :to="{ x: AX - 44, y: 76 }" stroke="var(--c-accent)" :stroke-width="3.2" :head-size="12" />
      <text :x="AX - 54" y="62" font-family="KaTeX_Math" font-style="italic" font-size="25" fill="var(--c-accent)" text-anchor="end">v′</text>
      <CourseArrow :from="{ x: BX + 46, y: 76 }" :to="{ x: BX + 136, y: 76 }" stroke="var(--c-physics)" :stroke-width="3.2" :head-size="12" />
      <text :x="BX + 72" y="62" font-family="KaTeX_Math" font-style="italic" font-size="25" fill="var(--c-physics)">v′</text>
    </g>
  </svg>
</template>
