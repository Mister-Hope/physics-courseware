<template>
  <!-- 第 2 页：甲、乙两车同向运动——甲在后方以 v₀ 向右运动，乙在前方由静止起步，两车相距 d -->
  <svg viewBox="0 0 320 192" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲车在后方以初速度 v0 向右运动，乙车在前方由静止起步，两车相距 d">
    <defs>
      <linearGradient id="car-gold-2x" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8d283" />
        <stop offset="0.45" stop-color="#e8b254" />
        <stop offset="1" stop-color="#b87a24" />
      </linearGradient>
      <linearGradient id="car-blue-2x" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="0.45" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <linearGradient id="glass-2x" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#dbeafe" stop-opacity="0.55" />
        <stop offset="0.5" stop-color="#1e293b" stop-opacity="0.9" />
        <stop offset="1" stop-color="#0b1324" stop-opacity="0.95" />
      </linearGradient>
      <!-- 一辆朝右的轿车轮廓：车身外形（不含车轮） -->
      <g id="car-body-2x">
        <path
          d="M 27 137 L 26 128 Q 26 120 35 117 L 47 114 Q 51 106 61 105 L 73 105 Q 81 106 86 114 L 91 118 Q 96 121 96 129 L 96 137 Q 96 141 92 141 L 30 141 Q 27 140 27 137 Z"
        />
      </g>
    </defs>

    <!-- 路面基线与车底投影 -->
    <line x1="10" y1="151" x2="310" y2="151" stroke="var(--c-neutral-500)" stroke-width="2" stroke-linecap="round" opacity="0.55" />
    <ellipse cx="61" cy="150.5" rx="34" ry="3.4" fill="#000" opacity="0.42" />
    <ellipse cx="209" cy="150.5" rx="34" ry="4.4" fill="var(--c-velocity)" opacity="0.22" />

    <!-- 甲车（暖金，后方，向右行驶） -->
    <g>
      <use href="#car-body-2x" fill="url(#car-gold-2x)" stroke="#fbe3ae" stroke-width="0.9" stroke-opacity="0.65" />
      <!-- 车窗 -->
      <path d="M 51 113 Q 54 108 62 107.5 L 66 107.5 L 66 115 L 51 115 Z" fill="url(#glass-2x)" />
      <path d="M 69 107.5 L 73 107.5 Q 79 108.5 83 114 L 83 115 L 69 115 Z" fill="url(#glass-2x)" />
      <!-- 腰线高光、门缝、前灯 -->
      <path d="M 31 128 Q 60 125 92 127" fill="none" stroke="#fff7e0" stroke-width="0.9" opacity="0.45" />
      <path d="M 67.5 116 L 67.5 138" stroke="#7c4a12" stroke-width="0.8" opacity="0.55" />
      <rect x="31" y="128.5" width="3" height="2.2" rx="1.1" fill="#fef3c7" opacity="0.9" />
      <ellipse cx="93.2" cy="123.5" rx="2.2" ry="2" fill="#fff8dc" stroke="#b45309" stroke-width="0.5" />
      <rect x="90.5" y="134" width="5" height="2.4" rx="1.2" fill="#fffbeb" opacity="0.9" />
      <!-- 车轮 -->
      <g v-for="cx in [44, 79]" :key="`gold-wheel-${cx}`">
        <circle :cx="cx" cy="143" r="8.2" fill="#0b1020" stroke="#334155" stroke-width="1.4" />
        <circle :cx="cx" cy="143" r="3.6" fill="#cbd5e1" />
        <circle :cx="cx" cy="143" r="1.3" fill="#475569" />
      </g>
      <!-- 车名圆牌 -->
      <circle cx="61" cy="124" r="7.2" fill="#1a1206" opacity="0.78" />
      <text x="61" y="128.4" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fde68a">甲</text>
    </g>

    <!-- 乙车（浅蓝，前方，由静止起步） -->
    <g transform="translate(148 0)">
      <use href="#car-body-2x" fill="url(#car-blue-2x)" stroke="#bfdbfe" stroke-width="0.9" stroke-opacity="0.6" />
      <path d="M 51 113 Q 54 108 62 107.5 L 66 107.5 L 66 115 L 51 115 Z" fill="url(#glass-2x)" />
      <path d="M 69 107.5 L 73 107.5 Q 79 108.5 83 114 L 83 115 L 69 115 Z" fill="url(#glass-2x)" />
      <path d="M 31 128 Q 60 125 92 127" fill="none" stroke="#e0f2fe" stroke-width="0.9" opacity="0.45" />
      <path d="M 67.5 116 L 67.5 138" stroke="#1e3a8a" stroke-width="0.8" opacity="0.55" />
      <rect x="31" y="128.5" width="3" height="2.2" rx="1.1" fill="#fecaca" opacity="0.85" />
      <ellipse cx="93.2" cy="123.5" rx="2.2" ry="2" fill="#fff8dc" stroke="#1d4ed8" stroke-width="0.5" />
      <rect x="90.5" y="134" width="5" height="2.4" rx="1.2" fill="#eff6ff" opacity="0.9" />
      <g v-for="cx in [44, 79]" :key="`blue-wheel-${cx}`">
        <circle :cx="cx" cy="143" r="8.2" fill="#0b1020" stroke="#334155" stroke-width="1.4" />
        <circle :cx="cx" cy="143" r="3.6" fill="#cbd5e1" />
        <circle :cx="cx" cy="143" r="1.3" fill="#475569" />
      </g>
      <circle cx="61" cy="124" r="7.2" fill="#07142e" opacity="0.8" />
      <text x="61" y="128.4" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dbeafe">乙</text>
    </g>

    <!-- 甲车速度 v₀：从车头向右的暖金箭头 -->
    <line x1="100" y1="126" x2="118" y2="124" stroke="var(--c-accent)" stroke-width="11" stroke-linecap="round" opacity="0.12" />
    <CourseArrow :from="{ x: 100, y: 126 }" :to="{ x: 138, y: 123 }" :head-size="9" stroke="var(--c-accent)" stroke-width="2.8" />
    <text x="118" y="108" font-size="16" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)" text-anchor="middle">
      v
      <tspan font-size="11" font-family="KaTeX_Main" font-style="normal" dy="3.2">0</tspan>
    </text>

    <!-- 乙车上方的状态标注 -->
    <text x="209" y="94" font-size="13.5" fill="var(--c-text-dim)" text-anchor="middle" letter-spacing="0.6">由静止起步</text>
    <circle cx="209" cy="100.5" r="2.2" fill="var(--c-velocity)" opacity="0.9" />
    <circle cx="209" cy="100.5" r="5.2" fill="var(--c-velocity)" opacity="0.16" />

    <!-- 两车之间的距离 d：由车头/车尾引下虚线，标出「净间距」 -->
    <line x1="96" y1="150" x2="96" y2="168" stroke="var(--c-text-dim)" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45" />
    <line x1="174" y1="150" x2="174" y2="168" stroke="var(--c-text-dim)" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.45" />
    <line x1="96" y1="165" x2="174" y2="165" stroke="var(--c-text-dim)" stroke-width="1.5" opacity="0.85" />
    <line x1="96" y1="159.5" x2="96" y2="170.5" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linecap="round" opacity="0.9" />
    <line x1="174" y1="159.5" x2="174" y2="170.5" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-linecap="round" opacity="0.9" />
    <text x="135" y="186" font-size="18" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)" text-anchor="middle">d</text>
  </svg>
</template>
