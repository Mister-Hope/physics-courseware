<!-- 4.5 P7：电子束穿过晶体薄膜，荧光屏上才逐步显现同心圆环（由 step 控制显隐；初态屏幕为空，不提前泄露结果） -->
<script setup lang="ts">
import { computed } from "vue";

/** Step = 当前页已点击数；≥1 时显示衍射图样 */
const { step = 0 } = defineProps<{ step?: number }>();

const revealed = computed(() => step >= 1);
</script>

<template>
  <svg viewBox="0 0 520 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="xx3-diff-beam-head" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-velocity)" />
      </marker>
    </defs>
    <rect x="14" y="124" width="72" height="52" rx="11" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="2" />
    <circle cx="34" cy="150" r="6" fill="var(--c-accent)" />
    <text x="50" y="108" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">电子枪</text>
    <line x1="86" y1="150" x2="204" y2="150" stroke="var(--c-velocity)" stroke-width="3" stroke-linecap="round" marker-end="url(#xx3-diff-beam-head)" />
    <text x="140" y="134" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">电子束</text>
    <rect x="206" y="76" width="12" height="148" rx="5" fill="var(--c-physics)" opacity="0.6" />
    <text x="212" y="256" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">晶体薄膜</text>
    <g stroke="var(--c-accent)" stroke-width="1.8" opacity="0.42" fill="none">
      <line x1="220" y1="150" x2="384" y2="100" />
      <line x1="220" y1="150" x2="384" y2="150" />
      <line x1="220" y1="150" x2="384" y2="200" />
    </g>
    <rect x="378" y="34" width="128" height="232" rx="16" fill="var(--c-surface)" fill-opacity="0.55" stroke="var(--c-border)" stroke-width="2" />
    <g v-if="revealed" fill="none" stroke="var(--c-physics)" stroke-linecap="round">
      <circle cx="442" cy="150" r="20" stroke-width="2.2" opacity="0.95" />
      <circle cx="442" cy="150" r="34" stroke-width="2.2" opacity="0.92" />
      <circle cx="442" cy="150" r="48" stroke-width="2.4" opacity="0.88" />
      <circle cx="442" cy="150" r="60" stroke-width="2.4" opacity="0.8" />
      <circle cx="442" cy="150" r="5" fill="var(--c-accent)" stroke="none" />
    </g>
    <text x="442" y="290" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">荧光屏</text>
  </svg>
</template>
