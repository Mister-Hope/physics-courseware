<!-- 第 8 页：油膜法实验的主要器材——浅盘、爽身粉、注射器与带方格的玻璃板。 -->
<template>
  <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ap-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#0b2b4a" />
      </linearGradient>
      <linearGradient id="ap-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.04" />
      </linearGradient>
      <pattern id="ap-grid" width="11" height="11" patternUnits="userSpaceOnUse">
        <path d="M11 0 V11 M0 11 H11" stroke="var(--c-accent)" stroke-opacity="0.3" stroke-width="0.7" />
      </pattern>
    </defs>
    <!-- 浅盘 -->
    <path
      d="M50 212 Q 200 244 350 212 L336 256 Q 200 288 64 256 Z"
      fill="url(#ap-glass)"
      stroke="var(--c-neutral-300)"
      stroke-opacity="0.7"
      stroke-width="1.6"
    />
    <ellipse cx="200" cy="212" rx="150" ry="26" fill="#0b223c" stroke="var(--c-neutral-300)" stroke-opacity="0.8" stroke-width="1.6" />
    <ellipse cx="200" cy="214" rx="138" ry="19" fill="url(#ap-water)" />
    <path d="M104 212 Q 160 222 216 212 M252 218 Q 292 224 326 216" stroke="#93c5fd" stroke-opacity="0.35" stroke-width="1.4" fill="none" />
    <text x="72" y="290" fill="var(--c-text-dim)" font-size="16">浅盘</text>
    <text x="330" y="240" fill="var(--c-text-dim)" font-size="16" text-anchor="end">水</text>
    <!-- 爽身粉 -->
    <rect x="70" y="68" width="52" height="50" rx="9" fill="url(#ap-glass)" stroke="var(--c-neutral-200)" stroke-opacity="0.75" stroke-width="1.5" />
    <rect x="66" y="58" width="60" height="14" rx="4" fill="#334155" stroke="var(--c-neutral-200)" stroke-opacity="0.7" stroke-width="1.2" />
    <g fill="#f1f5f9" fill-opacity="0.75">
      <circle cx="82" cy="90" r="1.7" />
      <circle cx="95" cy="86" r="1.4" />
      <circle cx="107" cy="92" r="1.8" />
      <circle cx="86" cy="103" r="1.5" />
      <circle cx="103" cy="105" r="1.6" />
      <circle cx="79" cy="111" r="1.4" />
      <circle cx="112" cy="79" r="1.3" />
      <circle cx="98" cy="97" r="1.2" />
    </g>
    <text x="58" y="44" fill="var(--c-text-dim)" font-size="16">爽身粉</text>
    <!-- 注射器 -->
    <line x1="252" y1="8" x2="252" y2="26" stroke="var(--c-neutral-200)" stroke-width="4" stroke-linecap="round" />
    <rect x="232" y="24" width="40" height="6" rx="3" fill="var(--c-neutral-300)" />
    <rect x="238" y="30" width="28" height="64" rx="4" fill="url(#ap-glass)" stroke="var(--c-neutral-200)" stroke-opacity="0.85" stroke-width="1.4" />
    <rect x="241" y="54" width="22" height="35" rx="1.5" fill="var(--c-accent)" fill-opacity="0.65" />
    <g stroke="var(--c-neutral-200)" stroke-opacity="0.65" stroke-width="1">
      <line x1="238" y1="42" x2="244" y2="42" />
      <line x1="238" y1="54" x2="248" y2="54" />
      <line x1="238" y1="66" x2="244" y2="66" />
      <line x1="238" y1="78" x2="248" y2="78" />
    </g>
    <line x1="252" y1="94" x2="252" y2="130" stroke="var(--c-neutral-200)" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="252" cy="138" r="3.4" fill="var(--c-accent-light)" />
    <text x="274" y="46" fill="var(--c-text-dim)" font-size="16">注射器</text>
    <!-- 玻璃板（方格） -->
    <rect x="392" y="108" width="92" height="92" rx="3" fill="#0b223c" stroke="var(--c-neutral-300)" stroke-opacity="0.75" stroke-width="1.5" />
    <rect x="392" y="108" width="92" height="92" rx="3" fill="url(#ap-grid)" />
    <circle cx="438" cy="154" r="30" fill="var(--c-accent)" fill-opacity="0.12" stroke="var(--c-accent)" stroke-width="1.6" stroke-dasharray="5 4" />
    <path d="M392 108 L438 154" stroke="#ffffff" stroke-opacity="0.1" stroke-width="20" />
    <text x="392" y="220" fill="var(--c-text-dim)" font-size="16">玻璃板（方格）</text>
    <path d="M370 232 L398 214" stroke="var(--c-neutral-300)" stroke-width="1" stroke-dasharray="3 3" />
  </svg>
</template>
