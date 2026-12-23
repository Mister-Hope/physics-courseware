<template>
  <!-- 第 6 页：把左图四条矢量原样平移到共同起点 O（长度、方向不变，只换起点） -->
  <svg viewBox="0 0 260 140" width="100%" style="max-width: 19rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="vec-origin-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--c-neutral-700)" stroke-width="0.8" opacity="0.55" />
      </pattern>
    </defs>
    <text x="130" y="13" text-anchor="middle" font-size="13" font-weight="600" fill="var(--c-accent)" letter-spacing="0.6">起点都平移到原点 O</text>
    <!-- 淡网格 + 坐标轴（原点上方留出标题区） -->
    <rect x="24" y="26" width="216" height="108" fill="url(#vec-origin-grid)" opacity="0.6" />
    <line x1="44" y1="92" x2="72" y2="92" stroke="var(--c-neutral-600)" stroke-width="1.4" opacity="0.5" />
    <line x1="72" y1="130" x2="72" y2="92" stroke="var(--c-neutral-600)" stroke-width="1.4" opacity="0.5" />
    <line x1="72" y1="92" x2="240" y2="92" stroke="var(--c-neutral-500)" stroke-width="1.5" />
    <line x1="72" y1="92" x2="72" y2="28" stroke="var(--c-neutral-500)" stroke-width="1.5" />
    <path d="M 240 88 L 247 92 L 240 96 Z" fill="var(--c-neutral-500)" />
    <path d="M 68 28 L 72 21 L 76 28 Z" fill="var(--c-neutral-500)" />
    <!-- 轴刻度（定性，不标数值） -->
    <g stroke="var(--c-neutral-600)" stroke-width="1.2">
      <line x1="92" y1="88" x2="92" y2="96" />
      <line x1="112" y1="88" x2="112" y2="96" />
      <line x1="132" y1="88" x2="132" y2="96" />
      <line x1="152" y1="88" x2="152" y2="96" />
      <line x1="172" y1="88" x2="172" y2="96" />
      <line x1="192" y1="88" x2="192" y2="96" />
      <line x1="212" y1="88" x2="212" y2="96" />
      <line x1="232" y1="88" x2="232" y2="96" />
      <line x1="68" y1="72" x2="76" y2="72" />
      <line x1="68" y1="52" x2="76" y2="52" />
      <line x1="68" y1="32" x2="76" y2="32" />
    </g>
    <text x="243" y="108" font-size="14" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">x</text>
    <text x="60" y="28" font-size="14" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text-dim)">y</text>
    <!-- 四条矢量从同一点 O 出发：与左图一一同色、同长短方向 -->
    <g>
      <CourseArrow :from="{ x: 72, y: 92 }" :to="{ x: 126, y: 86 }" :head-size="9.5" stroke="var(--c-accent)" stroke-width="2.8" />
      <CourseArrow :from="{ x: 72, y: 92 }" :to="{ x: 156, y: 114 }" :head-size="9.5" stroke="var(--c-velocity)" stroke-width="2.8" />
      <CourseArrow :from="{ x: 72, y: 92 }" :to="{ x: 106, y: 34 }" :head-size="9.5" stroke="var(--c-physics)" stroke-width="2.8" />
      <CourseArrow :from="{ x: 72, y: 92 }" :to="{ x: 210, y: 40 }" :head-size="9.5" stroke="var(--c-danger)" stroke-width="2.8" />
    </g>
    <!-- 共同起点 O -->
    <circle cx="72" cy="92" r="8" fill="var(--c-accent)" opacity="0.22" />
    <circle cx="72" cy="92" r="4" fill="var(--c-bg-soft)" stroke="var(--c-accent)" stroke-width="2" />
    <text x="55" y="107" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">O</text>
  </svg>
</template>
