<!-- 4.1 第 3 页：筷子斜插入水中，水面上下看起来错开 -->
<template>
  <svg viewBox="0 0 340 310" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cc-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#38bdf8" stop-opacity="0.28" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.10" />
      </linearGradient>
      <linearGradient id="cc-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#bae6fd" stop-opacity="0.18" />
        <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.02" />
        <stop offset="0.75" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#e0f2fe" stop-opacity="0.15" />
      </linearGradient>
      <linearGradient id="cc-wood" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f8d998" />
        <stop offset="0.5" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a16207" />
      </linearGradient>
    </defs>
    <ellipse cx="170" cy="289" rx="82" ry="9" fill="#020617" opacity="0.34" />
    <rect x="86" y="62" width="168" height="220" rx="12" fill="url(#cc-glass)" stroke="#94a3b8" stroke-width="2.6" opacity="0.92" />
    <ellipse cx="170" cy="64" rx="82" ry="8" fill="#e0f2fe" opacity="0.06" stroke="#cbd5e1" stroke-width="1.4" stroke-opacity="0.45" />
    <path d="M 99 78 V 262" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" opacity="0.22" />
    <path d="M 105 86 V 236" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.18" />
    <rect x="90" y="152" width="160" height="126" rx="5" fill="url(#cc-water)" />
    <line x1="90" y1="152" x2="250" y2="152" stroke="#60a5fa" stroke-width="8" opacity="0.12" />
    <line x1="90" y1="152" x2="250" y2="152" stroke="#7dd3fc" stroke-width="2.2" opacity="0.86" />
    <path d="M 102 152 q 14 -6 28 0 t 28 0 M 194 152 q 14 -6 28 0 t 28 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1.5" opacity="0.45" />
    <circle cx="136" cy="176" r="3.4" fill="none" stroke="#bae6fd" stroke-width="1" opacity="0.35" />
    <circle cx="224" cy="212" r="4.6" fill="none" stroke="#bae6fd" stroke-width="1.1" opacity="0.28" />
    <circle cx="126" cy="230" r="2.4" fill="#bae6fd" opacity="0.22" />
    <line x1="154" y1="22" x2="186" y2="152" stroke="#a16207" stroke-width="7.4" stroke-linecap="round" />
    <line x1="154" y1="22" x2="186" y2="152" stroke="url(#cc-wood)" stroke-width="4.6" stroke-linecap="round" />
    <line x1="155.2" y1="26" x2="184.8" y2="146" stroke="#fff3c4" stroke-width="1.2" stroke-linecap="round" opacity="0.62" />
    <line x1="196" y1="152" x2="214" y2="262" stroke="#a16207" stroke-width="7.4" stroke-linecap="round" opacity="0.72" />
    <line x1="196" y1="152" x2="214" y2="262" stroke="url(#cc-wood)" stroke-width="4.6" stroke-linecap="round" opacity="0.82" />
    <line x1="197.1" y1="156" x2="212.8" y2="250" stroke="#fdecc8" stroke-width="1.1" stroke-linecap="round" opacity="0.45" />
    <ellipse cx="191" cy="152" rx="12" ry="5" fill="#f0b95a" opacity="0.22" />
    <circle cx="191" cy="152" r="5" fill="#f5bd58" stroke="#fff3c4" stroke-width="1" />
    <text x="104" y="196" fill="var(--c-accent-2)" font-size="22">水</text>
    <text x="164" y="288" fill="var(--c-text-dim)" font-size="20">观察方向：水平</text>
  </svg>
</template>
