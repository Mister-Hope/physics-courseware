<template>
  <!-- 第 13 页：多边形法则（a、b、c 依次首尾相接成一条外凸折线，合矢量从第一个起点直连最后一个终点） -->
  <svg viewBox="0 0 180 128" width="100%" style="max-width: 12rem" xmlns="http://www.w3.org/2000/svg">
    <!-- 合矢量柔光衬底 -->
    <line x1="22" y1="104" x2="144" y2="30" stroke="var(--c-physics)" stroke-width="13" stroke-linecap="round" opacity="0.13" />
    <!-- 分矢量 1：a（暖金，陡向上） -->
    <CourseArrow :from="{ x: 22, y: 104 }" :to="{ x: 44, y: 58 }" :head-size="8.5" stroke="var(--c-accent)" stroke-width="3" />
    <!-- 分矢量 2：b（浅蓝，平缓向上） -->
    <CourseArrow :from="{ x: 44, y: 58 }" :to="{ x: 86, y: 44 }" :head-size="8.5" stroke="var(--c-velocity)" stroke-width="3" />
    <!-- 分矢量 3：c（珊瑚红，平缓向上） -->
    <CourseArrow :from="{ x: 86, y: 44 }" :to="{ x: 144, y: 30 }" :head-size="8.5" stroke="var(--c-danger)" stroke-width="3" />
    <!-- 合矢量：沿折线外侧从起点直指终点，不穿过任何分矢量 -->
    <CourseArrow :from="{ x: 22, y: 104 }" :to="{ x: 144, y: 30 }" :head-size="11" stroke="var(--c-physics)" stroke-width="3.6" />
    <!-- 节点：中间两点为衔接点（空心环），首尾两点属于合矢量 -->
    <circle cx="22" cy="104" r="3.2" fill="var(--c-physics)" />
    <circle cx="44" cy="58" r="2.9" fill="var(--c-bg-soft)" stroke="var(--c-accent)" stroke-width="1.8" />
    <circle cx="86" cy="44" r="2.9" fill="var(--c-bg-soft)" stroke="var(--c-velocity)" stroke-width="1.8" />
    <circle cx="144" cy="30" r="6.4" fill="var(--c-physics)" opacity="0.2" />
    <circle cx="144" cy="30" r="3.2" fill="var(--c-physics)" />
    <!-- 标注 -->
    <text
      x="22"
      y="83"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="end"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      a
    </text>
    <text
      x="63"
      y="40"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="middle"
      fill="var(--c-velocity)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      b
    </text>
    <text
      x="114"
      y="27"
      font-size="15"
      font-family="KaTeX_Math"
      font-style="italic"
      text-anchor="middle"
      fill="var(--c-danger)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      c
    </text>
    <text
      x="104"
      y="102"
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
      a + b + c
    </text>
  </svg>
</template>
