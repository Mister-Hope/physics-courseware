<!-- 第 10 页：火箭炸裂前后动量变化的题目图。只画题干给出的情景。 -->
<template>
  <svg
    viewBox="0 0 520 340"
    width="360"
    height="235"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="火箭炸裂前以速度 v 运动，炸裂后 m1 反向飞开，另一部分沿原方向运动"
  >
    <defs>
      <linearGradient id="rb-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffe08a" />
        <stop offset="0.42" stop-color="#e5ab45" />
        <stop offset="1" stop-color="#8a5a16" />
      </linearGradient>
      <linearGradient id="rb-nose" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f2c15c" />
        <stop offset="1" stop-color="#c07f26" />
      </linearGradient>
      <linearGradient id="rb-body-2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d6efff" />
        <stop offset="0.42" stop-color="#6cc4f2" />
        <stop offset="1" stop-color="#1d5d86" />
      </linearGradient>
      <linearGradient id="rb-fin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c88b2f" />
        <stop offset="1" stop-color="#7c4d12" />
      </linearGradient>
      <linearGradient id="rb-flame" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.95" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0.1" />
      </linearGradient>
    </defs>
    <text x="20" y="44" fill="var(--c-text-dim)" font-family="sans-serif" font-size="30">炸裂前</text>
    <path d="M 136 95 Q 108 78 116 95 Q 108 112 136 95 Z" fill="url(#rb-flame)" />
    <path d="M 156 70 L 136 50 L 160 60 Z" fill="url(#rb-fin)" stroke="#c88b2f" stroke-width="1" opacity="0.9" />
    <path d="M 156 122 L 136 142 L 160 132 Z" fill="url(#rb-fin)" stroke="#c88b2f" stroke-width="1" opacity="0.9" />
    <rect x="152" y="68" width="150" height="54" rx="10" fill="url(#rb-body)" stroke="#f2c15c" stroke-width="1.4" />
    <path d="M 300 68 L 342 95 L 300 122 Z" fill="url(#rb-nose)" stroke="#f2c15c" stroke-width="1.4" stroke-linejoin="round" />
    <rect x="158" y="72" width="132" height="4" rx="2" fill="#fff" opacity="0.3" />
    <circle cx="268" cy="95" r="9" fill="#0f172a" stroke="#f8fafc" stroke-opacity="0.55" stroke-width="2" />
    <text x="210" y="106" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="35" text-anchor="middle">m</text>
    <CourseArrow :from="{ x: 354, y: 95 }" :to="{ x: 494, y: 95 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
    <text x="424" y="80" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">v</text>

    <line x1="20" y1="150" x2="500" y2="150" stroke="var(--c-line)" stroke-width="2" stroke-dasharray="8 7" />

    <text x="20" y="188" fill="var(--c-text-dim)" font-family="sans-serif" font-size="30">炸裂后</text>
    <g fill="#fbbf24" opacity="0.8">
      <circle cx="188" cy="228" r="3" />
      <circle cx="204" cy="246" r="2.2" />
      <circle cx="181" cy="251" r="2" />
      <circle cx="212" cy="229" r="2.4" />
    </g>
    <path
      d="M 34 222 Q 34 206 52 206 H 144 L 162 220 L 146 234 L 164 248 L 148 256 L 160 266 H 52 Q 34 266 34 250 Z"
      fill="url(#rb-body-2)"
      stroke="#7cc9f0"
      stroke-width="1.4"
      stroke-linejoin="round"
    />
    <rect x="44" y="211" width="94" height="3.5" rx="1.75" fill="#fff" opacity="0.22" />
    <text x="92" y="247" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      m<tspan dy="6" font-size="22">1</tspan>
    </text>
    <path
      d="M 250 220 L 232 234 L 250 247 L 234 256 L 250 266 H 470 Q 482 266 482 254 V 216 Q 482 206 470 206 H 262 Z"
      fill="url(#rb-body)"
      stroke="#f2c15c"
      stroke-width="1.4"
      stroke-linejoin="round"
    />
    <path d="M 482 206 L 512 236 L 482 266 Z" fill="url(#rb-nose)" stroke="#f2c15c" stroke-width="1.4" stroke-linejoin="round" />
    <rect x="262" y="211" width="208" height="3.5" rx="1.75" fill="#fff" opacity="0.22" />
    <text x="360" y="247" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="32" text-anchor="middle">
      m − m<tspan dy="6" font-size="22">1</tspan>
    </text>

    <CourseArrow :from="{ x: 125, y: 310 }" :to="{ x: 16, y: 310 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
    <text x="70" y="299" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">
      v<tspan dy="6" font-size="22">1</tspan>
    </text>
    <CourseArrow :from="{ x: 355, y: 310 }" :to="{ x: 514, y: 310 }" stroke="var(--c-velocity)" :stroke-width="3.6" />
    <text x="435" y="299" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="30" text-anchor="middle">
      v<tspan dy="6" font-size="22">2</tspan>
    </text>
  </svg>
</template>
