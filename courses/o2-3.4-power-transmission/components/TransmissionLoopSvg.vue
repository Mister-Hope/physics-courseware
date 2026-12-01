<!--
  第 13 页：远距离输电的三个回路。发电机 → 升压变压器 → 输电线（ΔU、r）→ 降压变压器 → 用户，
  上排标 U1～U4，下排标三个回路的范围——用来把「几个回路、每段各是什么」先摆清楚。
-->
<template>
  <svg viewBox="0 0 900 252" width="900" height="252" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 发电机 / 用户 -->
    <rect x="14" y="80" width="90" height="100" rx="12" fill="var(--c-surface)" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <text x="59" y="136" text-anchor="middle" font-size="14" fill="var(--c-text)">发电机</text>
    <rect x="772" y="80" width="114" height="100" rx="12" fill="var(--c-surface)" stroke="var(--c-physics)" stroke-width="1.6" />
    <text x="829" y="136" text-anchor="middle" font-size="14" fill="var(--c-text)">用户</text>

    <!-- 回路 2 上导线：升压副线圈 → 输电电阻 → 降压原线圈 -->
    <path d="M 484 100 H 633.2" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-linecap="round" />

    <!-- 两端变压器（引线同时把三个回路接通） -->
    <TransmissionCoilPair :x="182" :y="130" :height="60" :turns="3" left-top-x="104" left-bottom-x="104" right-top-x="420" />
    <TransmissionCoilPair :x="646" :y="130" :height="60" :turns="3" left-top-x="484" :left-bottom-x="194.8" right-top-x="772" right-bottom-x="772" />

    <!-- 输电线的总电阻 -->
    <CircuitResistor :x="452" :y="100" :length="64" label="r" color="var(--c-text)" label-color="var(--c-accent)" />

    <!-- 电压损失：整条输电线两端的电压差 -->
    <path d="M 260 84 V 44 H 600 V 84" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <text x="430" y="24" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">ΔU</text>

    <!-- 各段电压 -->
    <text x="138" y="88" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">
      U<tspan font-size="11" dy="4">1</tspan>
    </text>
    <text x="236" y="88" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">
      U<tspan font-size="11" dy="4">2</tspan>
    </text>
    <text x="612" y="88" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">
      U<tspan font-size="11" dy="4">3</tspan>
    </text>
    <text x="716" y="88" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text)">
      U<tspan font-size="11" dy="4">4</tspan>
    </text>

    <!-- 输电线电流 -->
    <CourseArrow :from="{ x: 300, y: 100 }" :to="{ x: 356, y: 100 }" stroke="var(--c-accent-2)" :stroke-width="2" />
    <text x="324" y="88" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-accent-2)">
      I<tspan font-size="11" dy="4" font-family="Nunito Sans, sans-serif" font-style="normal">线</tspan>
    </text>

    <!-- 三个回路的范围 -->
    <g stroke="var(--c-border)" stroke-width="1.2">
      <line x1="14" y1="214" x2="180" y2="214" />
      <line x1="194" y1="214" x2="646" y2="214" />
      <line x1="658" y1="214" x2="886" y2="214" />
    </g>
    <text x="97" y="232" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">回路 1</text>
    <text x="420" y="232" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">回路 2</text>
    <text x="772" y="232" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">回路 3</text>
  </svg>
</template>
