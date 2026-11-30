<!--
  第二课时：变压器不改变频率 —— 原线圈电压 u1 与副线圈电压 u2 的波形。
  两条曲线周期相同（同时到达峰值、同时过零），只是幅值按匝数比变化；T 是共同周期。
-->
<template>
  <CoordAxes
    :x-range="[0, 4.2]"
    :y-range="[-2.6, 3.2]"
    :x-axis="{ quantity: 't' }"
    :y-axis="{ quantity: 'u' }"
    :curves="[
      { formula: (t: number) => 2 * Math.sin(Math.PI * t), color: 'var(--c-accent-2)', width: 3 },
      { formula: (t: number) => 1.2 * Math.sin(Math.PI * t), color: 'var(--c-accent)', width: 3 },
    ]"
    :labels="[
      { x: 0.5, y: 2, tex: 'u_1', anchor: 'top-right', dot: 4, color: 'var(--c-accent-2)' },
      { x: 0.5, y: 1.2, tex: 'u_2', anchor: 'bottom-right', dx: -8, dy: -12, dot: 4, color: 'var(--c-accent)' },
    ]"
    :ticks="{ x: [], y: [], origin: false }"
    :view="{ width: 720, height: 240 }"
  >
    <template #overlay="{ x, y }">
      <g stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.75">
        <line :x1="x(0.5)" :y1="y(-2.6)" :x2="x(0.5)" :y2="y(2.2)" stroke-dasharray="4 4" />
        <line :x1="x(2.5)" :y1="y(-2.6)" :x2="x(2.5)" :y2="y(2.2)" stroke-dasharray="4 4" />
        <line :x1="x(0.5)" :y1="y(2.8)" :x2="x(2.5)" :y2="y(2.8)" />
        <line :x1="x(0.5)" :y1="y(2.6)" :x2="x(0.5)" :y2="y(3.0)" />
        <line :x1="x(2.5)" :y1="y(2.6)" :x2="x(2.5)" :y2="y(3.0)" />
      </g>
      <text :x="x(1.5)" :y="y(2.8) - 7" text-anchor="middle" font-size="15" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">T</text>
    </template>
  </CoordAxes>
</template>
