<script setup lang="ts">
// 2.5 液体 P8：固液接触层中，一个液体分子同时受固体分子吸引（附着力）和相邻液体分子吸引（内聚力）。
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 440 330" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <text v-if="step >= 1" x="26" y="30" font-size="16" fill="var(--c-sky)">内聚力：周围液体分子的吸引</text>

    <rect x="24" y="52" width="392" height="148" rx="12" fill="rgba(96,165,250,0.10)" stroke="rgba(96,165,250,0.35)" stroke-width="1.4" />
    <rect x="24" y="208" width="392" height="58" rx="10" fill="var(--c-neutral-700)" stroke="var(--c-neutral-500)" stroke-width="2" />
    <text x="40" y="78" font-size="15" fill="var(--c-text-dim)">液体</text>
    <text x="40" y="242" font-size="15" fill="var(--c-text-dim)">固体</text>

    <g fill="var(--c-neutral-300)">
      <circle v-for="(x, i) in [106, 140, 174, 208, 242, 276, 310, 344]" :key="`s-top-${i}`" :cx="x" cy="230" r="8" />
      <circle v-for="(x, i) in [123, 157, 191, 225, 259, 293, 327]" :key="`s-bot-${i}`" :cx="x" cy="252" r="8" />
    </g>

    <g fill="var(--c-sky)" opacity="0.84">
      <circle v-for="(x, i) in [112, 158, 204, 250, 296, 342]" :key="`l-1-${i}`" :cx="x" cy="108" r="8" />
      <circle v-for="(x, i) in [78, 124, 170, 216, 262, 308, 354]" :key="`l-2-${i}`" :cx="x" cy="144" r="8" />
      <circle v-for="(x, i) in [98, 150, 278, 330, 372]" :key="`l-3-${i}`" :cx="x" cy="180" r="8" />
    </g>

    <!-- 橙色分子处于最靠近固体的液体薄层 -->
    <circle cx="214" cy="180" r="12" fill="var(--c-accent)" stroke="var(--c-bg)" stroke-width="2" />

    <g v-if="step >= 1">
      <!-- 内聚力：指向左右相邻的液体分子 -->
      <g stroke="var(--c-sky)" stroke-width="3.4" stroke-linecap="round">
        <line x1="200" y1="180" x2="172" y2="180" />
        <line x1="228" y1="180" x2="256" y2="180" />
      </g>
      <polygon points="160,180 174,173 174,187" fill="var(--c-sky)" />
      <polygon points="268,180 254,173 254,187" fill="var(--c-sky)" />

      <!-- 附着力：指向下方固体 -->
      <line x1="214" y1="194" x2="214" y2="214" stroke="var(--c-accent)" stroke-width="3.6" stroke-linecap="round" />
      <polygon points="214,226 206,210 222,210" fill="var(--c-accent)" />
    </g>

    <text v-if="step >= 1" x="24" y="316" font-size="16" fill="var(--c-accent)">附着力：固体分子的吸引</text>
  </svg>
</template>
