<template>
  <!-- 第 14 页：倾斜气垫导轨，滑块上的遮光条通过光电门，用 d/Δt 求速度 -->
  <svg
    width="900"
    height="180"
    viewBox="0 0 900 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="倾斜气垫导轨：滑块上的红色遮光条宽 d，通过光电门时被计时；右侧标出导轨两端高度差 Δh，速度 v 沿导轨向右。"
  >
    <defs>
      <linearGradient id="at-rail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.16" stop-color="var(--c-neutral-700)" />
        <stop offset="0.7" stop-color="var(--c-surface-solid)" />
        <stop offset="1" stop-color="var(--c-bg-soft)" />
      </linearGradient>
      <linearGradient id="at-glint" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0" />
        <stop offset="0.45" stop-color="var(--c-accent-2)" stop-opacity="0.55" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="at-slider" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.72" />
        <stop offset="0.48" stop-color="var(--c-accent)" stop-opacity="0.28" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.75" />
      </linearGradient>
      <linearGradient id="at-flag" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-danger)" stop-opacity="0.55" />
        <stop offset="0.45" stop-color="var(--c-danger)" />
        <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0.72" />
      </linearGradient>
      <radialGradient id="at-hole" cx="0.38" cy="0.32" r="0.75">
        <stop offset="0" stop-color="var(--c-text-dim)" stop-opacity="0.85" />
        <stop offset="0.45" stop-color="var(--c-neutral-700)" />
        <stop offset="1" stop-color="var(--c-bg-soft)" />
      </radialGradient>
      <filter id="at-glow" x="-40%" y="-160%" width="180%" height="420%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <linearGradient id="at-sheen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-text)" stop-opacity="0" />
        <stop offset="0.5" stop-color="var(--c-text)" stop-opacity="0.34" />
        <stop offset="1" stop-color="var(--c-text)" stop-opacity="0" />
      </linearGradient>
      <clipPath id="at-clip"><polygon points="60,141 840,71 840,85 60,155" /></clipPath>
    </defs>
    <line x1="30" y1="150" x2="870" y2="150" stroke="var(--c-neutral-500)" stroke-width="1.5" stroke-dasharray="6 7" opacity="0.35" />
    <polygon points="68,153 842,77 842,91 68,167" fill="var(--c-bg-soft)" opacity="0.55" />
    <polygon points="60,141 840,71 840,85 60,155" fill="var(--c-accent-2)" opacity="0.25" filter="url(#at-glow)" />
    <polygon points="60,141 840,71 840,85 60,155" fill="url(#at-rail)" stroke="var(--c-neutral-500)" stroke-width="2.5" stroke-linejoin="round" />
    <g clip-path="url(#at-clip)">
      <rect class="at-sheen" x="-150" y="60" width="90" height="110" fill="url(#at-sheen)" transform="skewX(-37)" />
    </g>
    <path d="M64 143.5 L836 74" stroke="url(#at-glint)" stroke-width="2.2" stroke-linecap="round" />
    <path d="M68 151 L834 82.5" stroke="var(--c-bg-soft)" stroke-width="2.4" opacity="0.62" />
    <g fill="var(--c-text-dim)" opacity="0.55">
      <circle cx="100" cy="144.5" r="1.4" />
      <circle cx="200" cy="135.5" r="1.4" />
      <circle cx="300" cy="126.5" r="1.4" />
      <circle cx="400" cy="117.5" r="1.4" />
      <circle cx="500" cy="108.5" r="1.4" />
      <circle cx="600" cy="99.5" r="1.4" />
      <circle cx="700" cy="90.5" r="1.4" />
      <circle cx="800" cy="81.5" r="1.4" />
    </g>
    <g fill="url(#at-hole)" stroke="var(--c-neutral-500)" stroke-width="0.9">
      <circle cx="130" cy="142" r="3.6" />
      <circle cx="230" cy="133" r="3.6" />
      <circle cx="330" cy="124" r="3.6" />
      <circle cx="430" cy="115" r="3.6" />
      <circle cx="530" cy="106" r="3.6" />
      <circle cx="630" cy="97" r="3.6" />
      <circle cx="730" cy="88" r="3.6" />
      <circle cx="830" cy="79" r="3.6" />
    </g>
    <g fill="var(--c-ok)" opacity="0.42">
      <circle cx="130" cy="136.4" r="2.2" />
      <circle cx="230" cy="127.4" r="2.2" />
      <circle cx="330" cy="118.4" r="2.2" />
      <circle cx="430" cy="109.4" r="2.2" />
      <circle cx="530" cy="100.4" r="2.2" />
      <circle cx="630" cy="91.4" r="2.2" />
      <circle cx="730" cy="82.4" r="2.2" />
      <circle cx="830" cy="73.4" r="2.2" />
    </g>
    <g class="at-float">
      <polygon points="354,121 444,113 444,122 354,130" fill="var(--c-bg-soft)" opacity="0.5" />
      <polygon points="350,95 440,87 440,109 350,117" fill="var(--c-accent)" opacity="0.28" filter="url(#at-glow)" />
      <polygon points="350,95 440,87 440,109 350,117" fill="url(#at-slider)" stroke="var(--c-accent)" stroke-width="3" stroke-linejoin="round" />
      <path d="M354 99 L437 91.8" stroke="var(--c-accent-light)" stroke-width="2" stroke-linecap="round" opacity="0.85" />
      <circle cx="362" cy="110" r="2.6" fill="var(--c-accent)" opacity="0.9" />
      <circle cx="426" cy="104" r="2.6" fill="var(--c-accent)" opacity="0.9" />
      <rect x="432" y="78" width="9" height="34" rx="2" fill="var(--c-danger)" opacity="0.45" filter="url(#at-glow)" />
      <rect x="428" y="76" width="9" height="34" rx="2" fill="url(#at-flag)" stroke="var(--c-danger)" stroke-width="2" />
      <rect x="430" y="79" width="2" height="28" rx="1" fill="var(--c-text)" opacity="0.45" />
    </g>
    <text x="442" y="67" font-size="20" fill="var(--c-danger)" font-family="KaTeX_Main" font-style="italic">d</text>
    <line class="at-beam" x1="524" y1="102" x2="524" y2="66" stroke="var(--c-danger)" stroke-width="1.6" stroke-dasharray="3 4" opacity="0.68" />
    <g class="at-gate-pulse" filter="url(#at-glow)" opacity="0.48">
      <path d="M500 104 V60 H550 V104" stroke="var(--c-accent-2)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    </g>
    <path d="M500 104 V60 H550 V104" stroke="var(--c-neutral-500)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M502 101 V62 H548 V101" stroke="var(--c-accent-2)" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="492" y="101" width="18" height="8" rx="3" fill="var(--c-surface-solid)" stroke="var(--c-neutral-500)" stroke-width="1.5" />
    <rect x="541" y="101" width="18" height="8" rx="3" fill="var(--c-surface-solid)" stroke="var(--c-neutral-500)" stroke-width="1.5" />
    <text x="525" y="50" font-size="18" fill="var(--c-text-dim)" font-family="system-ui" text-anchor="middle">光电门</text>
    <CourseArrow :from="{ x: 610, y: 90 }" :to="{ x: 700, y: 82 }" stroke="var(--c-accent-2)" :stroke-width="3.2" />
    <text x="650" y="73" font-size="20" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic">v</text>
    <line x1="855" y1="78" x2="855" y2="150" stroke="var(--c-ok)" stroke-width="2" />
    <circle cx="855" cy="78" r="3.2" fill="var(--c-ok)" />
    <circle cx="855" cy="150" r="3.2" fill="var(--c-ok)" />
    <path d="M849 88 l6 -10 l6 10" fill="none" stroke="var(--c-ok)" stroke-width="2" />
    <path d="M849 140 l6 10 l6 -10" fill="none" stroke="var(--c-ok)" stroke-width="2" />
    <text x="845" y="122" font-size="20" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic" text-anchor="end">Δh</text>
  </svg>
</template>

<style scoped>
.at-float {
  animation: at-hover 3.2s ease-in-out infinite;
}

.at-gate-pulse {
  animation: at-pulse 2.4s ease-in-out infinite;
}

.at-beam {
  animation: at-beam 1.8s ease-in-out infinite;
}

.at-sheen {
  animation: at-sheen 5.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@keyframes at-hover {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-1.5px);
  }
}

@keyframes at-pulse {
  0%,
  100% {
    opacity: 0.34;
  }

  50% {
    opacity: 0.72;
  }
}

@keyframes at-beam {
  0%,
  100% {
    opacity: 0.38;
  }

  50% {
    opacity: 0.95;
  }
}

@keyframes at-sheen {
  0%,
  18% {
    transform: translateX(0) skewX(-37deg);
  }

  72%,
  100% {
    transform: translateX(1060px) skewX(-37deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .at-float,
  .at-gate-pulse,
  .at-beam,
  .at-sheen {
    animation: none;
  }
}
</style>
