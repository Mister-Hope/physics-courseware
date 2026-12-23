<script setup lang="ts">
// `showForces`：题目图第一眼只画绳与悬挂装置，各截面的拉力与标注点击后才出
// （页面写 `:show-forces="$clicks >= 1"`）。
const { showForces = false } = defineProps<{ showForces?: boolean }>();
</script>

<template>
  <!-- 第 30 页「例题：粗绳悬挂在天花板上」：绳分成三段（颜色由浅到深表示越靠上承担的下面绳重越多），
       带螺旋麻绳编织纹理与截面刻线；拉力箭头越长表示张力越大。 -->
  <svg class="fig" viewBox="0 0 440 332" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tr-beam" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-neutral-200) 55%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-neutral-600) 72%, transparent)" />
      </linearGradient>
      <linearGradient id="tr-rope-top" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-text-dim)" />
        <stop offset="45%" stop-color="var(--c-neutral-200)" />
        <stop offset="100%" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="tr-rope-mid" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="45%" stop-color="var(--c-neutral-50)" />
        <stop offset="100%" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="tr-rope-low" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="45%" stop-color="var(--c-neutral-50)" />
        <stop offset="100%" stop-color="var(--c-neutral-300)" />
      </linearGradient>
    </defs>

    <!-- 天花板与斜剖线、横梁 -->
    <SurfaceHatch :from="{ x: 70, y: 86 }" :to="{ x: 340, y: 86 }" side="above" :thickness="12" :gap="24" color="#cbd5e1" :line-width="4" />
    <rect x="70" y="86" width="270" height="9" rx="3" fill="url(#tr-beam)" stroke="var(--c-neutral-300)" stroke-width="2" />
    <text x="352" y="80" text-anchor="start" font-size="17" fill="var(--c-text-dim)">天花板</text>

    <!-- 三段粗绳：下段最浅、上段最深；每段叠加斜向编织纹与侧壁高光 -->
    <g stroke-linecap="round">
      <!-- 上段（承担整根绳重） -->
      <line x1="200" y1="95" x2="200" y2="159" stroke="url(#tr-rope-top)" stroke-width="13" />
      <line x1="200" y1="98" x2="200" y2="156" stroke="color-mix(in srgb, var(--c-neutral-700) 52%, transparent)" stroke-width="2" stroke-dasharray="2.5 6" />
      <line x1="196.5" y1="99" x2="196.5" y2="155" stroke="color-mix(in srgb, var(--c-neutral-50) 48%, transparent)" stroke-width="1.6" />
      <!-- 中段 -->
      <line x1="200" y1="159" x2="200" y2="233" stroke="url(#tr-rope-mid)" stroke-width="13" />
      <line x1="200" y1="162" x2="200" y2="230" stroke="color-mix(in srgb, var(--c-neutral-700) 45%, transparent)" stroke-width="2" stroke-dasharray="2.5 6" />
      <line x1="196.5" y1="163" x2="196.5" y2="229" stroke="color-mix(in srgb, var(--c-neutral-50) 62%, transparent)" stroke-width="1.6" />
      <!-- 下段（自由端，零张力） -->
      <line x1="200" y1="233" x2="200" y2="306" stroke="url(#tr-rope-low)" stroke-width="13" />
      <line x1="200" y1="236" x2="200" y2="303" stroke="color-mix(in srgb, var(--c-neutral-700) 36%, transparent)" stroke-width="2" stroke-dasharray="2.5 6" />
      <line x1="196.5" y1="237" x2="196.5" y2="302" stroke="color-mix(in srgb, var(--c-neutral-50) 76%, transparent)" stroke-width="1.6" />
    </g>

    <!-- 截面刻线（两处悬点截面）与自由端绳头收口 -->
    <line x1="186" y1="159" x2="214" y2="159" stroke="var(--c-neutral-500)" stroke-width="2.2" stroke-linecap="round" />
    <line x1="186" y1="233" x2="214" y2="233" stroke="var(--c-neutral-500)" stroke-width="2.2" stroke-linecap="round" />
    <ellipse cx="200" cy="306" rx="7.5" ry="3.4" fill="var(--c-neutral-300)" stroke="var(--c-neutral-500)" stroke-width="1.6" />

    <text x="200" y="328" text-anchor="middle" font-size="17" fill="var(--c-text-dim)">自由端</text>

    <g v-if="showForces">
      <!-- 三个截面上的向上拉力（自下而上逐渐变长） -->
      <CourseArrow :from="{ x: 250, y: 255 }" :to="{ x: 250, y: 233 }" stroke="var(--c-accent)" stroke-width="3.6" />
      <CourseArrow :from="{ x: 250, y: 203 }" :to="{ x: 250, y: 159 }" stroke="var(--c-accent)" stroke-width="3.6" />
      <CourseArrow :from="{ x: 250, y: 152 }" :to="{ x: 250, y: 86 }" stroke="var(--c-accent)" stroke-width="3.6" />
      <line x1="207" y1="233" x2="243" y2="233" stroke="var(--c-accent)" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.75" />
      <line x1="207" y1="159" x2="243" y2="159" stroke="var(--c-accent)" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.75" />

      <text x="264" y="250" text-anchor="start" font-size="18" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">T</tspan>
        <tspan font-family="KaTeX_Main" font-size="12" dy="4">1</tspan>
      </text>
      <text x="264" y="186" text-anchor="start" font-size="18" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">T</tspan>
        <tspan font-family="KaTeX_Main" font-size="12" dy="4">2</tspan>
      </text>
      <text x="264" y="124" text-anchor="start" font-size="18" fill="var(--c-accent)">
        <tspan font-family="KaTeX_Math" font-style="italic">T</tspan>
        <tspan font-family="KaTeX_Main" font-size="12" dy="4">3</tspan>
      </text>

      <text x="214" y="300" text-anchor="start" font-size="17" fill="var(--c-text-dim)">
        <tspan font-family="KaTeX_Math" font-style="italic">T</tspan>
        = 0
      </text>
    </g>
  </svg>
</template>
