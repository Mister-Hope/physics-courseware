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
    <!-- 匀速拖动的白纸 -->
    <rect x="36" y="22" width="372" height="132" rx="8" fill="rgba(255, 255, 255, 0.035)" stroke="var(--c-line)" stroke-width="1.5" />
    <!-- 纸上的振动图像 -->
    <polyline :points="trace" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
    <!-- 铅笔（笔尖落在图线上） -->
    <rect x="358" y="6" width="16" height="52" rx="3" fill="var(--c-accent)" opacity="0.85" />
    <path d="M 358 58 L 374 58 L 366 80 Z" fill="var(--c-accent)" />
    <path d="M 362 72 L 370 72 L 366 84 Z" fill="var(--c-text)" opacity="0.85" />
    <!-- 白纸被匀速拖动 -->
    <CourseArrow :from="{ x: 330, y: 174 }" :to="{ x: 78, y: 174 }" stroke="var(--c-accent-2)" stroke-width="3" />
  </svg>
</template>
