<template>
  <!-- 第 8 页：速度变化量 Δv 的作图——v₁、v₂ 从同一起点出发，Δv 由 v₁ 的箭头端指向 v₂ 的箭头端 -->
  <svg
    viewBox="0 0 320 160"
    width="100%"
    style="
      display: block;

      width: 100%;
      max-width: 410px;
      height: auto;
      margin: 0 auto;
    "
    xmlns="http://www.w3.org/2000/svg"
  >
    <!-- 同一行：v₂（浅蓝，长）先画，v₁（暖金，短）叠在上层：露出的那一段蓝箭头正是 v₂ 比 v₁ 多出来的部分 -->
    <line x1="44" y1="40" x2="272" y2="40" stroke="var(--c-velocity)" stroke-width="18" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 44, y: 40 }" :to="{ x: 286, y: 40 }" :head-size="15" stroke="var(--c-velocity)" stroke-width="5" />
    <line x1="44" y1="40" x2="136" y2="40" stroke="var(--c-accent)" stroke-width="18" stroke-linecap="round" opacity="0.14" />
    <CourseArrow :from="{ x: 44, y: 40 }" :to="{ x: 150, y: 40 }" :head-size="15" stroke="var(--c-accent)" stroke-width="5" />
    <!-- 公共起点 -->
    <circle cx="44" cy="40" r="7" fill="var(--c-text)" opacity="0.14" />
    <circle cx="44" cy="40" r="3.2" fill="var(--c-text)" />
    <!-- 由 v₁、v₂ 的箭头端向下作虚线垂线，定出 Δv 的一段 -->
    <line x1="150" y1="40" x2="150" y2="96" stroke="color-mix(in srgb, var(--c-accent) 60%, transparent)" stroke-width="1.5" stroke-dasharray="5 4" />
    <line x1="286" y1="40" x2="286" y2="96" stroke="color-mix(in srgb, var(--c-velocity) 60%, transparent)" stroke-width="1.5" stroke-dasharray="5 4" />
    <!-- Δv：从 v₁ 箭头端到 v₂ 箭头端 -->
    <line x1="150" y1="96" x2="272" y2="96" stroke="var(--c-physics)" stroke-width="18" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 150, y: 96 }" :to="{ x: 286, y: 96 }" :head-size="15" stroke="var(--c-physics)" stroke-width="5" />
    <circle cx="150" cy="96" r="3" fill="var(--c-physics)" />
    <!-- 标注 -->
    <text
      x="97"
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
      x="232"
      y="26"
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
      x="218"
      y="128"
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
