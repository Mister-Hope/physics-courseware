<!--
  第二课时：硅钢片叠片为什么能减小涡流发热（对比图）。
  左边整块铁芯里涡流回路大、电阻小，发热多；右边把铁芯叠成许多互相绝缘的薄片，
  每片里的涡流回路被压得很细，电阻变大，涡流与发热都大大减小。
-->
<template>
  <svg viewBox="12 12 336 204" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 左：整块铁芯 -->
    <text x="84" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-text)">整块铁芯</text>
    <rect x="24" y="40" width="120" height="140" rx="4" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <ellipse cx="84" cy="110" rx="42" ry="52" fill="none" stroke="var(--c-danger)" stroke-width="2.4" opacity="0.9" />
    <ellipse cx="84" cy="110" rx="21" ry="29" fill="none" stroke="var(--c-danger)" stroke-width="1.8" opacity="0.6" />
    <text x="84" y="202" text-anchor="middle" font-size="12" fill="var(--c-danger)">涡流回路大，发热多</text>

    <!-- 右：硅钢片叠片（片间绝缘） -->
    <text x="270" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="var(--c-text)">硅钢片叠片</text>
    <rect x="211" y="40" width="22" height="140" rx="2" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <rect x="235" y="40" width="22" height="140" rx="2" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <rect x="259" y="40" width="22" height="140" rx="2" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <rect x="283" y="40" width="22" height="140" rx="2" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <rect x="307" y="40" width="22" height="140" rx="2" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="1.3" />
    <ellipse cx="222" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="1.5" opacity="0.85" />
    <ellipse cx="246" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="1.5" opacity="0.85" />
    <ellipse cx="270" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="1.5" opacity="0.85" />
    <ellipse cx="294" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="1.5" opacity="0.85" />
    <ellipse cx="318" cy="110" rx="6" ry="46" fill="none" stroke="var(--c-danger)" stroke-width="1.5" opacity="0.85" />
    <text x="270" y="202" text-anchor="middle" font-size="12" fill="var(--c-physics)">涡流回路小，发热少</text>
  </svg>
</template>
