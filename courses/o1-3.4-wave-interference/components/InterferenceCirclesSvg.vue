<!-- 练习页图 3.4-6：两组同心圆，实线为波峰、虚线为波谷；M 处峰峰相遇，N 处峰谷相遇 -->
<template>
  <svg viewBox="95 8 470 300" width="440" height="281" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="o134-int-node" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.35" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient id="o134-int-blue" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#eff6ff" />
        <stop offset="0.35" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
    </defs>
    <g fill="none" stroke-width="6" opacity="0.13">
      <circle
        v-for="ring in rings"
        :key="`glow-${ring.key}`"
        :cx="ring.cx"
        :cy="ring.cy"
        :r="ring.r"
        :stroke="ring.stroke"
        :stroke-dasharray="ring.dash"
        :opacity="ring.opacity * 0.5"
      />
    </g>
    <g fill="none" stroke-width="1.5">
      <circle
        v-for="ring in rings"
        :key="ring.key"
        :cx="ring.cx"
        :cy="ring.cy"
        :r="ring.r"
        :stroke="ring.stroke"
        :stroke-dasharray="ring.dash"
        :opacity="ring.opacity"
      />
    </g>
    <circle cx="330" cy="119" r="13" fill="#f59e0b" opacity="0.15" />
    <circle cx="330" cy="119" r="6.5" fill="url(#o134-int-node)" stroke="#fef3c7" stroke-width="1.1" />
    <text x="330" y="101" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">M</text>
    <circle cx="298" cy="84" r="6.5" fill="url(#o134-int-blue)" stroke="#dbeafe" stroke-width="1.1" />
    <text x="276" y="75" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-velocity)">N</text>
    <circle cx="250" cy="160" r="12" fill="#f59e0b" opacity="0.13" />
    <circle cx="250" cy="160" r="6.5" fill="url(#o134-int-node)" stroke="#fef3c7" stroke-width="1.1" />
    <circle cx="410" cy="160" r="12" fill="#60a5fa" opacity="0.13" />
    <circle cx="410" cy="160" r="6.5" fill="url(#o134-int-blue)" stroke="#dbeafe" stroke-width="1.1" />
    <text x="232" y="186" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">
      S<tspan dy="4" font-size="10">1</tspan>
    </text>
    <text x="428" y="186" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-physics)">
      S<tspan dy="4" font-size="10">2</tspan>
    </text>
    <g v-if="showLow">
      <circle cx="330" cy="51.3" r="5.5" fill="var(--c-physics)" />
      <text x="344" y="46" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-physics)">Q</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const { showLow = false } = defineProps<{ showLow?: boolean }>();

interface Ring {
  key: string;
  cx: number;
  cy: number;
  r: number;
  stroke: string;
  dash: string;
  opacity: number;
}

const makeRings = (cx: number, cy: number, color: string, tag: string): Ring[] =>
  [45, 90, 135].map((r, i) => ({
    key: `${tag}${r}`,
    cx,
    cy,
    r,
    stroke: color,
    dash: i === 1 ? "" : "6 7",
    opacity: i === 1 ? 0.7 : 0.44,
  }));

const rings: Ring[] = [...makeRings(250, 160, "var(--c-accent)", "a"), ...makeRings(410, 160, "var(--c-physics)", "b")];
</script>
