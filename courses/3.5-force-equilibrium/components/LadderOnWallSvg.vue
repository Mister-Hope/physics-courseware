<template>
  <!-- 第 23 页：长梯斜靠光滑墙、下端放在粗糙地面：重力 G、墙的弹力 F_N 与地面反力（作用线过交点 P） -->
  <svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="lw-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-text-dim)" stop-opacity="0.28" />
        <stop offset="1" stop-color="var(--c-text-dim)" stop-opacity="0.09" />
      </linearGradient>
      <linearGradient id="lw-floor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.6" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="lw-rail" x1="60" y1="120" x2="170" y2="260" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#f0d6ad" />
        <stop offset="0.35" stop-color="#cf9f66" />
        <stop offset="0.72" stop-color="#a46f3e" />
        <stop offset="1" stop-color="#7d5229" />
      </linearGradient>
    </defs>
    <rect x="40" y="20" width="20" height="240" fill="url(#lw-wall)" />
    <line x1="60" y1="20" x2="60" y2="260" stroke="var(--c-text-dim)" stroke-width="2.4" />
    <line x1="40" y1="70" x2="26" y2="56" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="40" y1="130" x2="26" y2="116" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="40" y1="190" x2="26" y2="176" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="30" y1="260" x2="330" y2="260" stroke="url(#lw-floor)" stroke-width="2.4" />
    <!-- 木梯：双侧梯梁 + 七根横档 -->
    <g stroke-linecap="round">
      <line x1="57.2" y1="122.2" x2="167.2" y2="262.2" stroke="url(#lw-rail)" stroke-width="3.6" />
      <line x1="62.8" y1="117.8" x2="172.8" y2="257.8" stroke="url(#lw-rail)" stroke-width="3.6" />
      <g stroke="#7c4d27" stroke-width="2.4">
        <line x1="70.1" y1="139.3" x2="76.4" y2="134.4" />
        <line x1="84.4" y1="157.5" x2="90.7" y2="152.6" />
        <line x1="98.7" y1="175.7" x2="105" y2="170.8" />
        <line x1="112.9" y1="193.9" x2="119.2" y2="189" />
        <line x1="127.2" y1="212.1" x2="133.5" y2="207.2" />
        <line x1="141.5" y1="230.3" x2="147.8" y2="225.4" />
        <line x1="155.8" y1="248.5" x2="162.1" y2="243.6" />
      </g>
      <line x1="145" y1="232.5" x2="167.2" y2="262.2" stroke="#f8e3bf" stroke-width="1.1" opacity="0.45" />
      <line x1="57.8" y1="123" x2="80.4" y2="153.4" stroke="#f8e3bf" stroke-width="1.1" opacity="0.45" />
    </g>
    <line x1="115" y1="190" x2="115" y2="120" stroke="var(--c-neutral-500)" stroke-width="1.2" stroke-dasharray="6 5" opacity="0.8" />
    <line x1="60" y1="120" x2="115" y2="120" stroke="var(--c-neutral-500)" stroke-width="1.2" stroke-dasharray="6 5" opacity="0.8" />
    <line x1="170" y1="260" x2="115" y2="120" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="7 5" opacity="0.85" />
    <circle cx="115" cy="120" r="4" fill="#c084fc" />
    <g v-click="1">
      <CourseArrow :from="{ x: 115, y: 190 }" :to="{ x: 115, y: 245 }" :head-size="10" stroke="var(--c-force)" stroke-width="3" />
      <CourseArrow :from="{ x: 60, y: 120 }" :to="{ x: 105, y: 120 }" :head-size="10" stroke="var(--c-physics)" stroke-width="3" />
      <CourseArrow :from="{ x: 170, y: 260 }" :to="{ x: 170, y: 205 }" :head-size="10" stroke="var(--c-accent)" stroke-width="3" />
      <CourseArrow :from="{ x: 170, y: 260 }" :to="{ x: 130, y: 260 }" :head-size="10" stroke="#c084fc" stroke-width="3" />
      <text x="122" y="240" fill="var(--c-force)" font-family="KaTeX_Math" font-style="italic" font-size="15">G</text>
      <text x="86" y="112" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="15">F</text>
      <text x="95" y="115" fill="var(--c-physics)" font-family="KaTeX_Math" font-style="italic" font-size="10">N</text>
      <text x="178" y="204" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="15">F</text>
      <text x="189" y="208" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="10">N</text>
      <text x="112" y="276" fill="#c084fc" font-family="KaTeX_Math" font-style="italic" font-size="15">F</text>
      <text x="121" y="279" fill="#c084fc" font-family="KaTeX_Math" font-style="italic" font-size="10">f</text>
      <text x="140" y="252" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="16">θ</text>
    </g>
  </svg>
</template>
