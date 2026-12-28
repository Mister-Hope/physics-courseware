<script setup lang="ts">
// 第 12 页：位置轴上的一条位移有向线段（由初位置指向末位置）；两个小图共用，只有起止位置不同
const { from = 0, to = 2 } = defineProps<{ from?: number; to?: number }>();

/** 位置轴：原点在 viewBox x = 230，每 1 m 对应 60 个 viewBox 单位（−2…2 落在 110…350） */
const ORIGIN_X = 230;
const UNIT = 60;
const AXIS_Y = 82;

/** 位置值 → viewBox 横坐标 */
const xOf = (value: number): number => ORIGIN_X + value * UNIT;

const TICKS = [-2, -1, 0, 1, 2];
const MINOR_TICKS = [-1.5, -0.5, 0.5, 1.5];
</script>

<template>
  <!-- 第 12 页：位置轴上的位移有向线段（箭头由初位置指向末位置）；加了主/副刻度、原点高亮与起点/终点标记 -->
  <svg viewBox="0 0 460 132" width="350" height="100" role="img" aria-label="位置轴上的位移箭头">
    <!-- 轴线与轴箭头 -->
    <line x1="18" :y1="AXIS_Y" x2="424" :y2="AXIS_Y" stroke="var(--c-neutral-500)" stroke-width="2.4" stroke-linecap="round" opacity="0.85" />
    <path d="M 418 74 L 433 82 L 418 90 Z" fill="var(--c-text-dim)" opacity="0.9" />
    <text x="436" :y="AXIS_Y - 10" font-family="KaTeX_Math" font-style="italic" style="font-size: 21px" fill="var(--c-text-dim)">x</text>
    <!-- 副刻度（半格，更细更淡） -->
    <g stroke="var(--c-neutral-500)" stroke-width="1.2" opacity="0.5">
      <line v-for="v in MINOR_TICKS" :key="v" :x1="xOf(v)" :y1="AXIS_Y - 4" :x2="xOf(v)" :y2="AXIS_Y + 4" />
    </g>
    <!-- 主刻度 -->
    <g stroke="var(--c-neutral-500)" stroke-width="1.8">
      <line v-for="v in TICKS" :key="v" :x1="xOf(v)" :y1="AXIS_Y - 7" :x2="xOf(v)" :y2="AXIS_Y + 7" />
    </g>
    <!-- 原点 -->
    <circle :cx="xOf(0)" :cy="AXIS_Y" r="4.6" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.8" />
    <!-- 刻度数字 -->
    <g font-family="KaTeX_Main" style="font-size: 20px" text-anchor="middle">
      <text v-for="v in TICKS" :key="v" :x="xOf(v)" :y="AXIS_Y + 31" :fill="v === 0 ? 'var(--c-text)' : 'var(--c-text-dim)'" :font-weight="v === 0 ? 600 : 400">
        {{ v < 0 ? `−${-v}` : v }}
      </text>
    </g>
    <!-- 位移矢量：柔光底衬 + 主箭头（尖端正好落在末位置） -->
    <line :x1="xOf(from)" :y1="AXIS_Y" :x2="xOf(to)" :y2="AXIS_Y" stroke="var(--c-accent)" stroke-width="13" stroke-linecap="round" opacity="0.16" />
    <CourseArrow :from="{ x: xOf(from), y: AXIS_Y }" :to="{ x: xOf(to), y: AXIS_Y }" stroke="var(--c-accent)" stroke-width="5.2" />
    <!-- 起点、终点标记 -->
    <circle :cx="xOf(from)" :cy="AXIS_Y" r="8.5" fill="var(--c-surface-solid)" stroke="var(--c-accent)" stroke-width="3.4" />
    <circle :cx="xOf(from)" :cy="AXIS_Y" r="3.2" fill="var(--c-accent)" />
    <!-- Δx 标注：放在箭头上方中点 -->
    <text
      :x="(xOf(from) + xOf(to)) / 2"
      :y="AXIS_Y - 24"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      style="font-size: 22px"
      fill="var(--c-accent)"
    >
      Δx
    </text>
    <path :d="`M ${(xOf(from) + xOf(to)) / 2} ${AXIS_Y - 20} l 0 12`" stroke="var(--c-accent)" stroke-width="1.3" stroke-dasharray="2.5 3" opacity="0.7" />
  </svg>
</template>
