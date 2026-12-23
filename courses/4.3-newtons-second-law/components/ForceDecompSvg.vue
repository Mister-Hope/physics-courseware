<script setup lang="ts">
const { showDecomp = false } = defineProps<{ showDecomp?: boolean }>();
</script>

<template>
  <!-- 第 6 页：物块所受合外力 F 的正交分解——合力 F 与两个分力 F1 / F2 一律用金色、都从物块几何中心出发，虚线矩形表示分解关系；
       红色加速度 a 与分加速度 a1 / a2 与对应力箭头严格平行，三者从物块右侧旁的同一点 (156,74) 出发（略小一号、70% 长度），
       整组加速度画在力箭头的旁侧，与金色力箭头留出明确间隔，不再贴线重叠。
       合力 F 属题干常显；两个分力、虚线矩形与全部加速度箭头由 showDecomp 控制（点击后才出）。
       带下角标的标签一律写成「字母紧跟 <tspan>」的同一行，并用 prettier-ignore 挡住 oxfmt 的换行（换行会在字母与角标之间渲染出一个空格）。 -->
  <svg viewBox="0 0 420 320" width="100%" style="max-width: 420px" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="fde-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.62" />
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.28" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.22" />
      </linearGradient>
      <linearGradient id="fde-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.35" />
        <stop offset="1" stop-color="var(--c-neutral-50)" stop-opacity="0" />
      </linearGradient>
    </defs>
    <rect
      x="60"
      y="60"
      width="90"
      height="60"
      rx="6"
      fill="url(#fde-block)"
      stroke="var(--c-accent)"
      stroke-width="2.2"
    />
    <rect x="62" y="62" width="86" height="18" rx="4" fill="url(#fde-sheen)" />
    <line x1="70" y1="66.5" x2="138" y2="66.5" stroke="var(--c-neutral-50)" stroke-width="1.3" stroke-linecap="round" opacity="0.4" />
    <text x="105" y="78" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text)" text-anchor="middle">m</text>
    <CourseArrow :from="{ x: 105, y: 90 }" :to="{ x: 338, y: 245 }" stroke="var(--c-accent)" :stroke-width="3.4" />
    <text
      x="300"
      y="242"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="22"
      fill="var(--c-accent)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      F
    </text>
    <g v-if="showDecomp">
      <path
        d="M 105 90 L 338 90 L 338 245 L 105 245 Z"
        fill="none"
        stroke="color-mix(in srgb, var(--c-text-dim) 50%, transparent)"
        stroke-width="1.6"
        stroke-dasharray="7 5"
      />
      <CourseArrow :from="{ x: 105, y: 90 }" :to="{ x: 338, y: 90 }" stroke="var(--c-accent)" :stroke-width="2.8" />
      <CourseArrow :from="{ x: 105, y: 90 }" :to="{ x: 105, y: 245 }" stroke="var(--c-accent)" :stroke-width="2.8" />
      <!-- 加速度整组画在力的旁侧：共用起点 (156,74)，与 F / F1 / F2 的起点 (105,90) 错开 -->
      <circle cx="156" cy="74" r="6" fill="var(--c-force)" opacity="0.14" />
      <CourseArrow :from="{ x: 156, y: 74 }" :to="{ x: 319.1, y: 74 }" stroke="var(--c-force)" :stroke-width="2.2" opacity="0.92" />
      <CourseArrow :from="{ x: 156, y: 74 }" :to="{ x: 156, y: 182.5 }" stroke="var(--c-force)" :stroke-width="2.2" opacity="0.92" />
      <CourseArrow :from="{ x: 156, y: 74 }" :to="{ x: 319.1, y: 182.5 }" stroke="var(--c-force)" :stroke-width="2.4" opacity="0.92" />
      <circle cx="156" cy="74" r="2.6" fill="var(--c-force)" />
      <!-- prettier-ignore -->
      <text
        x="300"
        y="112"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="22"
        fill="var(--c-accent)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >F<tspan font-size="14" dy="4">1</tspan></text>
      <!-- prettier-ignore -->
      <text
        x="88"
        y="195"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="22"
        fill="var(--c-accent)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >F<tspan font-size="14" dy="4">2</tspan></text>
      <!-- prettier-ignore -->
      <text
        x="237.5"
        y="60"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="20"
        fill="var(--c-force)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >a<tspan font-size="14" dy="4">1</tspan></text>
      <!-- prettier-ignore -->
      <text
        x="144"
        y="168"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="20"
        fill="var(--c-force)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >a<tspan font-size="14" dy="4">2</tspan></text>
      <text
        x="268"
        y="124"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="20"
        fill="var(--c-force)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        a
      </text>
    </g>
  </svg>
</template>
