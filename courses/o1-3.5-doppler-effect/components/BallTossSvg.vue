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
    </defs>

    <text x="180" y="24" text-anchor="middle" font-size="15" fill="var(--c-text)" font-family="KaTeX_Main, sans-serif">每隔 1 s 抛出一个球</text>

    <line x1="68" y1="112" x2="300" y2="112" stroke="rgba(226, 168, 70, 0.28)" stroke-width="1.5" stroke-dasharray="5 7" />
    <line x1="80" y1="112" x2="272" y2="112" stroke="rgba(226, 168, 70, 0.68)" stroke-width="2" marker-end="url(#dp-ball-arrow-gold)" />

    <g fill="#f5bd58">
      <circle cx="146" cy="112" r="9" />
      <circle cx="198" cy="112" r="9" />
      <circle cx="250" cy="112" r="9" />
    </g>

    <g>
      <circle cx="48" cy="128" r="26" fill="rgba(59, 130, 246, 0.16)" stroke="rgba(96, 165, 250, 0.66)" stroke-width="1.5" />
      <text x="48" y="135" text-anchor="middle" font-size="22" fill="var(--c-text)">甲</text>
      <text x="48" y="182" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">站立不动</text>
    </g>

    <g>
      <circle cx="316" cy="128" r="26" fill="rgba(226, 168, 70, 0.16)" stroke="rgba(226, 168, 70, 0.75)" stroke-width="1.5" />
      <text x="316" y="135" text-anchor="middle" font-size="22" fill="var(--c-text)">乙</text>
      <line x1="316" y1="170" x2="270" y2="170" stroke="#60a5fa" stroke-width="2.3" stroke-linecap="round" marker-end="url(#dp-ball-arrow)" />
      <text x="316" y="194" text-anchor="middle" font-size="13" fill="#93c5fd">向甲运动</text>
    </g>
  </svg>
</template>
