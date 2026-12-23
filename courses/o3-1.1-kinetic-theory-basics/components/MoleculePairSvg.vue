<!-- 第 10 页：分子间引力与斥力同时存在，合力随距离改变 -->
<template>
  <svg viewBox="0 0 480 280" width="480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="mp-a" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="var(--c-velocity-light)" />
        <stop offset="58%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="var(--c-accent-2)" />
      </radialGradient>
      <radialGradient id="mp-b" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="58%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-accent-glow)" />
      </radialGradient>
      <radialGradient id="mp-halo-a" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.26" />
        <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="mp-halo-b" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.26" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 距离较大：引力 > 斥力 -->
    <text x="240" y="26" fill="var(--c-text-dim)" font-size="17" font-family="sans-serif" text-anchor="middle">距离较大：引力 &gt; 斥力</text>
    <circle cx="160" cy="78" r="42" fill="url(#mp-halo-a)" />
    <circle cx="294" cy="78" r="42" fill="url(#mp-halo-b)" />
    <circle cx="160" cy="78" r="24" fill="url(#mp-a)" stroke="var(--c-velocity-light)" stroke-opacity="0.5" stroke-width="1.3" />
    <circle cx="294" cy="78" r="24" fill="url(#mp-b)" stroke="var(--c-accent-light)" stroke-opacity="0.5" stroke-width="1.3" />
    <ellipse cx="152" cy="68" rx="8" ry="5" fill="var(--c-neutral-50)" opacity="0.35" transform="rotate(-26 152 68)" />
    <ellipse cx="286" cy="68" rx="8" ry="5" fill="var(--c-neutral-50)" opacity="0.35" transform="rotate(-26 286 68)" />
    <CourseArrow :from="{ x: 294, y: 78 }" :to="{ x: 242, y: 78 }" stroke="var(--c-physics)" :stroke-width="2.6" />
    <CourseArrow :from="{ x: 294, y: 78 }" :to="{ x: 334, y: 78 }" stroke="var(--c-danger)" :stroke-width="2.6" />
    <text x="262" y="60" fill="var(--c-physics-light)" font-size="17" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      F<tspan font-family="sans-serif" font-style="normal" font-size="13" dy="2">引</tspan>
    </text>
    <text x="322" y="60" fill="var(--c-danger)" font-size="17" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      F<tspan font-family="sans-serif" font-style="normal" font-size="13" dy="2">斥</tspan>
    </text>
    <text x="240" y="132" fill="var(--c-physics-light)" font-size="17" font-family="sans-serif" text-anchor="middle">合力表现为引力</text>
    <!-- 距离较小：斥力 > 引力 -->
    <text x="240" y="172" fill="var(--c-text-dim)" font-size="17" font-family="sans-serif" text-anchor="middle">距离较小：斥力 &gt; 引力</text>
    <circle cx="172" cy="214" r="42" fill="url(#mp-halo-a)" />
    <circle cx="274" cy="214" r="42" fill="url(#mp-halo-b)" />
    <circle cx="172" cy="214" r="24" fill="url(#mp-a)" stroke="var(--c-velocity-light)" stroke-opacity="0.5" stroke-width="1.3" />
    <circle cx="274" cy="214" r="24" fill="url(#mp-b)" stroke="var(--c-accent-light)" stroke-opacity="0.5" stroke-width="1.3" />
    <ellipse cx="164" cy="204" rx="8" ry="5" fill="var(--c-neutral-50)" opacity="0.35" transform="rotate(-26 164 204)" />
    <ellipse cx="266" cy="204" rx="8" ry="5" fill="var(--c-neutral-50)" opacity="0.35" transform="rotate(-26 266 204)" />
    <CourseArrow :from="{ x: 274, y: 214 }" :to="{ x: 234, y: 214 }" stroke="var(--c-physics)" :stroke-width="2.6" />
    <CourseArrow :from="{ x: 274, y: 214 }" :to="{ x: 340, y: 214 }" stroke="var(--c-danger)" :stroke-width="2.6" />
    <text x="250" y="198" fill="var(--c-physics-light)" font-size="17" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      F<tspan font-family="sans-serif" font-style="normal" font-size="13" dy="2">引</tspan>
    </text>
    <text x="318" y="198" fill="var(--c-danger)" font-size="17" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      F<tspan font-family="sans-serif" font-style="normal" font-size="13" dy="2">斥</tspan>
    </text>
    <text x="240" y="268" fill="var(--c-danger)" font-size="17" font-family="sans-serif" text-anchor="middle">合力表现为斥力</text>
  </svg>
</template>
