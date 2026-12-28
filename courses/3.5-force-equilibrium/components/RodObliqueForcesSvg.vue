<template>
  <!-- 第 2 页：图甲：水平木棒两端各受斜向上的力 F1、F2，连同重力 G 平衡；三力作用线交于 O（点击 1 出虚线） -->
  <svg
    viewBox="0 0 150 140"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="图甲：木棒两端受斜向上的力 F1、F2，中点受向下的重力 G，三个力的作用线交于 O 点"
  >
    <defs>
      <linearGradient id="wood-rod-a-35" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#efd3a8" />
        <stop offset="0.38" stop-color="#c99a62" />
        <stop offset="0.72" stop-color="#a97445" />
        <stop offset="1" stop-color="#7c4d27" />
      </linearGradient>
    </defs>
    <!-- 力的作用线（点击 1 出现，延至交点 O） -->
    <g v-click="1">
      <line x1="22" y1="100" x2="84" y2="25" stroke="var(--c-neutral-500)" stroke-width="1.1" stroke-dasharray="5 4" opacity="0.75" />
      <line x1="128" y1="100" x2="66" y2="25" stroke="var(--c-neutral-500)" stroke-width="1.1" stroke-dasharray="5 4" opacity="0.75" />
      <line x1="75" y1="100" x2="75" y2="22" stroke="var(--c-neutral-500)" stroke-width="1.1" stroke-dasharray="5 4" opacity="0.75" />
      <circle cx="75" cy="36" r="3" fill="var(--c-text-dim)" />
      <text x="56" y="32" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="14">O</text>
    </g>
    <!-- 木棒：暖木色渐变、高光、木纹与圆润端头 -->
    <ellipse cx="75" cy="106.5" rx="52" ry="3.2" fill="#000" opacity="0.32" />
    <rect x="18" y="96" width="114" height="9" rx="4.5" fill="url(#wood-rod-a-35)" stroke="#f5deb8" stroke-width="0.8" stroke-opacity="0.65" />
    <line x1="24" y1="98" x2="126" y2="98" stroke="#fff7e6" stroke-width="0.9" stroke-linecap="round" opacity="0.35" />
    <path
      d="M 30 100.6 Q 52 99.6 74 100.4 M 80 102 Q 100 101.2 120 102"
      fill="none"
      stroke="#6b3f1d"
      stroke-width="0.6"
      stroke-linecap="round"
      opacity="0.35"
    />
    <!-- 三个力的箭头（起点在作用点，带柔光晕） -->
    <line x1="75" y1="100" x2="75" y2="123" stroke="var(--c-force)" stroke-width="11" stroke-linecap="round" opacity="0.12" />
    <line x1="22" y1="100" x2="48.6" y2="67.5" stroke="var(--c-accent)" stroke-width="11" stroke-linecap="round" opacity="0.12" />
    <line x1="128" y1="100" x2="101.4" y2="67.5" stroke="var(--c-physics)" stroke-width="11" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 75, y: 100 }" :to="{ x: 75, y: 132 }" :head-size="9" stroke="var(--c-force)" stroke-width="2.6" />
    <CourseArrow :from="{ x: 22, y: 100 }" :to="{ x: 53.9, y: 61.5 }" :head-size="9" stroke="var(--c-accent)" stroke-width="2.6" />
    <CourseArrow :from="{ x: 128, y: 100 }" :to="{ x: 96.2, y: 61.5 }" :head-size="9" stroke="var(--c-physics)" stroke-width="2.6" />
    <!-- 力的作用点 -->
    <circle cx="22" cy="100" r="2.2" fill="var(--c-accent)" stroke="#1a1206" stroke-width="0.6" />
    <circle cx="128" cy="100" r="2.2" fill="var(--c-physics)" stroke="#06170f" stroke-width="0.6" />
    <circle cx="75" cy="100" r="2.2" fill="var(--c-force)" stroke="#1f0808" stroke-width="0.6" />
    <!-- 力的标注 -->
    <text x="34" y="58" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="14">F</text>
    <text x="43" y="61" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="10">1</text>
    <text x="102" y="58" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="14">F</text>
    <text x="111" y="61" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="10">2</text>
    <text x="82" y="130" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="14">G</text>
  </svg>
</template>
