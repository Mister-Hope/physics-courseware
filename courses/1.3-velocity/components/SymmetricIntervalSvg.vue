<template>
  <!-- 第 24 页：以 N 点为中心、左右各取 Δt 的对称取段（方案 ③）——两半等长，各标一个 Δt -->
  <svg viewBox="0 0 620 102" width="100%" style="display: block; width: 100%; max-width: 700px; margin: 0 auto" xmlns="http://www.w3.org/2000/svg">
    <!-- 与第 22 页同款纸带与三节点 -->
    <rect
      x="30"
      y="21"
      width="560"
      height="32"
      rx="6"
      fill="color-mix(in srgb, var(--c-text-dim) 10%, transparent)"
      stroke="color-mix(in srgb, var(--c-text-dim) 30%, transparent)"
      stroke-width="1.5"
    />
    <line x1="38" y1="24.5" x2="582" y2="24.5" stroke="var(--c-text)" stroke-width="1" opacity="0.06" />
    <circle cx="190" cy="37" r="5" fill="var(--c-accent)" opacity="0.6" />
    <circle cx="310" cy="37" r="10.5" fill="var(--c-accent)" opacity="0.2" />
    <circle cx="310" cy="37" r="6.5" fill="var(--c-accent)" />
    <circle cx="308" cy="35" r="1.8" fill="#fff" opacity="0.4" />
    <circle cx="430" cy="37" r="5" fill="var(--c-accent)" opacity="0.6" />
    <!-- 点标注：斜体数学字 + 下标 -->
    <text x="190" y="13" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">
      N<tspan dy="4" font-size="10.5">−1</tspan>
    </text>
    <text x="310" y="13" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">N</text>
    <text x="430" y="13" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">
      N<tspan dy="4" font-size="10.5">+1</tspan>
    </text>
    <!-- 左右两半各自的高亮带：等长、对称 -->
    <line x1="190" y1="70" x2="310" y2="70" stroke="var(--c-accent)" stroke-width="10" stroke-linecap="round" opacity="0.15" />
    <line x1="310" y1="70" x2="430" y2="70" stroke="var(--c-accent)" stroke-width="10" stroke-linecap="round" opacity="0.15" />
    <!-- 量距线：N−1 — N — N+1，中点 N 处刻度加高 -->
    <g stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round">
      <line x1="190" y1="70" x2="430" y2="70" />
      <line x1="190" y1="64" x2="190" y2="76" />
      <line x1="430" y1="64" x2="430" y2="76" />
      <line x1="310" y1="63" x2="310" y2="77" stroke-width="2.8" />
    </g>
    <!-- 两半各标 Δt（KaTeX_Math 斜体） -->
    <text
      x="250"
      y="76"
      text-anchor="middle"
      font-size="16"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      Δt
    </text>
    <text
      x="370"
      y="76"
      text-anchor="middle"
      font-size="16"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      Δt
    </text>
    <text x="310" y="97" text-anchor="middle" font-size="12" fill="var(--c-accent)" opacity="0.92">
      左右各取 <tspan font-family="KaTeX_Math" font-style="italic" font-size="14">Δt</tspan> · 关于
      <tspan font-family="KaTeX_Math" font-style="italic" font-size="14">N</tspan> 点对称
    </text>
  </svg>
</template>
