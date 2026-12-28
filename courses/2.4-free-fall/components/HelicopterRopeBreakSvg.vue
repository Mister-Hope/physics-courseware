<template>
  <!-- 第 25 页：直升机匀速上升时绳断——小球先继续上升 5 m 到最高点，再下落 15 m 经 3 s 落地 -->
  <svg viewBox="0 0 340 264" width="100%" style="display: block; max-width: 21rem; margin: 0 auto" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="heli-body-24" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.42" stop-color="#475569" />
        <stop offset="1" stop-color="#1e293b" />
      </linearGradient>
      <linearGradient id="heli-glass-24" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e0f2fe" stop-opacity="0.9" />
        <stop offset="0.55" stop-color="#38bdf8" stop-opacity="0.55" />
        <stop offset="1" stop-color="#0c4a6e" stop-opacity="0.75" />
      </linearGradient>
    </defs>

    <!-- 地面 -->
    <line x1="30" y1="240" x2="322" y2="240" stroke="var(--c-neutral-600)" stroke-width="2" stroke-linecap="round" />

    <!-- 直升机（侧面，机头朝右） -->
    <g>
      <!-- 主旋翼的旋转虚影 -->
      <ellipse cx="88" cy="9" rx="48" ry="6.5" fill="#cbd5e1" opacity="0.07" />
      <ellipse cx="88" cy="9" rx="30" ry="3" fill="#cbd5e1" opacity="0.09" />
      <!-- 尾梁与垂尾 -->
      <path d="M 62 24 L 27 19 L 27 23 L 64 34 Z" fill="#334155" stroke="#64748b" stroke-width="0.8" stroke-linejoin="round" />
      <path d="M 27 20 L 21 10 L 27 12 L 33 21 Z" fill="#475569" stroke="#64748b" stroke-width="0.7" stroke-linejoin="round" />
      <!-- 尾桨 -->
      <line x1="23" y1="7" x2="23" y2="26" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" opacity="0.85" />
      <circle cx="23" cy="16.5" r="2" fill="#94a3b8" />
      <!-- 起落滑橇 -->
      <path d="M 78 36 L 75 44 M 103 36 L 106 44" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" />
      <path d="M 64 44 Q 66 46 70 46 L 114 46 Q 119 46 122 43" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round" />
      <!-- 机身 -->
      <path
        d="M 58 28 C 58 20 68 16 83 16 L 102 16 C 114 16 124 21 126 28 C 127 34 122 38 113 38 L 74 38 C 63 38 58 34 58 28 Z"
        fill="url(#heli-body-24)"
        stroke="#94a3b8"
        stroke-width="1.1"
      />
      <!-- 驾驶舱前窗与侧窗 -->
      <path
        d="M 97 19 C 108 19 117 22 121.5 28 L 122 32 L 97 32 Z"
        fill="url(#heli-glass-24)"
        stroke="#bae6fd"
        stroke-width="0.8"
        stroke-opacity="0.7"
        stroke-linejoin="round"
      />
      <rect x="72" y="20.5" width="19" height="12" rx="4" fill="#0f172a" opacity="0.72" stroke="#7dd3fc" stroke-width="0.8" stroke-opacity="0.7" />
      <path d="M 74 23 Q 80 21.5 88 23" fill="none" stroke="#e0f2fe" stroke-width="1" stroke-linecap="round" opacity="0.45" />
      <!-- 机身暖金饰带、机头灯 -->
      <path d="M 64 33.5 Q 90 37 121 32.5" fill="none" stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round" opacity="0.9" />
      <circle cx="124" cy="30" r="1.6" fill="#fff8dc" />
      <!-- 旋翼轴与主旋翼 -->
      <rect x="86" y="11" width="4" height="8" rx="1.5" fill="#64748b" />
      <line x1="44" y1="11" x2="132" y2="11" stroke="#e2e8f0" stroke-width="2.8" stroke-linecap="round" />
      <line x1="52" y1="11" x2="124" y2="11" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" opacity="0.8" />
      <circle cx="88" cy="11" r="3" fill="#cbd5e1" />
    </g>

    <!-- 状态：匀速上升 -->
    <text x="138" y="26" font-size="13.5" fill="var(--c-text-dim)">直升机</text>
    <text x="138" y="44" font-size="13.5" fill="var(--c-text-dim)">
      <tspan font-family="KaTeX_Main">10 m/s</tspan>
      上升
    </text>

    <!-- 悬绳：断口上下两段虚线 + 红色叉号 -->
    <line x1="90" y1="38" x2="90" y2="77" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 4" />
    <line x1="90" y1="92" x2="90" y2="112" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 4" />
    <line x1="84" y1="78" x2="96" y2="88" stroke="var(--c-force)" stroke-width="2.2" stroke-linecap="round" />
    <line x1="84" y1="88" x2="96" y2="78" stroke="var(--c-force)" stroke-width="2.2" stroke-linecap="round" />
    <text x="102" y="86" font-size="14" fill="var(--c-force)">绳断</text>

    <!-- 小球与位移标注（保持原有几何与数值） -->
    <circle cx="90" cy="120" r="7" fill="var(--c-accent)" />
    <line x1="98" y1="120" x2="182" y2="120" stroke="color-mix(in srgb, var(--c-accent) 45%, transparent)" stroke-width="1.2" stroke-dasharray="4 4" />
    <line x1="190" y1="116" x2="190" y2="92" stroke="var(--c-accent)" stroke-width="2.6" />
    <polygon points="190,84 184,94 196,94" fill="var(--c-accent)" />
    <line x1="190" y1="124" x2="190" y2="206" stroke="var(--c-physics)" stroke-width="2.6" />
    <polygon points="190,216 184,204 196,204" fill="var(--c-physics)" />
    <circle cx="190" cy="120" r="4" fill="var(--c-accent)" />
    <circle cx="190" cy="234" r="6" fill="var(--c-physics)" />
    <text x="200" y="76" font-size="14" fill="var(--c-accent)">
      最高点：再上升
      <tspan font-family="KaTeX_Main">5 m</tspan>
    </text>
    <text x="200" y="256" font-size="14" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math" font-style="italic">t</tspan>
      <tspan font-family="KaTeX_Main">= 3 s 落地</tspan>
    </text>
    <text x="176" y="106" text-anchor="end" font-size="14" fill="var(--c-text-dim)">
      <tspan font-family="KaTeX_Main">5 m</tspan>
    </text>
    <text x="176" y="180" text-anchor="end" font-size="14" fill="var(--c-text-dim)">
      <tspan font-family="KaTeX_Main">15 m</tspan>
    </text>
  </svg>
</template>
