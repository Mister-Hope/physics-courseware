<template>
  <!-- 第 24 页：悬绳 OC 上的 A 点被水平力牵引：OA 段拉力 T、水平拉力 F 与竖直向下的重力 G -->
  <svg viewBox="0 0 340 270" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rb-beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-text-dim)" />
        <stop offset="1" stop-color="var(--c-neutral-300)" />
      </linearGradient>
      <linearGradient id="rb-block" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="var(--c-velocity)" stop-opacity="0.28" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.14" />
      </linearGradient>
    </defs>
    <line x1="60" y1="30" x2="300" y2="30" stroke="url(#rb-beam)" stroke-width="4" stroke-linecap="round" />
    <line x1="90" y1="30" x2="76" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="140" y1="30" x2="126" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="190" y1="30" x2="176" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="240" y1="30" x2="226" y2="16" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="170" y1="40" x2="248" y2="144" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <line x1="248" y1="144" x2="248" y2="200" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <line x1="248" y1="144" x2="330" y2="144" stroke="var(--c-neutral-300)" stroke-width="2.2" />
    <line x1="170" y1="40" x2="248" y2="144" stroke="var(--c-text)" stroke-width="1" stroke-dasharray="2 5" opacity="0.45" />
    <line x1="248" y1="144" x2="248" y2="200" stroke="var(--c-text)" stroke-width="1" stroke-dasharray="2 5" opacity="0.45" />
    <line x1="248" y1="144" x2="330" y2="144" stroke="var(--c-text)" stroke-width="1" stroke-dasharray="2 5" opacity="0.45" />
    <rect
      x="223"
      y="200"
      width="50"
      height="32"
      rx="6"
      fill="url(#rb-block)"
      stroke="var(--c-velocity)"
      stroke-width="2"
    />
    <line x1="232" y1="204.5" x2="264" y2="204.5" stroke="var(--c-velocity)" stroke-width="1.6" stroke-linecap="round" opacity="0.55" />
    <ellipse cx="248" cy="200" rx="3.6" ry="2.6" fill="var(--c-surface-solid)" stroke="var(--c-velocity)" stroke-width="1.8" />
    <path d="M 248 189 A 45 45 0 0 0 221 108" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 4" />
    <text x="212" y="104" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="16">θ</text>
    <circle cx="170" cy="40" r="4" fill="var(--c-text)" />
    <circle cx="248" cy="144" r="5" fill="var(--c-text)" />
    <g v-click="1">
      <CourseArrow :from="{ x: 248, y: 144 }" :to="{ x: 209, y: 92 }" :head-size="10" stroke="var(--c-physics)" stroke-width="3" />
      <CourseArrow :from="{ x: 248, y: 144 }" :to="{ x: 298, y: 144 }" :head-size="10" stroke="var(--c-accent)" stroke-width="3" />
      <CourseArrow :from="{ x: 248, y: 144 }" :to="{ x: 248, y: 189 }" :head-size="10" stroke="var(--c-force)" stroke-width="3" />
      <text x="192" y="88" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="15">T</text>
      <text x="292" y="136" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="15">F</text>
      <text x="256" y="186" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="15">G</text>
      <text x="154" y="34" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="15">O</text>
      <text x="230" y="166" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="15">A</text>
    </g>
  </svg>
</template>
