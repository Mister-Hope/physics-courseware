<script setup lang="ts">
/** 第 3 页：炮身反冲。after 显示射击后（炮弹右移、炮身左移），showArrows 时才叠加速度箭头。 */
const { after = false, showArrows = false } = defineProps<{
  after?: boolean;
  showArrows?: boolean;
}>();
</script>

<template>
  <svg viewBox="0 0 900 260" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <text x="22" y="32" font-size="25" fill="var(--c-text-dim)">{{ after ? "射击后" : "射击前" }}</text>
    <SurfaceHatch :from="{ x: 20, y: 230 }" :to="{ x: 880, y: 230 }" side="below" />
    <line x1="20" y1="230" x2="880" y2="230" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.55" />
    <g :transform="after ? 'translate(-58 0)' : 'translate(0 0)'">
      <line x1="510" y1="126" x2="630" y2="96" stroke="var(--c-neutral-200)" stroke-width="30" stroke-linecap="round" />
      <circle cx="630" cy="96" r="20" fill="var(--c-neutral-600)" stroke="var(--c-neutral-300)" stroke-width="2" />
      <rect x="310" y="132" width="220" height="58" rx="12" fill="var(--c-surface-solid)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <path d="M 320 158 C 382 140 454 140 514 154" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.14" />
      <circle cx="356" cy="198" r="27" fill="var(--c-neutral-700)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <circle cx="488" cy="198" r="27" fill="var(--c-neutral-700)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <circle cx="356" cy="198" r="9" fill="var(--c-neutral-500)" />
      <circle cx="488" cy="198" r="9" fill="var(--c-neutral-500)" />
      <text x="390" y="177" font-family="KaTeX_Math" font-style="italic" font-size="31" fill="var(--c-accent)">M</text>
    </g>
    <circle :cx="after ? 782 : 636" :cy="after ? 84 : 96" r="20" fill="var(--c-physics)" />
    <circle :cx="(after ? 782 : 636) - 6" :cy="(after ? 84 : 96) - 6" r="6" fill="#fff" opacity="0.23" />
    <text :x="after ? 756 : 636" :y="after ? 48 : 63" font-family="KaTeX_Math" font-style="italic" font-size="29" fill="var(--c-physics)" text-anchor="middle">
      m
    </text>
    <g v-if="showArrows && after">
      <CourseArrow :from="{ x: 242, y: 80 }" :to="{ x: 70, y: 80 }" stroke="var(--c-accent)" :stroke-width="4.4" :head-size="16" />
      <text x="156" y="64" font-family="KaTeX_Math" font-style="italic" font-size="30" fill="var(--c-accent)" text-anchor="middle">V</text>
      <CourseArrow :from="{ x: 812, y: 84 }" :to="{ x: 888, y: 84 }" stroke="var(--c-physics)" :stroke-width="4.4" :head-size="16" />
      <text x="847" y="64" font-family="KaTeX_Math" font-style="italic" font-size="30" fill="var(--c-physics)" text-anchor="middle">v</text>
    </g>
  </svg>
</template>
