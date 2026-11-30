<!--
  第二课时：自耦变压器的电路符号（人教版选必二 图 3.3-7 的甲/乙两种接法）。
  只有一个线圈：整段匝数 n1、抽头以下的匝数 n2，把其中一段当原线圈、另一段当副线圈。
  variant="down"（甲）：U1 接整段 n1、U2 接抽头以下 n2 —— 降压；
  variant="up"（乙）：U1 接上半段 n1、U2 接整段 n2 —— 升压。
-->
<script setup lang="ts">
import { computed } from "vue";

const { variant = "down", showCore = false } = defineProps<{
  /** 接法：`down` = 降压（U1 跨整段），`up` = 升压（U2 跨整段） */
  variant?: "down" | "up";
  /** 是否画铁芯（两道竖线）；教材不画，默认关 */
  showCore?: boolean;
}>();

/** 线圈：单列半圆向左鼓出；铁芯画在右侧，默认不画（教材不画铁芯） */
const coilX = 196;
const coilTop = 60;
const arcR = 15;
const turns = 4;
const coilBottom = coilTop + turns * 2 * arcR;
const tapY = coilTop + (turns / 2) * 2 * arcR;

/** 两条测量线的横向位置：外列 x = outerX，内列 x = innerX */
const outerX = 72;
const innerX = 118;

const isDown = computed(() => variant === "down");

const coilPath = computed(() => {
  let d = `M ${coilX} ${coilTop}`;
  for (let i = 0; i < turns; i += 1) d += ` A ${arcR} ${arcR} 0 0 0 ${coilX} ${coilTop + (i + 1) * 2 * arcR}`;
  return d;
});

/** 测量线跨度：降压时 U1 在外列、U2 在内列；升压时反过来 */
const u1 = computed(() => (isDown.value ? { x: outerX, a: coilTop, b: coilBottom } : { x: innerX, a: coilTop, b: tapY }));
const u2 = computed(() => (isDown.value ? { x: innerX, a: tapY, b: coilBottom } : { x: outerX, a: coilTop, b: coilBottom }));

/** 匝数括号：n1 一列（x = 236）、n2 一列（x = 278），互不重叠 */
const n1 = computed(() => (isDown.value ? { a: coilTop, b: coilBottom } : { a: coilTop, b: tapY }));
const n2 = computed(() => (isDown.value ? { a: tapY, b: coilBottom } : { a: coilTop, b: coilBottom }));

const bracket = (x: number, span: { a: number; b: number }): string => `M ${x - 7} ${span.a} H ${x} V ${span.b} H ${x - 7}`;

/** 内列测量线的另一头落在既有引线上 —— 画实心节点；三个引线端头画空心接线柱 */
const tapDotY = computed(() => (isDown.value ? coilBottom : coilTop));
</script>

<template>
  <svg viewBox="28 42 304 158" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 铁芯（右侧两根竖线）：教材不画，需要时再开 -->
    <g v-if="showCore">
      <line :x1="coilX + 8" :y1="coilTop - 10" :x2="coilX + 8" :y2="coilBottom + 10" stroke="var(--c-text-dim)" stroke-width="2.4" />
      <line :x1="coilX + 14" :y1="coilTop - 10" :x2="coilX + 14" :y2="coilBottom + 10" stroke="var(--c-text-dim)" stroke-width="2.4" />
    </g>

    <!-- 三根引线：上端、抽头、下端 -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.8" stroke-linecap="round">
      <path :d="`M ${coilX} ${coilTop} H ${outerX}`" />
      <path :d="`M ${coilX} ${tapY} H ${innerX}`" />
      <path :d="`M ${coilX} ${coilBottom} H ${outerX}`" />
    </g>

    <!-- 唯一的线圈 -->
    <path :d="coilPath" fill="none" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="butt" stroke-linejoin="round" />

    <!-- 电压测量：双头箭头（颜色与导线区分开，不读成短接） -->
    <CourseArrow :from="{ x: u1.x, y: (u1.a + u1.b) / 2 }" :to="{ x: u1.x, y: u1.a }" stroke="var(--c-physics)" stroke-width="1.6" />
    <CourseArrow :from="{ x: u1.x, y: (u1.a + u1.b) / 2 }" :to="{ x: u1.x, y: u1.b }" stroke="var(--c-physics)" stroke-width="1.6" />
    <CourseArrow :from="{ x: u2.x, y: (u2.a + u2.b) / 2 }" :to="{ x: u2.x, y: u2.a }" stroke="var(--c-physics)" stroke-width="1.6" />
    <CourseArrow :from="{ x: u2.x, y: (u2.a + u2.b) / 2 }" :to="{ x: u2.x, y: u2.b }" stroke="var(--c-physics)" stroke-width="1.6" />

    <!-- 接线柱：三个引线端头画空心圆，内列落在线上的那头画实心节点 -->
    <g fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.6">
      <circle :cx="outerX" :cy="coilTop" r="3.2" />
      <circle :cx="outerX" :cy="coilBottom" r="3.2" />
      <circle :cx="innerX" :cy="tapY" r="3.2" />
    </g>
    <circle :cx="innerX" :cy="tapDotY" r="3.2" fill="var(--c-text)" />

    <!-- 电压标签 -->
    <text :x="u1.x - 16" :y="(u1.a + u1.b) / 2 + 6" text-anchor="end" font-size="15" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">1</tspan>
    </text>
    <text :x="u2.x - 16" :y="(u2.a + u2.b) / 2 + 6" text-anchor="end" font-size="15" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11" font-family="KaTeX_Main">2</tspan>
    </text>

    <!-- 匝数括号 -->
    <g fill="none" stroke="var(--c-accent)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path :d="bracket(236, n1)" />
      <path :d="bracket(278, n2)" />
    </g>
    <text x="242" :y="(n1.a + n1.b) / 2 + 6" font-size="14" font-weight="700" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="284" :y="(n2.a + n2.b) / 2 + 6" font-size="14" font-weight="700" fill="var(--c-accent)">
      <tspan font-family="KaTeX_Math" font-style="italic">n</tspan>
      <tspan dy="4" font-size="10" font-family="KaTeX_Main">2</tspan>
    </text>
  </svg>
</template>
