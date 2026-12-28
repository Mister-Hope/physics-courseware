<!--
  第 4 页：输电线上损耗的来源。发电站 → 两条输电线（总电阻 r）→ 用户。
  电流在闭合回路里流动，导线上用电阻符号 r 表示输电线的总电阻。
-->
<template>
  <svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="loss-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#162746" />
        <stop offset="55%" stop-color="#0c152a" />
        <stop offset="100%" stop-color="#080e1c" />
      </linearGradient>
      <radialGradient id="loss-warm" cx="22%" cy="50%" r="60%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.15" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="loss-cool" cx="86%" cy="50%" r="52%">
        <stop offset="0%" stop-color="var(--c-physics)" stop-opacity="0.14" />
        <stop offset="100%" stop-color="var(--c-physics)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="loss-plant" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0%" stop-color="#4b3a22" />
        <stop offset="45%" stop-color="#2a3345" />
        <stop offset="100%" stop-color="#111827" />
      </linearGradient>
      <linearGradient id="loss-user" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0%" stop-color="#233b63" />
        <stop offset="55%" stop-color="#13233d" />
        <stop offset="100%" stop-color="#0b1220" />
      </linearGradient>
      <linearGradient id="loss-wire" gradientUnits="userSpaceOnUse" x1="100" y1="82" x2="330" y2="160">
        <stop offset="0%" stop-color="#fbbf24" />
        <stop offset="28%" stop-color="#f1f5f9" />
        <stop offset="72%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#60a5fa" />
      </linearGradient>
      <linearGradient id="loss-res" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="50%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#92400e" />
      </linearGradient>
      <filter id="loss-gold-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="420" height="230">
        <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="var(--c-accent)" flood-opacity="0.75" />
      </filter>
      <filter id="loss-blue-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="420" height="230">
        <feDropShadow dx="0" dy="0" stdDeviation="1.8" flood-color="#60a5fa" flood-opacity="0.65" />
      </filter>
      <filter id="loss-shadow" filterUnits="userSpaceOnUse" x="0" y="0" width="420" height="230">
        <feDropShadow dx="0" dy="2" stdDeviation="2.4" flood-color="#020617" flood-opacity="0.75" />
      </filter>
    </defs>
    <rect x="6" y="6" width="408" height="218" rx="18" fill="url(#loss-bg)" stroke="var(--c-border)" stroke-width="1.1" />
    <rect x="6" y="6" width="408" height="218" rx="18" fill="url(#loss-warm)" />
    <rect x="6" y="6" width="408" height="218" rx="18" fill="url(#loss-cool)" />

    <!-- 发电站 -->
    <g filter="url(#loss-gold-glow)">
      <rect x="14" y="66" width="88" height="96" rx="14" fill="url(#loss-plant)" stroke="#fbbf24" stroke-width="1.7" />
    </g>
    <line x1="24" y1="76" x2="92" y2="76" stroke="#fde68a" stroke-width="1.3" opacity="0.55" />
    <line x1="24" y1="152" x2="92" y2="152" stroke="#fbbf24" stroke-width="1.2" opacity="0.3" />
    <polygon points="59,78 49,102 58,102 54,120 70,94 60,94 66,78" fill="#fbbf24" opacity="0.24" />
    <text x="58" y="108" text-anchor="middle" font-size="14" fill="#fef3c7">发电站</text>
    <text x="58" y="130" text-anchor="middle" font-size="12" fill="#cbd5e1">交流输出</text>

    <!-- 用户 -->
    <g filter="url(#loss-blue-glow)">
      <rect x="330" y="66" width="76" height="96" rx="14" fill="url(#loss-user)" stroke="var(--c-physics)" stroke-width="1.7" />
    </g>
    <line x1="340" y1="76" x2="396" y2="76" stroke="#bfdbfe" stroke-width="1.3" opacity="0.55" />
    <line x1="340" y1="152" x2="396" y2="152" stroke="#60a5fa" stroke-width="1.2" opacity="0.32" />
    <text x="368" y="108" text-anchor="middle" font-size="14" fill="#e0f2fe">用户</text>
    <text x="368" y="130" text-anchor="middle" font-size="12" fill="#cbd5e1">用电器</text>

    <!-- 两条输电线（上导线在电阻处断开） -->
    <g fill="none" stroke="#60a5fa" stroke-width="9" stroke-linecap="round" opacity="0.2" filter="url(#loss-blue-glow)">
      <path d="M 102 96 H 196" />
      <path d="M 240 96 H 330" />
      <path d="M 102 148 H 330" />
    </g>
    <g fill="none" stroke="url(#loss-wire)" stroke-width="2.2" stroke-linecap="round" filter="url(#loss-shadow)">
      <path d="M 102 96 H 196" />
      <path d="M 240 96 H 330" />
      <path d="M 102 148 H 330" />
    </g>
    <line x1="196" y1="96" x2="240" y2="96" stroke="var(--c-accent)" stroke-width="12" opacity="0.14" filter="url(#loss-gold-glow)" />
    <g filter="url(#loss-gold-glow)">
      <CircuitResistor :x="218" :y="96" :length="44" label="r" color="var(--c-accent)" label-color="var(--c-accent)" />
    </g>
    <!-- 电流方向：上导线向右、下导线向左 -->
    <g filter="url(#loss-blue-glow)">
      <CourseArrow :from="{ x: 118, y: 82 }" :to="{ x: 158, y: 82 }" stroke="var(--c-accent-2)" :stroke-width="2.2" label="I" />
      <CourseArrow :from="{ x: 314, y: 162 }" :to="{ x: 274, y: 162 }" stroke="var(--c-accent-2)" :stroke-width="2.2" label="I" :label-dy="14" />
    </g>
    <text x="283" y="124" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">输电线</text>
    <text x="212" y="206" text-anchor="middle" font-size="12" fill="var(--c-text-dim)">
      两条输电线的总电阻为
      <tspan font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">r</tspan>
    </text>
  </svg>
</template>
