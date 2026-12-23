<script setup lang="ts">
import { useId } from 'vue';

const uid = `ctb-${useId().replaceAll(/[^a-zA-Z0-9_-]/gu, '')}`;

const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <!-- 第 7、8 页例题二：天花板下绳—甲(2m)—绳—乙(2m)—弹簧—丙(m)，最上端绳被剪断。
       弹簧用灰色画，丙的弹力箭头（青）才能压在弹簧上看得清；
       step>=1 显示丙的受力与 a=0，step>=3 显示甲、乙的加速度箭头 -->
  <svg viewBox="0 0 360 400" width="100%" style="max-width: 380px" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="`${uid}-beam`" x1="60" y1="21" x2="60" y2="31" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.45" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient :id="`${uid}-rope-top`" x1="180" y1="26" x2="180" y2="78" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient :id="`${uid}-rope-mid`" x1="180" y1="126" x2="180" y2="148" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-200)" />
      </linearGradient>
      <radialGradient :id="`${uid}-ball-blue`" cx="0.35" cy="0.3" r="0.82">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.8" />
        <stop offset="0.42" stop-color="var(--c-velocity)" stop-opacity="0.58" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.62" />
      </radialGradient>
      <radialGradient :id="`${uid}-ball-teal`" cx="0.35" cy="0.3" r="0.82">
        <stop offset="0" stop-color="var(--c-physics-light)" stop-opacity="0.8" />
        <stop offset="0.42" stop-color="var(--c-physics)" stop-opacity="0.56" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.58" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo-blue`" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.62" stop-color="var(--c-velocity)" stop-opacity="0.22" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo-teal`" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.62" stop-color="var(--c-physics)" stop-opacity="0.22" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`${uid}-spring`" x1="180" y1="196" x2="180" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.55" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent-glow)" />
      </linearGradient>
    </defs>
    <line x1="60" y1="26" x2="300" y2="26" :stroke="`url(#${uid}-beam)`" stroke-width="3.4" />
    <line x1="100" y1="26" x2="86" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="160" y1="26" x2="146" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="220" y1="26" x2="206" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="280" y1="26" x2="266" y2="12" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="180" y1="26" x2="180" y2="78" :stroke="`url(#${uid}-rope-top)`" stroke-width="2.6" />
    <line x1="170" y1="42" x2="190" y2="62" stroke="var(--c-force)" stroke-width="3.4" stroke-linecap="round" />
    <line x1="190" y1="42" x2="170" y2="62" stroke="var(--c-force)" stroke-width="3.4" stroke-linecap="round" />
    <circle cx="180" cy="102" r="29" :fill="`url(#${uid}-halo-blue)`" />
    <circle cx="180" cy="102" r="24" :fill="`url(#${uid}-ball-blue)`" stroke="var(--c-velocity-light)" stroke-width="2.4" />
    <ellipse cx="171" cy="92" rx="8" ry="4.5" fill="#fff" fill-opacity="0.38" transform="rotate(-32 171 92)" />
    <line x1="180" y1="126" x2="180" y2="148" :stroke="`url(#${uid}-rope-mid)`" stroke-width="2.6" />
    <circle cx="180" cy="172" r="29" :fill="`url(#${uid}-halo-blue)`" />
    <circle cx="180" cy="172" r="24" :fill="`url(#${uid}-ball-blue)`" stroke="var(--c-velocity-light)" stroke-width="2.4" />
    <ellipse cx="171" cy="162" rx="8" ry="4.5" fill="#fff" fill-opacity="0.38" transform="rotate(-32 171 162)" />
    <path
      d="M 180 196 L 180 201 L 166 209 L 194 221 L 166 233 L 194 245 L 166 257 L 180 260"
      fill="none"
      :stroke="`url(#${uid}-spring)`"
      stroke-width="3"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle cx="180" cy="282" r="27" :fill="`url(#${uid}-halo-teal)`" />
    <circle cx="180" cy="282" r="22" :fill="`url(#${uid}-ball-teal)`" stroke="var(--c-physics-light)" stroke-width="2.4" />
    <ellipse cx="172" cy="273" rx="7" ry="4" fill="#fff" fill-opacity="0.38" transform="rotate(-32 172 273)" />
    <text x="146" y="109" text-anchor="end" font-size="16" fill="var(--c-neutral-200)">甲</text>
    <text x="146" y="179" text-anchor="end" font-size="16" fill="var(--c-neutral-200)">乙</text>
    <text x="146" y="289" text-anchor="end" font-size="16" fill="var(--c-neutral-200)">丙</text>
    <text x="180" y="108" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">
      <tspan font-family="KaTeX_Main">2</tspan>
      <tspan>m</tspan>
    </text>
    <text x="180" y="178" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">
      <tspan font-family="KaTeX_Main">2</tspan>
      <tspan>m</tspan>
    </text>
    <text x="206" y="289" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">m</text>
    <text x="160" y="232" text-anchor="end" font-size="13" fill="var(--c-text-dim)">弹簧</text>
    <g v-if="step >= 1">
      <CourseArrow :from="{ x: 180, y: 282 }" :to="{ x: 180, y: 218 }" stroke="var(--c-physics)" :stroke-width="4.2" />
      <text x="196" y="240" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-physics)">
        <tspan>F</tspan>
        <tspan dy="3" font-size="11">弹</tspan>
      </text>
      <CourseArrow :from="{ x: 180, y: 282 }" :to="{ x: 180, y: 362 }" stroke="var(--c-force)" :stroke-width="4.2" />
      <text x="172" y="356" text-anchor="end" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-force)">mg</text>
      <text x="206" y="320" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-velocity)">
        <tspan>a</tspan>
        <tspan font-family="KaTeX_Main" font-size="16" dx="4">= 0</tspan>
      </text>
    </g>
    <g v-if="step >= 3">
      <CourseArrow :from="{ x: 248, y: 104 }" :to="{ x: 248, y: 160 }" stroke="var(--c-velocity)" :stroke-width="3.2" label="a" :label-dx="20" :label-dy="4" />
      <CourseArrow :from="{ x: 248, y: 176 }" :to="{ x: 248, y: 232 }" stroke="var(--c-velocity)" :stroke-width="3.2" label="a" :label-dx="20" :label-dy="4" />
    </g>
  </svg>
</template>
