<template>
  <!-- 第二课时封面装饰（静摩擦）：物块仍静止，推力 F 向右、静摩擦力 F_静 向左，二者等大反向 -->
  <svg viewBox="0 0 240 160" width="320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="covs-ground" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0.12" />
        <stop offset="50%" stop-color="currentColor" stop-opacity="0.6" />
        <stop offset="100%" stop-color="currentColor" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id="covs-block" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-velocity-light) 34%, transparent)" />
        <stop offset="48%" stop-color="color-mix(in srgb, var(--c-velocity) 20%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-velocity) 8%, transparent)" />
      </linearGradient>
    </defs>

    <!-- 地面 -->
    <line x1="10" y1="132" x2="230" y2="132" stroke="url(#covs-ground)" stroke-width="2.4" stroke-linecap="round" />
    <g stroke="currentColor" stroke-width="1" opacity="0.28" stroke-linecap="round">
      <line x1="32" y1="133" x2="21" y2="146" />
      <line x1="72" y1="133" x2="61" y2="146" />
      <line x1="112" y1="133" x2="101" y2="146" />
      <line x1="152" y1="133" x2="141" y2="146" />
      <line x1="192" y1="133" x2="181" y2="146" />
    </g>

    <!-- 接触阴影 -->
    <ellipse cx="120" cy="133.5" rx="46" ry="3.2" fill="color-mix(in srgb, var(--c-bg-soft) 70%, transparent)" />

    <!-- 物块（静止：无速度线）：钢蓝渐变 + 顶缘高光 + 纹理 -->
    <rect x="76" y="74" width="88" height="58" rx="7" fill="url(#covs-block)" stroke="var(--c-velocity)" stroke-width="2.4" />
    <line
      x1="84"
      y1="79.5"
      x2="150"
      y2="79.5"
      stroke="color-mix(in srgb, var(--c-velocity-light) 66%, transparent)"
      stroke-width="1.6"
      stroke-linecap="round"
    />
    <g stroke="color-mix(in srgb, var(--c-velocity) 42%, transparent)" stroke-width="1.4" stroke-linecap="round" fill="none">
      <path d="M 88 98 q 10 -4 20 0 t 20 0" />
      <path d="M 104 116 q 8 -3 16 0 t 16 0" />
      <path d="M 140 98 q 5 -2 10 0" />
    </g>

    <!-- 静摩擦力（向左，沿接触面）与推力（向右） -->
    <CourseArrow :from="{ x: 120, y: 132 }" :to="{ x: 32, y: 132 }" stroke="var(--c-velocity)" stroke-width="3.2" />
    <CourseArrow :from="{ x: 168, y: 96 }" :to="{ x: 226, y: 96 }" stroke="var(--c-accent)" stroke-width="3.2" />
    <text x="30" y="123" font-size="16" fill="var(--c-velocity)">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan dy="4" font-size="10">静</tspan>
    </text>
    <text x="196" y="88" font-size="16" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">F</text>
  </svg>
</template>
