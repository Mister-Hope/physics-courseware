<!--
  第 12 页：远距离输电的系统。发电站（约 10 kV）→ 升压变压器（几百 kV）→ 高压输电线（总电阻 r）
  → 一次高压变电站（降到 100 kV 左右）→ 二次高压变电站（降到 10 kV 左右）→ 低压变电站（220 V / 380 V）→ 用户。
  降压是分几级完成的：一次→二次→低压，图上逐级标出电压。
  step >= 1 时把输电线段与线路电阻点亮，强调损耗发生在这一段。
-->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const active = computed(() => step >= 1);
const wireStroke = computed(() => (active.value ? "var(--c-accent)" : "var(--c-neutral-500)"));

/** 六个方框：x 起点、宽度、名称、名称颜色、下方标出的电压 */
const boxes = [
  { x: 70, w: 96, name: "发电站", color: "var(--c-text)", volt: "10 kV" },
  { x: 186, w: 96, name: "升压变压器", color: "var(--c-accent)", volt: "几百 kV" },
  { x: 390, w: 96, name: "一次高压变电站", color: "var(--c-accent-2)", volt: "100 kV 左右" },
  { x: 502, w: 104, name: "二次高压变电站", color: "var(--c-accent-2)", volt: "10 kV 左右" },
  { x: 622, w: 96, name: "低压变电站", color: "var(--c-accent-2)", volt: "220 V / 380 V" },
  { x: 734, w: 96, name: "用 户", color: "var(--c-physics)", volt: "" },
];
</script>

<template>
  <svg viewBox="0 0 900 200" width="900" height="200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pc-box" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-surface)" />
        <stop offset="100%" stop-color="var(--c-surface-solid)" />
      </linearGradient>
    </defs>

    <g v-for="b in boxes" :key="b.name">
      <rect :x="b.x" y="52" :width="b.w" height="64" rx="11" fill="url(#pc-box)" :stroke="b.color" stroke-width="1.3" />
      <text :x="b.x + b.w / 2" y="88" text-anchor="middle" font-size="12" :fill="b.color">{{ b.name }}</text>
      <text v-if="b.volt" :x="b.x + b.w / 2" y="152" text-anchor="middle" font-size="12" font-family="KaTeX_Main" fill="var(--c-text-dim)">{{ b.volt }}</text>
    </g>

    <!-- 连接箭头 -->
    <CourseArrow :from="{ x: 166, y: 84 }" :to="{ x: 186, y: 84 }" stroke="var(--c-neutral-500)" :stroke-width="2" />
    <CourseArrow :from="{ x: 486, y: 84 }" :to="{ x: 502, y: 84 }" stroke="var(--c-neutral-500)" :stroke-width="2" />
    <CourseArrow :from="{ x: 606, y: 84 }" :to="{ x: 622, y: 84 }" stroke="var(--c-neutral-500)" :stroke-width="2" />
    <CourseArrow :from="{ x: 718, y: 84 }" :to="{ x: 734, y: 84 }" stroke="var(--c-neutral-500)" :stroke-width="2" />

    <!-- 高压输电线（两相示意）：上导线带线路电阻 r -->
    <line x1="282" y1="108" x2="390" y2="108" stroke-width="2" :stroke="wireStroke" />
    <line x1="282" y1="68" x2="314" y2="68" stroke-width="2" :stroke="wireStroke" />
    <line x1="358" y1="68" x2="390" y2="68" stroke-width="2" :stroke="wireStroke" />
    <line v-if="active" x1="282" y1="68" x2="390" y2="68" stroke="var(--c-accent)" stroke-width="10" opacity="0.1" />
    <CircuitResistor :x="336" :y="68" orientation="horizontal" :length="44" label="r" :color="active ? 'var(--c-accent)' : 'var(--c-text-dim)'" />
    <text x="336" y="34" text-anchor="middle" font-size="12" :fill="active ? 'var(--c-accent)' : 'var(--c-text-dim)'">高压输电线</text>
  </svg>
</template>
