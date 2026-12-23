<!-- 第 6 页：用注射器量出 1 mL 溶液的滴数，求一滴溶液的体积。 -->
<template>
  <svg viewBox="0 0 480 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="sy-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.2" />
        <stop offset="32%" stop-color="#e2e8f0" stop-opacity="0.05" />
        <stop offset="72%" stop-color="#e2e8f0" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.28" />
      </linearGradient>
      <linearGradient id="sy-liquid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.9" />
        <stop offset="50%" stop-color="#e2a846" stop-opacity="0.78" />
        <stop offset="100%" stop-color="#b87516" stop-opacity="0.85" />
      </linearGradient>
      <linearGradient id="sy-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#0b2b4a" stop-opacity="0.8" />
      </linearGradient>
      <linearGradient id="sy-metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#94a3b8" />
        <stop offset="45%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#64748b" />
      </linearGradient>
    </defs>
    <!-- 活塞与针筒 -->
    <line x1="238" y1="2" x2="238" y2="20" stroke="url(#sy-metal)" stroke-width="7" stroke-linecap="round" />
    <rect x="222" y="1" width="32" height="7" rx="3.5" fill="url(#sy-metal)" />
    <rect x="214" y="18" width="48" height="16" rx="3" fill="url(#sy-metal)" />
    <rect x="198" y="34" width="80" height="118" rx="7" fill="url(#sy-glass)" stroke="#cbd5e1" stroke-width="1.8" />
    <rect x="198" y="26" width="14" height="8" rx="2" fill="#94a3b8" />
    <rect x="264" y="26" width="14" height="8" rx="2" fill="#94a3b8" />
    <rect x="203" y="76" width="70" height="71" rx="3" fill="url(#sy-liquid)" />
    <path d="M203 76 Q 220 71 238 76 T 273 76 V 83 H203 Z" fill="#fde68a" opacity="0.6" />
    <rect x="207" y="80" width="5" height="62" rx="2.5" fill="#ffffff" opacity="0.22" />
    <g stroke="#e2e8f0" stroke-opacity="0.65" stroke-width="1.2">
      <line x1="198" y1="54" x2="212" y2="54" />
      <line x1="198" y1="72" x2="208" y2="72" />
      <line x1="198" y1="90" x2="212" y2="90" />
      <line x1="198" y1="108" x2="208" y2="108" />
      <line x1="198" y1="126" x2="212" y2="126" />
      <line x1="198" y1="144" x2="208" y2="144" />
    </g>
    <text x="188" y="78" fill="var(--c-accent-light)" font-size="17" text-anchor="end">1 <tspan font-family="KaTeX_Main">mL</tspan> 溶液</text>
    <text x="290" y="78" fill="var(--c-accent-light)" font-size="17">逐滴数出 100 滴</text>
    <!-- 针头与液滴 -->
    <path d="M229 152 H247 L243 173 L238 198 L233 173 Z" fill="url(#sy-metal)" />
    <g fill="var(--c-accent-light)">
      <ellipse cx="238" cy="204" rx="3.4" ry="4.6" />
      <ellipse cx="238" cy="217" rx="3" ry="4.2" opacity="0.75" />
      <ellipse cx="238" cy="229" rx="2.6" ry="3.8" opacity="0.5" />
    </g>
    <!-- 烧杯 -->
    <path d="M142 254 L149 290 H327 L334 254 Z" fill="url(#sy-water)" />
    <ellipse cx="238" cy="254" rx="95.5" ry="8" fill="#60a5fa" opacity="0.35" />
    <g fill="#bfdbfe" opacity="0.5">
      <circle cx="184" cy="272" r="2.2" />
      <circle cx="212" cy="280" r="1.6" />
      <circle cx="292" cy="266" r="2" />
      <circle cx="310" cy="282" r="1.5" />
    </g>
    <path d="M134 235 L146 292 H330 L342 235" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round" fill="none" />
    <ellipse cx="238" cy="235" rx="104" ry="13" stroke="#cbd5e1" stroke-width="2" fill="none" />
    <path d="M152 246 L158 286" stroke="#e2e8f0" stroke-opacity="0.35" stroke-width="4" stroke-linecap="round" />
    <text x="238" y="280" fill="var(--c-text)" opacity="0.8" font-size="15" text-anchor="middle">烧杯</text>
    <text x="238" y="298" fill="var(--c-text-dim)" font-size="15" text-anchor="middle">一滴溶液 0.010 <tspan font-family="KaTeX_Main">mL</tspan></text>
  </svg>
</template>
