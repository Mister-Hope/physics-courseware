<!-- 封面装饰：双缝干涉装置俯视示意图（光源 → 单缝 → 双缝 → 屏上明暗条纹） -->
<template>
  <svg viewBox="0 0 320 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ds-cover-glow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.55" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="ds-cover-lamp" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#fff3c4" />
        <stop offset="0.48" stop-color="#f0b95a" />
        <stop offset="1" stop-color="#b6762b" />
      </radialGradient>
      <linearGradient id="ds-cover-screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1e293b" />
        <stop offset="0.5" stop-color="#0b1222" />
        <stop offset="1" stop-color="#172033" />
      </linearGradient>
      <linearGradient id="ds-cover-fan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.2" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.01" />
      </linearGradient>
      <filter id="ds-cover-fringe" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path d="M 104 79 L 250 44 L 250 156 L 104 111 Z" fill="url(#ds-cover-fan)" />
    <circle cx="30" cy="95" r="22" fill="url(#ds-cover-glow)" />
    <circle cx="30" cy="95" r="12" fill="url(#ds-cover-lamp)" stroke="#fff3c4" stroke-width="1" />
    <rect x="56" y="46" width="6" height="42" rx="2" fill="#8b98b8" opacity="0.75" />
    <rect x="56" y="102" width="6" height="42" rx="2" fill="#8b98b8" opacity="0.75" />
    <rect x="98" y="40" width="6" height="34" rx="2" fill="#8b98b8" opacity="0.75" />
    <rect x="98" y="84" width="6" height="22" rx="2" fill="#8b98b8" opacity="0.75" />
    <rect x="98" y="116" width="6" height="34" rx="2" fill="#8b98b8" opacity="0.75" />
    <path d="M 50 95 L 104 79 M 50 95 L 104 111" stroke="#e2a846" stroke-width="1.6" opacity="0.6" />
    <path d="M 104 79 L 250 44 M 104 79 L 250 92 M 104 111 L 250 108 M 104 111 L 250 156" stroke="#e2a846" stroke-width="1.3" opacity="0.42" />
    <rect x="250" y="34" width="42" height="132" rx="4" fill="url(#ds-cover-screen)" stroke="#c8d3ea" stroke-opacity="0.35" stroke-width="1.2" />
    <g filter="url(#ds-cover-fringe)">
      <rect x="255" y="46" width="32" height="10" rx="2" fill="#fbbf24" opacity="0.85" />
      <rect x="255" y="64" width="32" height="10" rx="2" fill="#fbbf24" opacity="0.42" />
      <rect x="255" y="82" width="32" height="10" rx="2" fill="#fbbf24" opacity="0.2" />
      <rect x="255" y="100" width="32" height="10" rx="2" fill="#fbbf24" opacity="0.85" />
      <rect x="255" y="118" width="32" height="10" rx="2" fill="#fbbf24" opacity="0.42" />
      <rect x="255" y="136" width="32" height="10" rx="2" fill="#fbbf24" opacity="0.2" />
    </g>
    <text x="62" y="182" text-anchor="middle" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="12" fill="#c8d3ea" opacity="0.8">单缝</text>
    <text x="104" y="182" text-anchor="middle" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="12" fill="#c8d3ea" opacity="0.8">双缝</text>
    <text x="272" y="182" text-anchor="middle" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="12" fill="#c8d3ea" opacity="0.8">屏</text>
  </svg>
</template>
