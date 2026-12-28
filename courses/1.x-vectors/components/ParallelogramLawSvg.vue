<template>
  <!-- 第 13 页：平行四边形法则（同起点补出平行四边形，对角线为和） -->
  <!-- 配色全页统一：a=暖金、b=浅蓝、和矢量=青绿；文字用斜体数学字并加描边光晕 -->
  <svg viewBox="0 0 180 128" width="100%" style="max-width: 12rem" xmlns="http://www.w3.org/2000/svg">
    <!-- 补出的平行四边形：半透明暖金填充 + 细虚线两边 -->
    <polygon points="24,102 104,102 142,34 62,34" fill="color-mix(in srgb, var(--c-accent) 7%, transparent)" stroke="none" />
    <line x1="104" y1="102" x2="142" y2="34" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 3.5" opacity="0.8" />
    <line x1="62" y1="34" x2="142" y2="34" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="4 3.5" opacity="0.8" />
    <!-- 和矢量：先铺一层柔光，再叠箭头 -->
    <line x1="24" y1="102" x2="142" y2="34" stroke="var(--c-physics)" stroke-width="13" stroke-linecap="round" opacity="0.13" />
    <CourseArrow :from="{ x: 24, y: 102 }" :to="{ x: 104, y: 102 }" :head-size="9" stroke="var(--c-accent)" stroke-width="3" />
    <CourseArrow :from="{ x: 24, y: 102 }" :to="{ x: 62, y: 34 }" :head-size="9" stroke="var(--c-velocity)" stroke-width="3" />
    <CourseArrow :from="{ x: 24, y: 102 }" :to="{ x: 142, y: 34 }" :head-size="11" stroke="var(--c-physics)" stroke-width="3.6" />
    <!-- 公共起点与顶点 -->
    <circle cx="24" cy="102" r="5.2" fill="var(--c-accent)" opacity="0.22" />
    <circle cx="24" cy="102" r="3" fill="var(--c-bg-soft)" stroke="var(--c-accent)" stroke-width="1.6" />
    <circle cx="104" cy="102" r="2.6" fill="var(--c-accent)" />
    <circle cx="62" cy="34" r="2.6" fill="var(--c-velocity)" />
    <circle cx="142" cy="34" r="6.4" fill="var(--c-physics)" opacity="0.2" />
    <circle cx="142" cy="34" r="3.2" fill="var(--c-physics)" />
    <!-- 标注 -->
    <text
      x="64"
      y="120"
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
      x="30"
      y="68"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="end"
      fill="var(--c-velocity)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      b
    </text>
    <text
      x="106"
      y="88"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="end"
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
