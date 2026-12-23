<template>
  <!-- 第 25 页：画框用轻绳对称悬挂在两挂钉上：两段绳的张力 T、绳与竖直方向的夹角 θ 与重力 G -->
  <svg viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pfr-frame" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f3d9a4" />
        <stop offset="0.42" stop-color="#c99a62" />
        <stop offset="1" stop-color="#8a5a2e" />
      </linearGradient>
      <linearGradient id="pfr-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-physics)" stop-opacity="0.38" />
        <stop offset="1" stop-color="var(--c-surface-solid)" stop-opacity="0.1" />
      </linearGradient>
      <clipPath id="pfr-art">
        <rect x="79" y="127" width="182" height="47" rx="3" />
      </clipPath>
    </defs>
    <!-- 顶板、挂绳与两段轻绳 -->
    <rect x="136" y="24" width="68" height="7" rx="3.5" fill="var(--c-neutral-500)" />
    <line x1="170" y1="31" x2="170" y2="60" stroke="var(--c-neutral-300)" stroke-width="2.4" />
    <line x1="170" y1="60" x2="83.4" y2="110" stroke="var(--c-neutral-200)" stroke-width="2.4" />
    <line x1="170" y1="60" x2="256.6" y2="110" stroke="var(--c-neutral-200)" stroke-width="2.4" />
    <line x1="170" y1="60" x2="83.4" y2="110" stroke="var(--c-text)" stroke-width="1" stroke-dasharray="2 5" opacity="0.4" />
    <line x1="170" y1="60" x2="256.6" y2="110" stroke="var(--c-text)" stroke-width="1" stroke-dasharray="2 5" opacity="0.4" />
    <!-- 木框 + 内衬 + 画芯 -->
    <rect x="63" y="110" width="214" height="80" rx="6" fill="url(#pfr-frame)" stroke="#f7e3bd" stroke-width="1.2" stroke-opacity="0.8" />
    <rect x="70" y="116" width="200" height="68" rx="3" fill="none" stroke="#5a3a1c" stroke-width="1" opacity="0.55" />
    <rect x="75" y="122" width="190" height="56" rx="3" fill="var(--c-surface-solid)" stroke="#6b4423" stroke-width="1.2" />
    <g clip-path="url(#pfr-art)">
      <rect x="79" y="127" width="182" height="47" fill="url(#pfr-sky)" />
      <circle cx="228" cy="141" r="8.5" fill="var(--c-accent)" opacity="0.92" />
      <path d="M 79 174 L 118 146 L 146 161 L 182 138 L 214 160 L 240 147 L 261 163 L 261 174 Z" fill="var(--c-text-dim)" opacity="0.5" />
      <path d="M 79 174 L 110 154 L 140 168 L 172 151 L 204 174 Z" fill="var(--c-neutral-500)" opacity="0.85" />
    </g>
    <circle cx="170" cy="60" r="5" fill="var(--c-accent)" />
    <circle cx="170" cy="60" r="2" fill="var(--c-text)" opacity="0.8" />
    <line x1="170" y1="60" x2="170" y2="120" stroke="var(--c-neutral-500)" stroke-width="1.2" stroke-dasharray="6 5" opacity="0.8" />
    <circle cx="83.4" cy="110" r="4" fill="var(--c-velocity)" stroke="var(--c-surface-solid)" stroke-width="1.2" />
    <circle cx="256.6" cy="110" r="4" fill="var(--c-velocity)" stroke="var(--c-surface-solid)" stroke-width="1.2" />
    <path d="M 170 115 A 55 55 0 0 0 142.5 107.6" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 4" />
    <text x="132" y="104" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="16">θ</text>
    <g v-click="1">
      <CourseArrow :from="{ x: 170, y: 150 }" :to="{ x: 170, y: 200 }" :head-size="10" stroke="var(--c-force)" stroke-width="3" />
      <CourseArrow :from="{ x: 170, y: 150 }" :to="{ x: 209, y: 127.5 }" :head-size="10" stroke="var(--c-physics)" stroke-width="3" />
      <CourseArrow :from="{ x: 170, y: 150 }" :to="{ x: 131, y: 127.5 }" :head-size="10" stroke="var(--c-physics)" stroke-width="3" />
      <text x="178" y="196" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="15">G</text>
      <text x="214" y="124" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="15">T</text>
      <text x="112" y="124" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="15">T</text>
      <text x="150" y="86" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="14">0.5 m</text>
    </g>
  </svg>
</template>
