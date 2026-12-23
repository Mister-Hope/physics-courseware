<!-- 抛球游戏：甲站着每隔 1 s 抛出一个球，乙迎着球向甲走来 -->
<template>
  <svg viewBox="0 0 360 210" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <marker id="dp-ball-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L10 5L0 10Z" fill="#60a5fa" />
      </marker>
      <marker id="dp-ball-arrow-gold" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0 0L10 5L0 10Z" fill="#e2a846" />
      </marker>
      <linearGradient id="dp-ball-rail" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f5d68d" stop-opacity="0.15" />
        <stop offset="0.55" stop-color="#e2a846" stop-opacity="0.68" />
        <stop offset="1" stop-color="#f5d68d" stop-opacity="0.35" />
      </linearGradient>
      <radialGradient id="dp-ball-gold" cx="34%" cy="28%" r="75%">
        <stop offset="0" stop-color="#fff2c2" />
        <stop offset="0.38" stop-color="#f5bd58" />
        <stop offset="1" stop-color="#a16521" />
      </radialGradient>
      <radialGradient id="dp-person-blue" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.34" />
        <stop offset="1" stop-color="#1e3a8a" stop-opacity="0.24" />
      </radialGradient>
      <radialGradient id="dp-person-gold" cx="35%" cy="30%" r="75%">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.34" />
        <stop offset="1" stop-color="#78350f" stop-opacity="0.24" />
      </radialGradient>
    </defs>

    <text x="180" y="24" text-anchor="middle" font-size="15" fill="var(--c-text)" font-family="KaTeX_Main, sans-serif">每隔 1 s 抛出一个球</text>

    <line x1="68" y1="112" x2="300" y2="112" stroke="url(#dp-ball-rail)" stroke-width="1.5" stroke-dasharray="5 7" />
    <line x1="80" y1="112" x2="272" y2="112" stroke="#e2a846" stroke-width="2.2" opacity="0.85" marker-end="url(#dp-ball-arrow-gold)" />

    <g>
      <circle cx="146" cy="112" r="16" fill="#f5bd58" opacity="0.12" />
      <circle cx="198" cy="112" r="16" fill="#f5bd58" opacity="0.12" />
      <circle cx="250" cy="112" r="16" fill="#f5bd58" opacity="0.12" />
      <circle cx="146" cy="112" r="9.5" fill="url(#dp-ball-gold)" stroke="#fdecc8" stroke-width="1" />
      <circle cx="198" cy="112" r="9.5" fill="url(#dp-ball-gold)" stroke="#fdecc8" stroke-width="1" />
      <circle cx="250" cy="112" r="9.5" fill="url(#dp-ball-gold)" stroke="#fdecc8" stroke-width="1" />
      <circle cx="143" cy="109" r="2.5" fill="#ffffff" opacity="0.58" />
      <circle cx="195" cy="109" r="2.5" fill="#ffffff" opacity="0.58" />
      <circle cx="247" cy="109" r="2.5" fill="#ffffff" opacity="0.58" />
    </g>

    <g>
      <circle cx="48" cy="128" r="34" fill="#3b82f6" opacity="0.09" />
      <circle cx="48" cy="128" r="26" fill="url(#dp-person-blue)" stroke="rgba(96, 165, 250, 0.8)" stroke-width="1.8" />
      <text x="48" y="135" text-anchor="middle" font-size="22" fill="var(--c-text)">甲</text>
      <text x="48" y="182" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">站立不动</text>
    </g>

    <g>
      <circle cx="316" cy="128" r="34" fill="#e2a846" opacity="0.09" />
      <circle cx="316" cy="128" r="26" fill="url(#dp-person-gold)" stroke="rgba(226, 168, 70, 0.86)" stroke-width="1.8" />
      <text x="316" y="135" text-anchor="middle" font-size="22" fill="var(--c-text)">乙</text>
      <line x1="316" y1="170" x2="270" y2="170" stroke="#60a5fa" stroke-width="2.3" stroke-linecap="round" marker-end="url(#dp-ball-arrow)" />
      <text x="316" y="194" text-anchor="middle" font-size="13" fill="#93c5fd">向甲运动</text>
    </g>
  </svg>
</template>
