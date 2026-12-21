<!-- 4.1 第 3 页：筷子斜插入水中，水面上下看起来错开 -->
<template>
  <svg viewBox="0 0 340 310" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cc-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#38bdf8" stop-opacity="0.28" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.10" />
      </linearGradient>
    </defs>
    <rect x="86" y="62" width="168" height="220" rx="12" fill="none" stroke="var(--c-neutral-300)" stroke-width="2.6" opacity="0.8" />
    <rect x="90" y="152" width="160" height="126" rx="5" fill="url(#cc-water)" />
    <line x1="90" y1="152" x2="250" y2="152" stroke="var(--c-accent-2)" stroke-width="2" opacity="0.75" />
    <path d="M 102 152 q 14 -6 28 0 t 28 0 M 194 152 q 14 -6 28 0 t 28 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1.5" opacity="0.45" />
    <line x1="154" y1="22" x2="186" y2="152" stroke="var(--c-accent)" stroke-width="6" stroke-linecap="round" />
    <line x1="196" y1="152" x2="214" y2="262" stroke="var(--c-accent)" stroke-width="6" stroke-linecap="round" />
    <circle cx="191" cy="152" r="4" fill="var(--c-accent)" />
    <text x="104" y="196" fill="var(--c-accent-2)" font-size="22">水</text>
    <text x="164" y="288" fill="var(--c-text-dim)" font-size="20">观察方向：水平</text>
  </svg>
</template>
