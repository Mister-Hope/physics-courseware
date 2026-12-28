<template>
  <!-- 第 13 页：三角形法则（a 的终点接 b 的起点，和矢量从 a 的起点指向 b 的终点） -->
  <svg viewBox="0 0 180 128" width="100%" style="max-width: 12rem" xmlns="http://www.w3.org/2000/svg">
    <!-- 和矢量柔光衬底 -->
    <line x1="24" y1="100" x2="140" y2="32" stroke="var(--c-physics)" stroke-width="13" stroke-linecap="round" opacity="0.13" />
    <CourseArrow :from="{ x: 24, y: 100 }" :to="{ x: 96, y: 100 }" :head-size="9" stroke="var(--c-accent)" stroke-width="3.1" />
    <CourseArrow :from="{ x: 96, y: 100 }" :to="{ x: 140, y: 32 }" :head-size="9" stroke="var(--c-velocity)" stroke-width="3.1" />
    <CourseArrow :from="{ x: 24, y: 100 }" :to="{ x: 140, y: 32 }" :head-size="11" stroke="var(--c-physics)" stroke-width="3.6" />
    <!-- 衔接点：a 的终点 = b 的起点（同一实心点），首尾各一节点 -->
    <circle cx="24" cy="100" r="3.2" fill="var(--c-accent)" />
    <circle cx="96" cy="100" r="3.4" fill="var(--c-bg-soft)" stroke="var(--c-velocity)" stroke-width="2" />
    <circle cx="140" cy="32" r="6.4" fill="var(--c-physics)" opacity="0.2" />
    <circle cx="140" cy="32" r="3.2" fill="var(--c-physics)" />
    <!-- 标注 -->
    <text
      x="60"
      y="119"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="middle"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      a
    </text>
    <text
      x="130"
      y="70"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-velocity)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      b
    </text>
    <text
      x="62"
      y="60"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="middle"
      fill="var(--c-physics)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      a + b
    </text>
  </svg>
</template>
