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
    <text x="22" y="32" font-size="24" fill="var(--c-text-dim)">{{ stageLabel }}</text>

    <line :x1="36" :y1="RAIL_Y" :x2="864" :y2="RAIL_Y" stroke="var(--c-text-mute)" stroke-width="2.6" />
    <line v-for="x in railTicks" :key="x" :x1="x" :y1="RAIL_Y" :x2="x - 9" :y2="RAIL_Y + 10" stroke="var(--c-text-mute)" stroke-width="1.5" opacity="0.55" />

    <g v-for="cart in carts" :key="cart.key">
      <rect :x="cart.x" :y="BODY_Y" :width="CART_W" :height="CART_H" rx="8" fill="var(--c-surface)" :stroke="cart.color" stroke-width="2.4" />
      <circle :cx="cart.x + 30" :cy="WHEEL_Y" r="11" fill="var(--c-text-dim)" />
      <circle :cx="cart.x + 94" :cy="WHEEL_Y" r="11" fill="var(--c-text-dim)" />
      <text :x="cart.x + CART_W / 2" :y="BODY_Y + 36" font-family="KaTeX_Math" font-style="italic" font-size="28" :fill="cart.color" text-anchor="middle">
        {{ cart.label }}
      </text>
    </g>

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
