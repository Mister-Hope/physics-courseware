<!--
  三维正交示意图（洛伦兹力定义页）
  —— 表示 F_洛 与 v、B 两两垂直：v 水平、F 竖直都在"纸面"内，B 用斜向短箭头表示"垂直纸面穿出"。
  画法约定（旧版踩过的坑）：B **只画一条斜向（透视）箭头**，不再在同一张图里同时放 ⊙ 记号——
  两种约定混用会让学生误以为 B 既在纸面内又垂直纸面。附图注一行点明哪个量穿出纸面。
  意图：为左手定则做铺垫——F 垂直于由 v 与 B 决定的平面。
-->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
</script>

<template>
  <svg
    viewBox="0 0 460 340"
    xmlns="http://www.w3.org/2000/svg"
    class="w-full oa3"
    role="img"
    aria-label="洛伦兹力与速度、磁场两两垂直"
  >
    <defs>
      <radialGradient :id="`oa-${uid}-bg`" cx="36%" cy="72%" r="82%">
        <stop offset="0%" stop-color="var(--c-physics)" stop-opacity="0.14" />
        <stop offset="52%" stop-color="var(--c-accent-2)" stop-opacity="0.05" />
        <stop offset="100%" stop-color="var(--c-bg-soft)" stop-opacity="0.7" />
      </radialGradient>
      <radialGradient :id="`oa-${uid}-node`" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-neutral-50)" stop-opacity="0.9" />
        <stop offset="45%" stop-color="var(--c-physics)" stop-opacity="0.45" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0" />
      </radialGradient>
      <pattern :id="`oa-${uid}-grid`" width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M 26 0 L 0 0 0 26" fill="none" stroke="var(--c-border)" stroke-width="0.8" />
      </pattern>
      <filter
        :id="`oa-${uid}-glow`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="460"
        height="340"
      >
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="3.4"
          flood-color="var(--c-neutral-50)"
          flood-opacity="0.35"
        />
      </filter>
      <filter
        :id="`oa-${uid}-teal`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="460"
        height="340"
      >
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="4"
          flood-color="var(--c-physics)"
          flood-opacity="0.55"
        />
      </filter>
      <filter
        :id="`oa-${uid}-blue`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="460"
        height="340"
      >
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="4"
          flood-color="var(--c-velocity)"
          flood-opacity="0.55"
        />
      </filter>
      <filter
        :id="`oa-${uid}-gold`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="460"
        height="340"
      >
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="4"
          flood-color="var(--c-accent)"
          flood-opacity="0.55"
        />
      </filter>
    </defs>
    <rect
      x="10"
      y="10"
      width="440"
      height="320"
      rx="22"
      fill="var(--c-bg-soft)"
      fill-opacity="0.55"
    />
    <rect
      x="14"
      y="14"
      width="432"
      height="312"
      rx="19"
      :fill="`url(#oa-${uid}-bg)`"
      stroke="var(--c-border)"
      stroke-width="1.2"
    />
    <rect
      x="18"
      y="18"
      width="424"
      height="304"
      rx="16"
      :fill="`url(#oa-${uid}-grid)`"
      opacity="0.45"
    />
    <line
      x1="58"
      y1="268"
      x2="414"
      y2="268"
      stroke="var(--c-velocity)"
      stroke-opacity="0.12"
      stroke-width="16"
      stroke-linecap="round"
    />
    <line
      x1="150"
      y1="274"
      x2="150"
      y2="80"
      stroke="var(--c-physics)"
      stroke-opacity="0.12"
      stroke-width="16"
      stroke-linecap="round"
    />
    <line
      x1="150"
      y1="268"
      x2="52"
      y2="156"
      stroke="var(--c-accent)"
      stroke-opacity="0.12"
      stroke-width="16"
      stroke-linecap="round"
    />
    <g :filter="`url(#oa-${uid}-teal)`">
      <CourseArrow
        :from="{ x: 150, y: 268 }"
        :to="{ x: 150, y: 78 }"
        stroke="var(--c-physics)"
        stroke-width="6"
      />
    </g>
    <g :filter="`url(#oa-${uid}-blue)`">
      <CourseArrow
        :from="{ x: 150, y: 268 }"
        :to="{ x: 412, y: 268 }"
        stroke="var(--c-velocity)"
        stroke-width="6"
      />
    </g>
    <g :filter="`url(#oa-${uid}-gold)`">
      <CourseArrow
        :from="{ x: 150, y: 268 }"
        :to="{ x: 46, y: 150 }"
        stroke="var(--c-accent)"
        stroke-width="6"
      />
    </g>
    <path
      d="M 164 268 L 164 254 L 150 254"
      fill="none"
      stroke="color-mix(in srgb, var(--c-text) 48%, transparent)"
      stroke-width="1.8"
      stroke-linejoin="round"
    />
    <path
      d="M 130 250 A 34 34 0 0 0 118 240"
      fill="none"
      stroke="color-mix(in srgb, var(--c-accent) 68%, transparent)"
      stroke-width="1.8"
      stroke-linecap="round"
    />
    <circle cx="150" cy="268" r="26" :fill="`url(#oa-${uid}-node)`" opacity="0.55" />
    <circle
      class="oa3-pulse"
      cx="150"
      cy="268"
      r="12"
      fill="none"
      stroke="var(--c-neutral-50)"
      stroke-opacity="0.4"
      stroke-width="1.5"
    />
    <circle cx="150" cy="268" r="5.4" fill="var(--c-neutral-50)" />
    <text x="128" y="66" text-anchor="end" font-size="27" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan dy="5" font-size="15">洛</tspan>
    </text>
    <text
      x="426"
      y="278"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="27"
      fill="var(--c-velocity)"
    >
      v
    </text>
    <text
      x="30"
      y="140"
      text-anchor="end"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="27"
      fill="var(--c-accent)"
    >
      B
    </text>
    <text x="230" y="318" text-anchor="middle" font-size="18" fill="var(--c-text-dim)">
      v 与
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan dy="4" font-size="12">洛</tspan>
      <tspan dy="-4">在纸面内，</tspan>
      <tspan font-family="KaTeX_Math" font-style="italic">B</tspan>
      垂直纸面穿出
    </text>
  </svg>
</template>

<style scoped>
.oa3-pulse {
  transform-origin: center;
  transform-box: fill-box;
  animation: oa3-pulse 2s ease-out infinite;
}

@keyframes oa3-pulse {
  0% {
    opacity: 0.75;
    transform: scale(0.7);
  }

  100% {
    opacity: 0;
    transform: scale(1.9);
  }
}
</style>
