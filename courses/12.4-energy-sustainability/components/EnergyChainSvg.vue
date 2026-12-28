<!-- 引课页：燃料一路转化下去的能量链（化学能 → 内能 → 机械能 → 电能 → 光能、内能），说明"能量没消失，只是在换形式" -->
<template>
  <svg viewBox="0 0 660 118" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ec-g0" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-force) 30%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-force) 8%, transparent)" />
      </linearGradient>
      <linearGradient id="ec-g1" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-accent) 28%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent) 8%, transparent)" />
      </linearGradient>
      <linearGradient id="ec-g2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-ok) 26%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-ok) 6%, transparent)" />
      </linearGradient>
      <linearGradient id="ec-g3" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-velocity) 30%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-velocity) 8%, transparent)" />
      </linearGradient>
      <linearGradient id="ec-g4" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-accent-light) 30%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent-light) 8%, transparent)" />
      </linearGradient>
    </defs>
    <g v-for="(node, i) in nodes" :key="node.title">
      <rect :x="node.x" y="32" width="110" height="52" rx="12" fill="none" stroke="var(--c-accent)" stroke-width="4" opacity="0.16" />
      <path
        class="ec-flow"
        :d="`M ${node.x + 6} 58 H ${node.x + 104}`"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2.6"
        stroke-linecap="round"
        stroke-dasharray="1 22"
        opacity="0.75"
      />
      <rect :x="node.x" y="32" width="110" height="52" rx="12" :fill="`url(#ec-g${i})`" stroke="color-mix(in srgb, var(--c-accent) 40%, transparent)" />
      <text :x="node.x + 55" y="55" text-anchor="middle" font-size="15" fill="var(--c-text)">{{ node.title }}</text>
      <text :x="node.x + 55" y="73" text-anchor="middle" font-size="11" fill="var(--c-text-dim)">{{ node.sub }}</text>
    </g>
    <CourseArrow
      v-for="(node, i) in nodes.slice(0, -1)"
      :key="`arrow-${i}`"
      :from="{ x: node.x + 113, y: 58 }"
      :to="{ x: nodes[i + 1].x - 3, y: 58 }"
      stroke="var(--c-accent)"
      :stroke-width="2.2"
    />
  </svg>
</template>

<script setup lang="ts">
const nodes = [
  { x: 12, title: "化学能", sub: "燃料" },
  { x: 144, title: "内能", sub: "燃烧" },
  { x: 276, title: "机械能", sub: "汽轮机" },
  { x: 408, title: "电能", sub: "发电机" },
  { x: 540, title: "光能、内能", sub: "灯泡" },
];
</script>

<style scoped>
.ec-flow {
  animation: ec-flow 1.6s linear infinite;
}

@keyframes ec-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -23;
  }
}
</style>
