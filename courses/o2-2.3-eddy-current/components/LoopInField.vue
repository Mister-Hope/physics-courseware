<!--
  单匝线圈落入磁场（第 15 页）
  磁场垂直纸面向里且只存在于下半部分；线圈下边已进入磁场、上边还在外面。
  第一眼只有干净装置；show-forces 打开后才逐层给出电流方向、安培力与速度。
    下落 → 穿过线圈的向里磁通增加 → 感应电流逆时针（产生向外的磁场）
    → 下边电流向右，F = IL×B 向上 → 安培力阻碍下落
-->
<script setup lang="ts">
const { showForces = false } = defineProps<{
  /** 是否显示电流方向、安培力与速度等分析标注 */
  showForces?: boolean;
}>();
</script>

<template>
  <svg
    class="fig-svg"
    viewBox="0 0 620 400"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="单匝线圈落入磁场"
  >
    <defs>
      <linearGradient id="lif-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient id="lif-warm" cx="50%" cy="62%" r="55%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.12" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="lif-field" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.12" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.025" />
      </linearGradient>
      <linearGradient id="lif-coil" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="38%" stop-color="#cbd5e1" />
        <stop offset="66%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#e2e8f0" />
      </linearGradient>
      <filter id="lif-metal" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="#bae6fd" flood-opacity="0.55" />
      </filter>
      <filter id="lif-blue" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#60a5fa" flood-opacity="0.75" />
      </filter>
      <filter id="lif-teal" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="#2dd4bf" flood-opacity="0.75" />
      </filter>
      <filter id="lif-gold" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="2.2"
          flood-color="var(--c-accent)"
          flood-opacity="0.75"
        />
      </filter>
    </defs>
    <rect
      x="1"
      y="1"
      width="618"
      height="398"
      rx="20"
      fill="url(#lif-bg)"
      stroke="var(--c-border)"
      stroke-width="1.2"
    />
    <rect x="1" y="1" width="618" height="398" rx="20" fill="url(#lif-warm)" />
    <rect
      x="40"
      y="152"
      width="540"
      height="238"
      fill="url(#lif-field)"
      stroke="rgb(226 168 70 / 55%)"
      stroke-width="1.6"
      stroke-dasharray="8 6"
    />
    <FieldDots :x="56" :y="168" :cols="12" :rows="6" :spacing="46" dir="in" />
    <rect
      x="204"
      y="82"
      width="212"
      height="132"
      rx="8"
      fill="#bae6fd"
      opacity="0.08"
      filter="url(#lif-metal)"
    />
    <rect
      x="210"
      y="88"
      width="200"
      height="120"
      rx="5"
      fill="rgb(148 163 184 / 8%)"
      stroke="url(#lif-coil)"
      stroke-width="5"
      filter="url(#lif-metal)"
    />
    <rect
      x="214"
      y="92"
      width="192"
      height="112"
      rx="3"
      fill="none"
      stroke="#ffffff"
      stroke-opacity="0.3"
      stroke-width="1.2"
    />
    <text x="310" y="72" text-anchor="middle" font-size="18" fill="var(--c-text-dim)">线圈</text>
    <g v-if="showForces">
      <g filter="url(#lif-blue)">
        <CourseArrow
          :from="{ x: 386, y: 102 }"
          :to="{ x: 234, y: 102 }"
          stroke="#60a5fa"
          stroke-width="2.6"
        />
        <CourseArrow
          :from="{ x: 224, y: 120 }"
          :to="{ x: 224, y: 188 }"
          stroke="#60a5fa"
          stroke-width="2.6"
        />
        <CourseArrow
          :from="{ x: 234, y: 196 }"
          :to="{ x: 386, y: 196 }"
          stroke="#60a5fa"
          stroke-width="2.6"
        />
        <CourseArrow
          :from="{ x: 396, y: 188 }"
          :to="{ x: 396, y: 120 }"
          stroke="#60a5fa"
          stroke-width="2.6"
        />
      </g>
      <text
        x="310"
        y="126"
        text-anchor="middle"
        font-family="KaTeX_Math, serif"
        font-style="italic"
        font-size="22"
        fill="#60a5fa"
      >
        I
      </text>
      <g filter="url(#lif-teal)">
        <CourseArrow
          :from="{ x: 310, y: 208 }"
          :to="{ x: 310, y: 148 }"
          stroke="#2dd4bf"
          stroke-width="3.4"
        />
      </g>
      <text
        x="322"
        y="166"
        font-family="KaTeX_Math, serif"
        font-style="italic"
        font-size="21"
        fill="#2dd4bf"
      >
        F
      </text>
      <text x="334" y="172" font-family="KaTeX_Main, serif" font-size="13" fill="#2dd4bf">安</text>
      <g filter="url(#lif-gold)">
        <CourseArrow
          :from="{ x: 462, y: 108 }"
          :to="{ x: 462, y: 174 }"
          stroke="#e2a846"
          stroke-width="3"
        />
      </g>
      <text
        x="474"
        y="146"
        font-family="KaTeX_Math, serif"
        font-style="italic"
        font-size="21"
        fill="#e2a846"
      >
        v
      </text>
    </g>
  </svg>
</template>
