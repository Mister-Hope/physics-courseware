<!--
  第二课时：硅钢片叠片为什么能减小涡流发热（对比图）。
  左边整块铁芯里涡流回路大、电阻小，发热多；右边把铁芯叠成许多互相绝缘的薄片，
  每片里的涡流回路被压得很细，电阻变大，涡流与发热都大大减小。
-->
<template>
  <svg viewBox="12 12 336 204" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="lam-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#152544" />
        <stop offset="55%" stop-color="#0c152a" />
        <stop offset="100%" stop-color="#080e1c" />
      </linearGradient>
      <radialGradient id="lam-warm" cx="38%" cy="50%" r="55%">
        <stop offset="0%" stop-color="var(--c-danger)" stop-opacity="0.12" />
        <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="lam-block" x1="0" y1="0" x2="1" y2="0.35">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="35%" stop-color="#94a3b8" />
        <stop offset="62%" stop-color="#64748b" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="lam-sheet" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="38%" stop-color="#d7e0ec" />
        <stop offset="72%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="lam-hot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fecaca" />
        <stop offset="100%" stop-color="var(--c-danger)" />
      </linearGradient>
      <filter id="lam-shadow" filterUnits="userSpaceOnUse" x="0" y="0" width="360" height="230">
        <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#020617" flood-opacity="0.75" />
      </filter>
      <filter id="lam-red-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="360" height="230">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="var(--c-danger)" flood-opacity="0.85" />
      </filter>
    </defs>
    <rect x="16" y="15" width="328" height="196" rx="16" fill="url(#lam-bg)" stroke="var(--c-border)" stroke-width="1.1" />
    <rect x="16" y="15" width="328" height="196" rx="16" fill="url(#lam-warm)" />

    <!-- 左：整块铁芯 -->
    <text x="84" y="31" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-text)">整块铁芯</text>
    <rect
      x="24"
      y="40"
      width="120"
      height="140"
      rx="6"
      fill="url(#lam-block)"
      fill-opacity="0.82"
      stroke="#94a3b8"
      stroke-width="1.6"
      filter="url(#lam-shadow)"
    />
    <line x1="29" y1="45" x2="139" y2="45" stroke="#e2e8f0" stroke-width="1.3" opacity="0.55" />
    <g filter="url(#lam-red-glow)">
      <ellipse cx="84" cy="110" rx="42" ry="52" fill="none" stroke="var(--c-danger)" stroke-width="10" opacity="0.16" />
      <ellipse cx="84" cy="110" rx="42" ry="52" fill="none" stroke="url(#lam-hot)" stroke-width="2.7" opacity="0.98" />
      <ellipse cx="84" cy="110" rx="21" ry="29" fill="none" stroke="var(--c-danger)" stroke-width="8" opacity="0.14" />
      <ellipse cx="84" cy="110" rx="21" ry="29" fill="none" stroke="#fca5a5" stroke-width="2" opacity="0.9" />
    </g>
    <text x="84" y="202" text-anchor="middle" font-size="12" fill="var(--c-danger)">涡流回路大，发热多</text>

    <!-- 右：硅钢片叠片（片间绝缘） -->
    <text x="270" y="31" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-text)">硅钢片叠片</text>
    <g filter="url(#lam-shadow)">
      <rect x="211" y="40" width="22" height="140" rx="2.5" fill="url(#lam-sheet)" stroke="#cbd5e1" stroke-width="0.9" />
      <rect x="235" y="40" width="22" height="140" rx="2.5" fill="url(#lam-sheet)" stroke="#cbd5e1" stroke-width="0.9" />
      <rect x="259" y="40" width="22" height="140" rx="2.5" fill="url(#lam-sheet)" stroke="#cbd5e1" stroke-width="0.9" />
      <rect x="283" y="40" width="22" height="140" rx="2.5" fill="url(#lam-sheet)" stroke="#cbd5e1" stroke-width="0.9" />
      <rect x="307" y="40" width="22" height="140" rx="2.5" fill="url(#lam-sheet)" stroke="#cbd5e1" stroke-width="0.9" />
    </g>
    <g stroke="#f8fafc" stroke-width="1.1" opacity="0.45">
      <line x1="216" y1="47" x2="216" y2="173" />
      <line x1="240" y1="47" x2="240" y2="173" />
      <line x1="264" y1="47" x2="264" y2="173" />
      <line x1="288" y1="47" x2="288" y2="173" />
      <line x1="312" y1="47" x2="312" y2="173" />
    </g>
    <g filter="url(#lam-red-glow)">
      <ellipse cx="222" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="3.4" opacity="0.98" />
      <ellipse cx="246" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="3.4" opacity="0.98" />
      <ellipse cx="270" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="3.4" opacity="0.98" />
      <ellipse cx="294" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="3.4" opacity="0.98" />
      <ellipse cx="318" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="3.4" opacity="0.98" />
    </g>
    <text x="270" y="202" text-anchor="middle" font-size="12" fill="var(--c-physics)">涡流回路小，发热少</text>
  </svg>
</template>
