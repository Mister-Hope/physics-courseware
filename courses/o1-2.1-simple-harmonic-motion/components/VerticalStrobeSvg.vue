<!--
  第 9 页：竖直弹簧振子（左）与每隔 0.04 s 拍一帧、上端对齐按时间铺开的 20 帧连拍（右）。
  20 帧正好一个周期 T = 0.8 s；球心高度 y = EQ - A cos(2πt/T)，释放时在最上端。
-->
<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();

const FRAME_W = 28;
const GAP = 2;
const X0 = 262;
const FRAME_TOP = 36;
const FRAME_H = 236;
const EQ_Y = 155;
const AMP = 82;
const N = 20;
const STEP_PX = FRAME_W + GAP;

const frames = Array.from({ length: N }, (_, i) => ({
  i,
  fx: X0 + i * STEP_PX,
  cx: X0 + i * STEP_PX + FRAME_W / 2,
  cy: EQ_Y - AMP * Math.cos((2 * Math.PI * i) / N),
}));

/** 连起 20 个球心的光滑曲线（只画在 0~19 帧的横向范围内） */
const connectPath = ((): string => {
  const pts: string[] = [];
  const startX = X0 + FRAME_W / 2;

  for (let k = 0; k <= 160; k += 1) {
    const u = k / 160;
    const px = startX + STEP_PX * (N - 1) * u;
    const py = EQ_Y - AMP * Math.cos(2 * Math.PI * u * ((N - 1) / N));
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }

  return `M ${pts.join(" L ")}`;
})();

/** 左边竖直弹簧：从天花板到小球上沿的 10 圈弹簧 */
const spring = ((): string => {
  const top = 22;
  const bottom = 135;
  const n = 10;
  const d = (bottom - top) / n;
  const pts: string[] = [`120,${top}`];

  for (let i = 0; i < n; i += 1) {
    const py = top + d * (i + 0.5);
    const px = i % 2 === 0 ? 98 : 142;
    pts.push(`${px},${py.toFixed(1)}`);
  }

  pts.push(`120,${bottom}`);
  return pts.join(" ");
})();

const hatch = Array.from({ length: 10 }, (_, i) => 34 + i * 18);
</script>

<template>
  <svg viewBox="0 0 900 300" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 天花板 -->
    <line x1="30" y1="20" x2="210" y2="20" stroke="var(--c-text-dim)" stroke-width="2.4" opacity="0.55" />
    <g stroke="var(--c-text-dim)" stroke-width="1.5" opacity="0.4">
      <line v-for="hx in hatch" :key="hx" :x1="hx" y1="20" :x2="hx + 10" y2="10" />
    </g>
    <!-- 竖直弹簧与钢球 -->
    <polyline :points="spring" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-linejoin="round" />
    <g stroke="var(--c-text-dim)" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.65">
      <line x1="20" y1="155" x2="100" y2="155" />
      <line x1="140" y1="155" x2="226" y2="155" />
    </g>
    <circle cx="120" cy="155" r="18" fill="rgba(226, 168, 70, 0.2)" stroke="var(--c-accent)" stroke-width="2.2" />
    <text x="120" y="204" text-anchor="middle" fill="var(--c-text-dim)" font-family="KaTeX_Main" font-size="18">平衡位置</text>
    <!-- 20 帧连拍：上端对齐、按时间向右铺开 -->
    <g v-for="f in frames" :key="f.i">
      <rect :x="f.fx" :y="FRAME_TOP" :width="FRAME_W" :height="FRAME_H" rx="4" fill="rgba(255, 255, 255, 0.025)" stroke="var(--c-line)" stroke-width="1" />
    </g>
    <path v-if="step >= 3" :d="connectPath" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-dasharray="7 5" opacity="0.8" />
    <circle
      v-for="f in frames"
      :key="`ball-${f.i}`"
      :cx="f.cx"
      :cy="f.cy"
      r="10.5"
      fill="rgba(226, 168, 70, 0.16)"
      stroke="var(--c-accent)"
      stroke-width="1.8"
    />
  </svg>
</template>
