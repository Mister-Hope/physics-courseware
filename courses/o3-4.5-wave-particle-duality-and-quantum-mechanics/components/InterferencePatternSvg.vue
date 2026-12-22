<!-- 4.5 P8：电子双缝干涉——初态只有入射电子束、双缝与空白屏；step≥1 才显出双缝后的波前与屏上明暗条纹 -->
<script setup lang="ts">
import { computed } from "vue";

/** Step = 当前页已点击数；≥1 时显示双缝后的波前与屏上干涉条纹 */
const { step = 0 } = defineProps<{ step?: number }>();

const revealed = computed(() => step >= 1);

/** 屏上 9 条亮纹的纵坐标与亮度（中央最亮、向两侧减弱，示意双缝干涉的等间距亮纹） */
const FRINGES = [0.3, 0.52, 0.78, 0.94, 1, 0.94, 0.78, 0.52, 0.3].map((opacity, i) => ({
  y: 150 + (i - 4) * 22,
  opacity,
}));

/** 两条缝的中心（与屏障开口对齐）以及屏的几何位置 */
const SLIT_TOP = 112;
const SLIT_BOTTOM = 188;
const SCREEN_X = 446;
const SCREEN_CENTER_X = 455;

/** 从每条缝向右扩散的波前半径 */
const WAVE_RADII = [34, 60, 86, 112, 138, 164, 190];
</script>

<template>
  <svg viewBox="0 0 520 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="xx3-inter-beam-head" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-velocity)" />
      </marker>
      <clipPath id="xx3-interference-waves-clip">
        <rect x="170" y="16" width="270" height="268" />
      </clipPath>
    </defs>
    <rect x="14" y="124" width="72" height="52" rx="11" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="2" />
    <circle cx="34" cy="150" r="6" fill="var(--c-accent)" />
    <text x="66" y="110" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">电子束</text>
    <g stroke="var(--c-velocity)" stroke-width="2.6" stroke-linecap="round" opacity="0.85">
      <line x1="86" y1="112" x2="150" y2="112" marker-end="url(#xx3-inter-beam-head)" />
      <line x1="86" y1="150" x2="154" y2="150" marker-end="url(#xx3-inter-beam-head)" />
      <line x1="86" y1="188" x2="150" y2="188" marker-end="url(#xx3-inter-beam-head)" />
    </g>
    <rect x="130" y="88" width="26" height="124" rx="12" fill="var(--c-velocity)" opacity="0.1" />
    <g stroke="var(--c-text-dim)" stroke-width="7" stroke-linecap="round">
      <line x1="166" y1="34" x2="166" y2="102" />
      <line x1="166" y1="122" x2="166" y2="178" />
      <line x1="166" y1="198" x2="166" y2="266" />
    </g>
    <text x="166" y="290" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">双缝</text>
    <g v-if="revealed" clip-path="url(#xx3-interference-waves-clip)" fill="none" stroke="var(--c-physics)" stroke-width="1.9">
      <g v-for="r in WAVE_RADII" :key="`top-${r}`" :opacity="r <= 112 ? 0.5 : 0.32">
        <circle :cx="166" :cy="SLIT_TOP" :r="r" />
      </g>
      <g v-for="r in WAVE_RADII" :key="`bottom-${r}`" :opacity="r <= 112 ? 0.5 : 0.32">
        <circle :cx="166" :cy="SLIT_BOTTOM" :r="r" />
      </g>
    </g>
    <rect :x="SCREEN_X" y="34" width="18" height="232" rx="8" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="2" />
    <g v-if="revealed" fill="var(--c-accent)">
      <rect v-for="fringe in FRINGES" :key="fringe.y" :x="SCREEN_X + 3" :y="fringe.y - 5" width="12" height="10" rx="5" :opacity="fringe.opacity" />
    </g>
    <text v-else :x="SCREEN_CENTER_X" y="158" text-anchor="middle" font-size="22" font-weight="700" fill="var(--c-text-mute)">?</text>
    <text :x="SCREEN_CENTER_X" y="290" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">屏</text>
  </svg>
</template>
