<!-- 第 9 页：水和酒精混合后总体积变小——分子彼此进入对方空隙 -->
<template>
  <svg viewBox="0 0 500 276" width="500" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="lm-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-velocity-light)" stop-opacity="0.8" />
        <stop offset="45%" stop-color="var(--c-accent-2)" stop-opacity="0.7" />
        <stop offset="100%" stop-color="var(--c-accent-2-glow)" stop-opacity="0.85" />
      </linearGradient>
      <linearGradient id="lm-alcohol" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-light)" stop-opacity="0.88" />
        <stop offset="45%" stop-color="var(--c-accent)" stop-opacity="0.78" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.62" />
      </linearGradient>
      <linearGradient id="lm-mix" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-light)" stop-opacity="0.72" />
        <stop offset="50%" stop-color="var(--c-accent)" stop-opacity="0.6" />
        <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.72" />
      </linearGradient>
      <linearGradient id="lm-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-neutral-50)" stop-opacity="0.14" />
        <stop offset="55%" stop-color="var(--c-neutral-50)" stop-opacity="0.03" />
        <stop offset="100%" stop-color="var(--c-neutral-50)" stop-opacity="0.08" />
      </linearGradient>
      <clipPath id="lm-clip-a"><rect x="31" y="88" width="76" height="136" rx="8" /></clipPath>
      <clipPath id="lm-clip-b"><rect x="127" y="88" width="76" height="136" rx="8" /></clipPath>
      <clipPath id="lm-clip-c"><rect x="303" y="88" width="76" height="136" rx="8" /></clipPath>
    </defs>
    <text x="250" y="32" fill="var(--c-text-dim)" font-size="17" font-family="sans-serif" text-anchor="middle">水分子和酒精分子彼此进入对方的空隙</text>
    <!-- 量筒模板：玻璃、液体、刻度 -->
    <g>
      <!-- 水 50 mL -->
      <rect x="28" y="88" width="82" height="136" rx="10" fill="url(#lm-glass)" stroke="var(--c-neutral-300)" stroke-opacity="0.55" stroke-width="1.8" />
      <g clip-path="url(#lm-clip-a)">
        <rect x="31" y="155" width="76" height="70" fill="url(#lm-water)" />
        <rect x="31" y="155" width="76" height="5" fill="var(--c-neutral-50)" opacity="0.32" />
        <rect x="35" y="94" width="7" height="122" rx="3.5" fill="var(--c-neutral-50)" opacity="0.16" />
      </g>
      <ellipse
        cx="69"
        cy="88"
        rx="41"
        ry="8"
        fill="var(--c-neutral-50)"
        fill-opacity="0.05"
        stroke="var(--c-neutral-200)"
        stroke-opacity="0.45"
        stroke-width="1.4"
      />
      <g stroke="var(--c-neutral-300)" stroke-opacity="0.55" stroke-width="1.2">
        <line x1="94" y1="90" x2="102" y2="90" />
        <line x1="96" y1="112" x2="102" y2="112" />
        <line x1="96" y1="134" x2="102" y2="134" />
        <line x1="94" y1="155" x2="102" y2="155" />
        <line x1="96" y1="177" x2="102" y2="177" />
        <line x1="96" y1="199" x2="102" y2="199" />
        <line x1="94" y1="221" x2="102" y2="221" />
      </g>
      <!-- 酒精 50 mL -->
      <rect x="124" y="88" width="82" height="136" rx="10" fill="url(#lm-glass)" stroke="var(--c-neutral-300)" stroke-opacity="0.55" stroke-width="1.8" />
      <g clip-path="url(#lm-clip-b)">
        <rect x="127" y="155" width="76" height="70" fill="url(#lm-alcohol)" />
        <rect x="127" y="155" width="76" height="5" fill="var(--c-neutral-50)" opacity="0.36" />
        <rect x="131" y="94" width="7" height="122" rx="3.5" fill="var(--c-neutral-50)" opacity="0.2" />
      </g>
      <ellipse
        cx="165"
        cy="88"
        rx="41"
        ry="8"
        fill="var(--c-neutral-50)"
        fill-opacity="0.05"
        stroke="var(--c-neutral-200)"
        stroke-opacity="0.45"
        stroke-width="1.4"
      />
      <g stroke="var(--c-neutral-300)" stroke-opacity="0.55" stroke-width="1.2">
        <line x1="190" y1="90" x2="198" y2="90" />
        <line x1="192" y1="112" x2="198" y2="112" />
        <line x1="192" y1="134" x2="198" y2="134" />
        <line x1="190" y1="155" x2="198" y2="155" />
        <line x1="192" y1="177" x2="198" y2="177" />
        <line x1="192" y1="199" x2="198" y2="199" />
        <line x1="190" y1="221" x2="198" y2="221" />
      </g>
      <!-- 混合后 -->
      <rect x="300" y="88" width="82" height="136" rx="10" fill="url(#lm-glass)" stroke="var(--c-neutral-300)" stroke-opacity="0.55" stroke-width="1.8" />
      <g clip-path="url(#lm-clip-c)">
        <rect x="303" y="110" width="76" height="115" fill="url(#lm-mix)" />
        <rect x="303" y="110" width="76" height="5" fill="var(--c-neutral-50)" opacity="0.36" />
        <g fill="var(--c-accent-light)" opacity="0.8">
          <circle cx="318" cy="132" r="2.6" />
          <circle cx="338" cy="146" r="2.4" />
          <circle cx="358" cy="126" r="2.4" />
          <circle cx="330" cy="170" r="2.4" />
          <circle cx="350" cy="188" r="2.6" />
          <circle cx="366" cy="160" r="2.2" />
        </g>
        <g fill="var(--c-velocity-light)" opacity="0.85">
          <circle cx="326" cy="122" r="3.2" />
          <circle cx="348" cy="140" r="3" />
          <circle cx="320" cy="152" r="3" />
          <circle cx="340" cy="164" r="3.2" />
          <circle cx="362" cy="180" r="3" />
          <circle cx="326" cy="192" r="3.2" />
          <circle cx="348" cy="208" r="3" />
          <circle cx="366" cy="144" r="2.8" />
        </g>
        <rect x="307" y="94" width="7" height="122" rx="3.5" fill="var(--c-neutral-50)" opacity="0.18" />
      </g>
      <ellipse
        cx="341"
        cy="88"
        rx="41"
        ry="8"
        fill="var(--c-neutral-50)"
        fill-opacity="0.05"
        stroke="var(--c-neutral-200)"
        stroke-opacity="0.45"
        stroke-width="1.4"
      />
    </g>
    <CourseArrow :from="{ x: 222, y: 148 }" :to="{ x: 282, y: 148 }" stroke="var(--c-accent-2)" :stroke-width="2.6" />
    <!-- 100 mL 刻度虚线 -->
    <line x1="384" y1="96" x2="428" y2="96" stroke="var(--c-text-mute)" stroke-width="1.2" stroke-dasharray="4 4" />
    <text x="432" y="101" fill="var(--c-text-dim)" font-size="15" font-family="sans-serif">100 <tspan font-family="KaTeX_Main">mL</tspan></text>
    <text x="69" y="256" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">
      水 <tspan font-family="KaTeX_Main">50 mL</tspan>
    </text>
    <text x="165" y="256" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">
      酒精 <tspan font-family="KaTeX_Main">50 mL</tspan>
    </text>
    <text x="341" y="256" fill="var(--c-accent-light)" font-size="18" font-family="sans-serif" text-anchor="middle">
      混合后 &lt; 100 <tspan font-family="KaTeX_Main">mL</tspan>
    </text>
  </svg>
</template>
