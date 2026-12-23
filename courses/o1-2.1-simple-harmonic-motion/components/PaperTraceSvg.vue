<!--
  第 4 页右栏：铅笔随振子上下振动、白纸被匀速拖动，纸上留下正弦曲线（“用白纸记录振动”）。
-->
<script setup lang="ts">
const CURVE_START = 68;
const CURVE_END = 366;
const CENTER_Y = 88;
const AMP = 36;
/** 纸带长度内画两个周期；位置由正弦函数算出 */
const periodPx = (CURVE_END - CURVE_START) / 2;

const trace = ((): string => {
  const pts: string[] = [];

  for (let i = 0; i <= 160; i += 1) {
    const px = CURVE_START + ((CURVE_END - CURVE_START) * i) / 160;
    const py = CENTER_Y - AMP * Math.sin((2 * Math.PI * (px - CURVE_START)) / periodPx);
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return pts.join(" ");
})();
</script>

<template>
  <svg viewBox="0 0 500 190" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="pt21-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.075" />
        <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.025" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.055" />
      </linearGradient>
      <linearGradient id="pt21-gold" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#a9711f" />
        <stop offset="0.45" stop-color="#f6cf78" />
        <stop offset="1" stop-color="#b9822a" />
      </linearGradient>
      <linearGradient id="pt21-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ecd3a0" />
        <stop offset="1" stop-color="#a97a3c" />
      </linearGradient>
      <linearGradient id="pt21-ferrule" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.5" stop-color="#f1f5f9" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
    </defs>
    <!-- 匀速拖动的白纸 -->
    <rect x="40" y="28" width="372" height="132" rx="8" fill="#000" opacity="0.28" />
    <rect x="36" y="22" width="372" height="132" rx="8" fill="url(#pt21-paper)" stroke="var(--c-line)" stroke-width="1.5" />
    <line x1="48" y1="28" x2="396" y2="28" stroke="#fff" stroke-width="1" opacity="0.14" />
    <path d="M 48 50 H 396 M 48 74 H 396 M 48 98 H 396 M 48 122 H 396 M 48 146 H 396" stroke="#e2e8f0" stroke-width="0.8" opacity="0.055" />
    <!-- 纸上的振动图像 -->
    <polyline :points="trace" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
    <!-- 铅笔（笔尖落在图线上） -->
    <rect x="358" y="2" width="16" height="8" rx="3" fill="#7c8799" />
    <rect x="358" y="10" width="16" height="6" fill="url(#pt21-ferrule)" />
    <rect x="358" y="16" width="16" height="42" rx="1.5" fill="url(#pt21-gold)" />
    <line x1="362" y1="17" x2="362" y2="57" stroke="#fff" stroke-width="1.2" opacity="0.3" />
    <line x1="370" y1="17" x2="370" y2="57" stroke="#7c4a0a" stroke-width="1" opacity="0.35" />
    <path d="M 358 58 L 374 58 L 366 80 Z" fill="url(#pt21-wood)" />
    <path d="M 362 72 L 370 72 L 366 84 Z" fill="#2d3440" />
    <line x1="361" y1="73" x2="365" y2="81" stroke="#94a3b8" stroke-width="0.9" opacity="0.55" />
    <!-- 白纸被匀速拖动 -->
    <CourseArrow :from="{ x: 330, y: 174 }" :to="{ x: 78, y: 174 }" stroke="var(--c-accent-2)" stroke-width="3" />
  </svg>
</template>
