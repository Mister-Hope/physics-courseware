<script setup lang="ts">
/** 第 10 页：多级火箭逐级抛壳。stage 0 起飞全箭，1 抛掉一级，2 再抛掉二级。 */
const { stage = 0 } = defineProps<{ stage?: number }>();
</script>

<template>
  <svg viewBox="0 0 900 188" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ms-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7cf7d" />
        <stop offset="0.4" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b06a14" />
      </linearGradient>
      <linearGradient id="ms-teal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#99f6e4" />
        <stop offset="0.4" stop-color="#2dd4bf" />
        <stop offset="1" stop-color="#0f766e" />
      </linearGradient>
      <linearGradient id="ms-payload" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="0.45" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
    </defs>
    <text x="20" y="34" font-size="24" fill="var(--c-text-dim)">起飞：一、二级 + 有效载荷</text>
    <rect x="20" y="54" width="8" height="74" rx="4" fill="var(--c-accent)" opacity="0.8" />
    <g>
      <rect x="42" y="72" width="58" height="56" rx="9" fill="url(#ms-gold)" />
      <text x="71" y="108" font-size="20" fill="#0b1220" font-weight="700" text-anchor="middle">一级</text>
      <rect x="105" y="72" width="58" height="56" rx="9" fill="url(#ms-teal)" />
      <text x="134" y="108" font-size="20" fill="#08101e" font-weight="700" text-anchor="middle">二级</text>
      <rect x="168" y="72" width="68" height="56" rx="9" fill="url(#ms-payload)" />
      <text x="202" y="108" font-size="20" fill="#0b1220" font-weight="700" text-anchor="middle">载荷</text>
    </g>
    <text x="20" y="160" font-size="22" fill="var(--c-text-dim)">一级燃料用完</text>
    <g v-if="stage >= 1" class="ms-appear">
      <CourseArrow :from="{ x: 246, y: 101 }" :to="{ x: 330, y: 101 }" stroke="var(--c-text-dim)" :stroke-width="4" :head-size="15" />
      <g>
        <rect x="350" y="72" width="58" height="56" rx="9" fill="url(#ms-teal)" />
        <text x="379" y="108" font-size="20" fill="#08101e" font-weight="700" text-anchor="middle">二级</text>
        <rect x="413" y="72" width="68" height="56" rx="9" fill="url(#ms-payload)" />
        <text x="447" y="108" font-size="20" fill="#0b1220" font-weight="700" text-anchor="middle">载荷</text>
      </g>
      <text x="350" y="160" font-size="22" fill="var(--c-accent)">抛掉一级空壳</text>
    </g>
    <g v-if="stage >= 2" class="ms-appear">
      <CourseArrow :from="{ x: 500, y: 101 }" :to="{ x: 588, y: 101 }" stroke="var(--c-text-dim)" :stroke-width="4" :head-size="15" />
      <rect x="610" y="72" width="76" height="56" rx="9" fill="url(#ms-payload)" />
      <text x="648" y="108" font-size="20" fill="#0b1220" font-weight="700" text-anchor="middle">载荷</text>
      <text x="610" y="160" font-size="22" fill="var(--c-accent)">抛掉二级空壳</text>
    </g>
  </svg>
</template>

<style scoped>
.ms-appear {
  animation: ms-fade 0.3s ease-out both;
}

@keyframes ms-fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
