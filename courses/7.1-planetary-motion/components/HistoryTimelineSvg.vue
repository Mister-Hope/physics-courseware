<script setup lang="ts">
/** 第 4 页：从“天圆地方”到开普勒三定律的历史脉络。 五个节点依次是：古代中国的天圆地方 → 托勒密地心说 → 哥白尼日心说 → 第谷的精密观测 → 开普勒归纳总结出三定律； 最后一个节点用强调色，配合页面上“三定律是在第谷的观测数据上归纳总结出来的”这句考点。 */
interface Node {
  x: number;
  /** 主标题（人名与贡献） */
  main: string;
  /** 副标题（国籍与年代） */
  sub: string;
  /** 文字放在时间轴上方还是下方（上下交错，避免挤在一起） */
  above: boolean;
  /** 是否强调（开普勒节点） */
  accent?: boolean;
}

const NODES: Node[] = [
  { x: 82, main: "天圆地方", sub: "古代中国", above: true },
  { x: 266, main: "托勒密 · 地心说", sub: "古希腊，约 2 世纪", above: false },
  { x: 450, main: "哥白尼 · 日心说", sub: "波兰，1543《天体运行论》", above: true },
  { x: 634, main: "第谷 · 精密观测", sub: "丹麦，20 余年观测火星", above: false },
  { x: 818, main: "开普勒 · 三定律", sub: "德国，第谷的助手", above: true, accent: true },
];
const AXIS_Y = 150;
</script>

<template>
  <svg
    viewBox="0 55 900 190"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="历史脉络：天圆地方、托勒密地心说、哥白尼日心说、第谷精密观测、开普勒归纳总结出三定律。"
  >
    <defs>
      <linearGradient id="ht-axis" gradientUnits="userSpaceOnUse" x1="50" y1="150" x2="880" y2="150">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.25" />
        <stop offset="0.48" stop-color="var(--c-neutral-300)" stop-opacity="0.62" />
        <stop offset="0.9" stop-color="var(--c-accent)" stop-opacity="0.88" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.9" />
      </linearGradient>
      <radialGradient id="ht-glow-gold" cx="0.36" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.48" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.52" />
      </radialGradient>
      <radialGradient id="ht-glow-blue" cx="0.36" cy="0.3" r="0.78">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.44" stop-color="var(--c-accent-2)" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.7" />
      </radialGradient>
      <filter id="ht-soft" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="3" /></filter>
      <filter id="ht-aura" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <line :x1="50" :y1="AXIS_Y + 3" :x2="880" :y2="AXIS_Y + 3" stroke="var(--c-accent-2)" stroke-width="5" opacity="0.26" filter="url(#ht-soft)" />
    <CourseArrow :from="{ x: 50, y: AXIS_Y }" :to="{ x: 880, y: AXIS_Y }" stroke="url(#ht-axis)" :stroke-width="1.8" opacity="0.82" />
    <g fill="none" stroke="var(--c-neutral-500)" stroke-width="1" opacity="0.34">
      <circle v-for="tick in [128, 210, 322, 392, 514, 574, 692, 730]" :key="`tick-${tick}`" :cx="tick" :cy="AXIS_Y" r="2" />
    </g>
    <g v-for="(node, index) in NODES" :key="node.main">
      <circle
        :cx="node.x"
        :cy="AXIS_Y"
        :r="node.accent ? 18 : 11"
        :fill="node.accent ? 'var(--c-accent)' : 'var(--c-accent-2)'"
        opacity="0.25"
        filter="url(#ht-aura)"
      />
      <circle
        v-if="node.accent"
        :cx="node.x"
        :cy="AXIS_Y"
        r="21"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.3"
        stroke-dasharray="3 4"
        opacity="0.7"
      />
      <circle
        :cx="node.x"
        :cy="AXIS_Y"
        :r="node.accent ? 21 : 13"
        fill="none"
        :stroke="node.accent ? 'var(--c-accent)' : 'var(--c-neutral-500)'"
        stroke-width="1.2"
        opacity="0.48"
      />
      <circle
        :cx="node.x"
        :cy="AXIS_Y"
        :r="node.accent ? 10 : 7"
        :fill="node.accent ? 'url(#ht-glow-gold)' : index === 3 ? 'url(#ht-glow-gold)' : 'url(#ht-glow-blue)'"
        :stroke="node.accent ? 'var(--c-accent-light)' : 'var(--c-neutral-300)'"
        stroke-width="1.1"
      />
      <circle :cx="node.x - 2" :cy="AXIS_Y - 2.5" r="1.7" fill="var(--c-text)" opacity="0.8" />
      <line
        v-if="node.above"
        :x1="node.x"
        :y1="AXIS_Y - 23"
        :x2="node.x"
        :y2="AXIS_Y - 34"
        stroke="var(--c-neutral-500)"
        stroke-width="1.2"
        stroke-dasharray="2 3"
        opacity="0.8"
      />
      <line
        v-else
        :x1="node.x"
        :y1="AXIS_Y + 23"
        :x2="node.x"
        :y2="AXIS_Y + 34"
        stroke="var(--c-neutral-500)"
        stroke-width="1.2"
        stroke-dasharray="2 3"
        opacity="0.8"
      />
      <template v-if="node.above">
        <text :x="node.x" :y="107" text-anchor="middle" font-size="14" fill="var(--c-text-dim)" font-family="KaTeX_Main">{{ node.sub }}</text>
        <text
          :x="node.x"
          :y="135"
          text-anchor="middle"
          font-size="18"
          font-family="KaTeX_Main"
          :fill="node.accent ? 'var(--c-accent)' : 'var(--c-text)'"
          :font-weight="node.accent ? 700 : 400"
          class="ht-label"
        >
          {{ node.main }}
        </text>
      </template>
      <template v-else>
        <text :x="node.x" :y="174" text-anchor="middle" font-size="18" fill="var(--c-text)" font-family="KaTeX_Main" class="ht-label">{{ node.main }}</text>
        <text :x="node.x" :y="198" text-anchor="middle" font-size="14" fill="var(--c-text-dim)" font-family="KaTeX_Main">{{ node.sub }}</text>
      </template>
    </g>
  </svg>
</template>

<style scoped>
.ht-label {
  paint-order: stroke;
  stroke: var(--c-bg);
  stroke-linejoin: round;
  stroke-width: 3px;
}
</style>
