<!--
  第 6 页「思考与讨论」（教材图 6.3-2）：自行车的大齿轮（A）、小齿轮（B）、后轮（C）。
  大齿轮与小齿轮用链条相连 —— A、B 线速度大小相等；小齿轮与后轮同轴 —— B、C 角速度相等。
  几何：大齿轮圆心 (46,208) r=40，小齿轮/后轮圆心 (254,208)，r=22 / r=150；两轴距 d=208。
  链条画成两圆的「外公切线段」：单位法向 n = ((r大-r小)/d, -√(1-((r大-r小)/d)²))，
  切点 P = 圆心 + r·n（上切线）、P' = 圆心 + r·(n 关于 y=208 的镜像)（下切线），
  故两切线关于水平中心线 y=208 对称、且各与两圆相切。
-->
<template>
  <svg
    viewBox="0 0 412 372"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; max-width: 30rem; margin: 0 auto"
    role="img"
    aria-label="自行车：后轮最大，大齿轮边缘 A 点、小齿轮边缘 B 点由链条相连（线速度大小相等），小齿轮与后轮同轴，后轮边缘为 C 点"
  >
    <defs>
      <radialGradient id="bgRearWheel" cx="50%" cy="46%" r="54%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.025" />
        <stop offset="72%" stop-color="var(--c-velocity)" stop-opacity="0.06" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.16" />
      </radialGradient>
      <radialGradient id="bgChainring" cx="50%" cy="44%" r="60%">
        <stop offset="0%" stop-color="var(--c-physics)" stop-opacity="0.06" />
        <stop offset="70%" stop-color="var(--c-physics)" stop-opacity="0.1" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.18" />
      </radialGradient>
      <radialGradient id="bgPin" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="48%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </radialGradient>
    </defs>
    <line x1="254" y1="58" x2="254" y2="358" stroke="var(--c-velocity)" stroke-width="1.4" opacity="0.35" />
    <line x1="104" y1="208" x2="404" y2="208" stroke="var(--c-velocity)" stroke-width="1.4" opacity="0.35" />
    <!-- 后轮：冷蓝径向渐染 + 轮缘柔光 + 细辐条 -->
    <circle cx="254" cy="208" r="150" fill="url(#bgRearWheel)" />
    <circle cx="254" cy="208" r="150" fill="none" stroke="var(--c-velocity)" stroke-width="12" opacity="0.09" />
    <g stroke="var(--c-velocity)" stroke-width="1.2" opacity="0.2">
      <line x1="254" y1="208" x2="254" y2="68" />
      <line x1="254" y1="208" x2="351" y2="91" />
      <line x1="254" y1="208" x2="384" y2="208" />
      <line x1="254" y1="208" x2="351" y2="325" />
      <line x1="254" y1="208" x2="254" y2="348" />
      <line x1="254" y1="208" x2="157" y2="325" />
      <line x1="254" y1="208" x2="124" y2="208" />
      <line x1="254" y1="208" x2="157" y2="91" />
    </g>
    <circle cx="254" cy="208" r="150" fill="none" stroke="var(--c-velocity-light)" stroke-width="3.4" />
    <circle cx="254" cy="208" r="142" fill="none" stroke="var(--c-velocity-light)" stroke-width="1.2" stroke-dasharray="3 6" opacity="0.45" />
    <!-- 大齿轮 / 小齿轮：金色内圈虚线 + 紫轮缘 + 渐染盘面 -->
    <circle cx="46" cy="208" r="40" fill="url(#bgChainring)" />
    <circle cx="46" cy="208" r="40" fill="none" stroke="var(--c-accent)" stroke-width="10" opacity="0.1" />
    <circle cx="46" cy="208" r="40" fill="none" stroke="var(--c-physics)" stroke-width="3.4" />
    <circle cx="46" cy="208" r="34" fill="none" stroke="var(--c-accent)" stroke-width="2.8" stroke-dasharray="4 5" opacity="0.55" />
    <circle cx="254" cy="208" r="22" fill="url(#bgChainring)" />
    <circle cx="254" cy="208" r="22" fill="none" stroke="var(--c-accent)" stroke-width="10" opacity="0.14" />
    <circle cx="254" cy="208" r="22" fill="none" stroke="var(--c-physics)" stroke-width="3.4" />
    <circle cx="254" cy="208" r="17" fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-dasharray="3.5 4" opacity="0.55" />
    <!-- 链条：金色柔光底 + 冷亮虚线链节 -->
    <line x1="49.46" y1="168.15" x2="255.90" y2="186.08" stroke="var(--c-accent)" stroke-width="9" opacity="0.11" stroke-linecap="round" />
    <line x1="49.46" y1="247.85" x2="255.90" y2="229.92" stroke="var(--c-accent)" stroke-width="9" opacity="0.11" stroke-linecap="round" />
    <line x1="49.46" y1="168.15" x2="255.90" y2="186.08" stroke="var(--c-neutral-200)" stroke-width="2.8" stroke-dasharray="10 7" opacity="0.88" />
    <line x1="49.46" y1="247.85" x2="255.90" y2="229.92" stroke="var(--c-neutral-200)" stroke-width="2.8" stroke-dasharray="10 7" opacity="0.88" />
    <!-- 轮毂：双圈 + 亮点 -->
    <circle cx="254" cy="208" r="9" fill="var(--c-velocity)" opacity="0.16" />
    <circle cx="254" cy="208" r="5.5" fill="var(--c-bg-soft)" stroke="var(--c-neutral-200)" stroke-width="1.4" />
    <circle cx="46" cy="208" r="9" fill="var(--c-accent)" opacity="0.2" />
    <circle cx="46" cy="208" r="5.5" fill="var(--c-bg-soft)" stroke="var(--c-accent-light)" stroke-width="1.4" />
    <!-- A / B / C 三点：柔和光晕 + 立体金点 + 高光 -->
    <circle cx="46" cy="168" r="15" fill="var(--c-accent)" opacity="0.26" />
    <circle cx="46" cy="168" r="8" fill="url(#bgPin)" stroke="#ffffff" stroke-width="0.9" />
    <circle cx="43.6" cy="165.4" r="2.4" fill="#ffffff" opacity="0.75" />
    <circle cx="254" cy="186" r="15" fill="var(--c-accent)" opacity="0.26" />
    <circle cx="254" cy="186" r="8" fill="url(#bgPin)" stroke="#ffffff" stroke-width="0.9" />
    <circle cx="251.6" cy="183.4" r="2.4" fill="#ffffff" opacity="0.75" />
    <circle cx="254" cy="58" r="15" fill="var(--c-accent)" opacity="0.26" />
    <circle cx="254" cy="58" r="8" fill="url(#bgPin)" stroke="#ffffff" stroke-width="0.9" />
    <circle cx="251.6" cy="55.4" r="2.4" fill="#ffffff" opacity="0.75" />
    <text
      x="46"
      y="142"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      A
    </text>
    <text
      x="254"
      y="160"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      B
    </text>
    <text
      x="254"
      y="34"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      C
    </text>
    <text
      x="46"
      y="280"
      text-anchor="middle"
      font-family="KaTeX_Main"
      font-size="19"
      fill="var(--c-physics)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      大齿轮
    </text>
    <text
      x="254"
      y="264"
      text-anchor="middle"
      font-family="KaTeX_Main"
      font-size="19"
      fill="var(--c-physics)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      小齿轮
    </text>
    <text
      x="384"
      y="338"
      text-anchor="middle"
      font-family="KaTeX_Main"
      font-size="19"
      fill="var(--c-velocity-light)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      后轮
    </text>
    <text
      x="178"
      y="156"
      text-anchor="middle"
      font-family="KaTeX_Main"
      font-size="19"
      fill="var(--c-text-dim)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      链条
    </text>
  </svg>
</template>
