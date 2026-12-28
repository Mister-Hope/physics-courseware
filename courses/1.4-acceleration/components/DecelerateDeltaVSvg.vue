<template>
  <!-- 第 9 页右图（减速）：v₁ 长、v₂ 短且同向，Δv 与 v 反向 -->
  <svg
    viewBox="0 0 320 160"
    width="100%"
    style="
      display: block;

      width: 100%;
      max-width: 400px;
      height: auto;
      margin: 0 auto;
    "
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- v₁（暖金，长） -->
    <line x1="32" y1="40" x2="224" y2="40" stroke="var(--c-accent)" stroke-width="18" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 32, y: 40 }" :to="{ x: 238, y: 40 }" :head-size="14" stroke="var(--c-accent)" stroke-width="5" />
    <!-- v₂（浅蓝，短，与 v₁ 同向） -->
    <line x1="32" y1="80" x2="118" y2="80" stroke="var(--c-velocity)" stroke-width="18" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 32, y: 80 }" :to="{ x: 132, y: 80 }" :head-size="14" stroke="var(--c-velocity)" stroke-width="5" />
    <!-- 两端对齐的虚线垂线：末速度的箭头端到初速度的箭头端 -->
    <line x1="238" y1="40" x2="238" y2="122" stroke="color-mix(in srgb, var(--c-accent) 60%, transparent)" stroke-width="1.5" stroke-dasharray="5 4" />
    <line x1="132" y1="80" x2="132" y2="122" stroke="color-mix(in srgb, var(--c-velocity) 60%, transparent)" stroke-width="1.5" stroke-dasharray="5 4" />
    <!-- Δv（青绿）：由 v₂ 的箭头端指向 v₁ 的箭头端——长度 v₁ − v₂，方向与 v 相反（向左） -->
    <line x1="238" y1="122" x2="146" y2="122" stroke="var(--c-physics)" stroke-width="18" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 238, y: 122 }" :to="{ x: 132, y: 122 }" :head-size="14" stroke="var(--c-physics)" stroke-width="5" />
    <circle cx="238" cy="122" r="3" fill="var(--c-physics)" />
    <!-- 标注 -->
    <text
      x="135"
      y="26"
      text-anchor="middle"
      font-size="19"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      v₁
    </text>
    <text
      x="82"
      y="66"
      text-anchor="middle"
      font-size="19"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-velocity)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      v₂
    </text>
    <text
      x="185"
      y="150"
      text-anchor="middle"
      font-size="19"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-physics)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      Δv
    </text>
  </svg>
</template>
