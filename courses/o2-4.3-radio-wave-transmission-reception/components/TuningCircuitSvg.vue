<!--
  第 10 页示意图：收音机的调谐电路。
  接收天线把电磁波变成感应电流，线圈 L 与可变电容器 C 组成调谐电路；
  改变 C 使电路的固有频率与要接收的电磁波频率相同，发生电谐振。
-->
<template>
  <svg viewBox="0 40 760 280" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="tc-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#152544" />
        <stop offset="55%" stop-color="#0c152a" />
        <stop offset="100%" stop-color="#080e1c" />
      </linearGradient>
      <radialGradient id="tc-warm" cx="35%" cy="55%" r="62%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.14" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="tc-antenna" gradientUnits="userSpaceOnUse" x1="200" y1="64" x2="200" y2="252">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="45%" stop-color="#fbbf24" />
        <stop offset="100%" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="tc-wire" gradientUnits="userSpaceOnUse" x1="120" y1="140" x2="680" y2="300">
        <stop offset="0%" stop-color="#f1f5f9" />
        <stop offset="55%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
      <linearGradient id="tc-coil" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#b45309" />
        <stop offset="30%" stop-color="#fbbf24" />
        <stop offset="58%" stop-color="#fde68a" />
        <stop offset="100%" stop-color="#d29a3a" />
      </linearGradient>
      <linearGradient id="tc-plate" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#60a5fa" />
        <stop offset="50%" stop-color="#dbeafe" />
        <stop offset="100%" stop-color="#3b82f6" />
      </linearGradient>
      <filter id="tc-gold" filterUnits="userSpaceOnUse" x="0" y="0" width="760" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="2.6" flood-color="var(--c-accent)" flood-opacity="0.78" />
      </filter>
      <filter id="tc-blue" filterUnits="userSpaceOnUse" x="0" y="0" width="760" height="330">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#60a5fa" flood-opacity="0.65" />
      </filter>
      <filter id="tc-shadow" filterUnits="userSpaceOnUse" x="0" y="0" width="760" height="330">
        <feDropShadow dx="0" dy="1.5" stdDeviation="1.4" flood-color="#020617" flood-opacity="0.7" />
      </filter>
    </defs>
    <rect x="8" y="42" width="744" height="272" rx="18" fill="url(#tc-bg)" stroke="var(--c-border)" stroke-width="1" />
    <rect x="8" y="42" width="744" height="272" rx="18" fill="url(#tc-warm)" />
    <!-- 地面 -->
    <line x1="80" y1="290" x2="680" y2="290" stroke="var(--c-text-dim)" stroke-width="1.3" opacity="0.55" />
    <g stroke="var(--c-text-dim)" stroke-width="1.1" opacity="0.3">
      <line x1="420" y1="290" x2="412" y2="299" />
      <line x1="470" y1="290" x2="462" y2="299" />
      <line x1="520" y1="290" x2="512" y2="299" />
      <line x1="570" y1="290" x2="562" y2="299" />
      <line x1="620" y1="290" x2="612" y2="299" />
      <line x1="120" y1="290" x2="112" y2="299" />
      <line x1="170" y1="290" x2="162" y2="299" />
    </g>
    <!-- 接收天线 -->
    <line x1="200" y1="250" x2="200" y2="70" stroke="var(--c-accent)" stroke-width="12" stroke-linecap="round" opacity="0.2" filter="url(#tc-gold)" />
    <line x1="200" y1="250" x2="200" y2="70" stroke="url(#tc-antenna)" stroke-width="3" stroke-linecap="round" filter="url(#tc-gold)" />
    <line x1="198" y1="246" x2="198" y2="74" stroke="#fff7d6" stroke-width="1" opacity="0.48" />
    <circle cx="200" cy="70" r="7" fill="var(--c-accent)" opacity="0.28" filter="url(#tc-gold)" />
    <circle cx="200" cy="70" r="3.4" fill="#fde68a" />
    <!-- 入射电磁波 -->
    <g fill="none" stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round" opacity="0.65" filter="url(#tc-gold)">
      <path d="M 162 90 A 22 22 0 0 1 162 134" />
      <path d="M 146 80 A 34 34 0 0 1 146 144" opacity="0.5" />
    </g>
    <text x="96" y="82" font-size="12" fill="var(--c-text-dim)">电磁波</text>
    <!-- 调谐回路：上边导线 + 右边可变电容 + 下边线圈 + 左边天线/地线 -->
    <g fill="none" stroke="url(#tc-wire)" stroke-width="2.2" stroke-linecap="round" filter="url(#tc-shadow)">
      <path d="M 200 150 H 520" />
      <path d="M 520 150 V 205" />
      <path d="M 520 221 V 250" />
      <path d="M 520 250 H 440" />
      <path d="M 280 250 H 200" />
      <path d="M 200 250 V 290" />
    </g>
    <circle cx="200" cy="150" r="6" fill="var(--c-accent)" opacity="0.28" />
    <circle cx="200" cy="150" r="3" fill="#fde68a" />
    <circle cx="200" cy="250" r="6" fill="var(--c-accent)" opacity="0.28" />
    <circle cx="200" cy="250" r="3" fill="#fde68a" />
    <!-- 可变电容器：两平行板 + 斜箭头 -->
    <g stroke="var(--c-accent-2)" stroke-width="8" stroke-linecap="round" opacity="0.24" filter="url(#tc-blue)">
      <line x1="496" y1="205" x2="544" y2="205" />
      <line x1="496" y1="221" x2="544" y2="221" />
    </g>
    <g stroke="url(#tc-plate)" stroke-width="3" stroke-linecap="round" filter="url(#tc-blue)">
      <line x1="496" y1="205" x2="544" y2="205" />
      <line x1="496" y1="221" x2="544" y2="221" />
    </g>
    <line x1="486" y1="238" x2="550" y2="188" stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round" filter="url(#tc-blue)" />
    <path d="M 550 188 L 540 190 M 550 188 L 548 198" fill="none" stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round" />
    <!-- 线圈：连续半圆 -->
    <g filter="url(#tc-gold)">
      <path
        d="M 280 250 A 20 20 0 0 1 320 250 A 20 20 0 0 1 360 250 A 20 20 0 0 1 400 250 A 20 20 0 0 1 440 250"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="11"
        stroke-linecap="round"
        opacity="0.24"
      />
      <path
        d="M 280 250 A 20 20 0 0 1 320 250 A 20 20 0 0 1 360 250 A 20 20 0 0 1 400 250 A 20 20 0 0 1 440 250"
        fill="none"
        stroke="url(#tc-coil)"
        stroke-width="3.1"
        stroke-linecap="round"
      />
    </g>
    <!-- 接地符号 -->
    <g stroke="var(--c-text-dim)" stroke-width="2" stroke-linecap="round">
      <line x1="180" y1="296" x2="220" y2="296" />
      <line x1="187" y1="303" x2="213" y2="303" />
      <line x1="194" y1="310" x2="206" y2="310" />
    </g>
    <!-- 标注 -->
    <text x="214" y="64" font-size="14" font-weight="700" fill="var(--c-accent)">接收天线</text>
    <text x="360" y="284" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">线圈 L</text>
    <text x="536" y="214" font-size="14" fill="var(--c-text-dim)">可变电容 C</text>
    <text x="174" y="278" text-anchor="end" font-size="14" fill="var(--c-text-dim)">地线</text>
    <!-- 回路中心提示 -->
    <text x="360" y="192" text-anchor="middle" font-size="13" fill="var(--c-text-dim)" opacity="0.85">调谐电路</text>
  </svg>
</template>
