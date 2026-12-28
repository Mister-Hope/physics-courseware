<template>
  <!-- 第 8 页：从起始点 O 起，纸带上 A、B、C、D 各点到 O 的距离 h_A、h_B、h_C -->
  <svg
    width="900"
    height="170"
    viewBox="0 0 900 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="打点纸带：O 为起始点，A、B、C、D 为依次打出的计时点；双向箭头分别标出 O 到 A、B、C 的距离 hA、hB、hC。"
  >
    <defs>
      <linearGradient id="tfs-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" stop-opacity="0.5" />
        <stop offset="0.12" stop-color="var(--c-neutral-700)" stop-opacity="0.9" />
        <stop offset="0.55" stop-color="var(--c-surface-solid)" />
        <stop offset="1" stop-color="var(--c-bg-soft)" />
      </linearGradient>
      <linearGradient id="tfs-edge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0" />
        <stop offset="0.3" stop-color="var(--c-accent)" stop-opacity="0.65" />
        <stop offset="0.54" stop-color="var(--c-bg-soft)" stop-opacity="0.9" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.5" />
      </linearGradient>
      <radialGradient id="tfs-dot" cx="0.36" cy="0.32" r="0.8">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.4" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <filter id="tfs-soft" x="-30%" y="-180%" width="160%" height="460%"><feGaussianBlur stdDeviation="3" /></filter>
      <linearGradient id="tfs-sheen-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-text)" stop-opacity="0" />
        <stop offset="0.5" stop-color="var(--c-text)" stop-opacity="0.18" />
        <stop offset="1" stop-color="var(--c-text)" stop-opacity="0" />
      </linearGradient>
      <clipPath id="tfs-clip"><rect x="60" y="30" width="780" height="42" rx="8" /></clipPath>
    </defs>
    <rect x="64" y="36" width="780" height="42" rx="10" fill="var(--c-bg-soft)" opacity="0.75" filter="url(#tfs-soft)" />
    <rect x="60" y="30" width="780" height="42" rx="8" fill="url(#tfs-paper)" stroke="var(--c-neutral-500)" stroke-width="2.2" />
    <rect x="63" y="33" width="774" height="36" rx="6" fill="none" stroke="url(#tfs-edge)" stroke-width="1.1" opacity="0.8" />
    <g clip-path="url(#tfs-clip)">
      <rect class="tfs-sheen" x="-160" y="30" width="96" height="42" fill="url(#tfs-sheen-grad)" transform="skewX(-24)" />
    </g>
    <line x1="72" y1="34" x2="828" y2="34" stroke="var(--c-text)" stroke-width="1.1" opacity="0.22" />
    <line x1="70" y1="62" x2="830" y2="62" stroke="var(--c-bg-soft)" stroke-width="1.5" opacity="0.8" />
    <g fill="var(--c-bg-soft)" opacity="0.78">
      <circle cx="82" cy="38" r="1.7" />
      <circle cx="152" cy="38" r="1.7" />
      <circle cx="222" cy="38" r="1.7" />
      <circle cx="292" cy="38" r="1.7" />
      <circle cx="362" cy="38" r="1.7" />
      <circle cx="432" cy="38" r="1.7" />
      <circle cx="502" cy="38" r="1.7" />
      <circle cx="572" cy="38" r="1.7" />
      <circle cx="642" cy="38" r="1.7" />
      <circle cx="712" cy="38" r="1.7" />
      <circle cx="782" cy="38" r="1.7" />
      <circle cx="82" cy="64" r="1.7" />
      <circle cx="152" cy="64" r="1.7" />
      <circle cx="222" cy="64" r="1.7" />
      <circle cx="292" cy="64" r="1.7" />
      <circle cx="362" cy="64" r="1.7" />
      <circle cx="432" cy="64" r="1.7" />
      <circle cx="502" cy="64" r="1.7" />
      <circle cx="572" cy="64" r="1.7" />
      <circle cx="642" cy="64" r="1.7" />
      <circle cx="712" cy="64" r="1.7" />
      <circle cx="782" cy="64" r="1.7" />
    </g>
    <g stroke="url(#tfs-edge)" stroke-width="1.2" stroke-dasharray="4 5" opacity="0.5">
      <line x1="90" y1="72" x2="90" y2="142" />
      <line x1="180" y1="72" x2="180" y2="142" />
      <line x1="300" y1="72" x2="300" y2="142" />
      <line x1="450" y1="72" x2="450" y2="142" />
      <line x1="630" y1="72" x2="630" y2="142" />
    </g>
    <circle class="tfs-origin" cx="90" cy="51" r="13" fill="none" stroke="var(--c-accent)" stroke-width="1.7" stroke-dasharray="3 4" opacity="0.75" />
    <g fill="url(#tfs-dot)" stroke="var(--c-text-dim)" stroke-width="1.1">
      <circle class="tfs-dot tfs-d0" cx="90" cy="51" r="7" />
      <circle class="tfs-dot tfs-d1" cx="180" cy="51" r="6.4" />
      <circle class="tfs-dot tfs-d2" cx="300" cy="51" r="6.4" />
      <circle class="tfs-dot tfs-d3" cx="450" cy="51" r="6.4" />
      <circle class="tfs-dot tfs-d4" cx="630" cy="51" r="6.4" />
    </g>
    <g fill="var(--c-bg-soft)" opacity="0.85">
      <circle cx="88" cy="49" r="2.2" />
      <circle cx="178" cy="49" r="2" />
      <circle cx="298" cy="49" r="2" />
      <circle cx="448" cy="49" r="2" />
      <circle cx="628" cy="49" r="2" />
    </g>
    <g font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      <text x="90" y="22">O</text>
      <text x="180" y="22">A</text>
      <text x="300" y="22">B</text>
      <text x="450" y="22">C</text>
      <text x="630" y="22">D</text>
    </g>
    <g class="tfs-brace tfs-b1" stroke="var(--c-ok)" stroke-width="2" stroke-linecap="round">
      <line x1="90" y1="88" x2="180" y2="88" />
      <path d="M96 82 l-6 6 l6 6" fill="none" />
      <path d="M174 82 l6 6 l-6 6" fill="none" />
    </g>
    <text x="120" y="108" font-size="20" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic">h</text>
    <text x="133" y="112" font-size="13" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic">A</text>
    <g class="tfs-brace tfs-b2" stroke="var(--c-accent)" stroke-width="2" stroke-linecap="round">
      <line x1="90" y1="112" x2="300" y2="112" />
      <path d="M96 106 l-6 6 l6 6" fill="none" />
      <path d="M294 106 l6 6 l-6 6" fill="none" />
    </g>
    <text x="180" y="132" font-size="20" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">h</text>
    <text x="193" y="136" font-size="13" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic">B</text>
    <g class="tfs-brace tfs-b3" stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round">
      <line x1="90" y1="136" x2="450" y2="136" />
      <path d="M96 130 l-6 6 l6 6" fill="none" />
      <path d="M444 130 l6 6 l-6 6" fill="none" />
    </g>
    <text x="255" y="156" font-size="20" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic">h</text>
    <text x="268" y="160" font-size="13" fill="var(--c-accent-2)" font-family="KaTeX_Math" font-style="italic">C</text>
  </svg>
</template>

<style scoped>
.tfs-sheen {
  animation: tfs-sheen 6.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.tfs-origin {
  transform-origin: center;
  transform-box: fill-box;
  animation: tfs-orbit 11s linear infinite;
}

.tfs-dot {
  transform-origin: center;
  transform-box: fill-box;
  animation: tfs-glow 4.2s ease-in-out infinite;
}

.tfs-d1 {
  animation-delay: 0.28s;
}

.tfs-d2 {
  animation-delay: 0.56s;
}

.tfs-d3 {
  animation-delay: 0.84s;
}

.tfs-d4 {
  animation-delay: 1.12s;
}

.tfs-brace {
  animation: tfs-breathe 4.2s ease-in-out infinite;
}

.tfs-b2 {
  animation-delay: 0.55s;
}

.tfs-b3 {
  animation-delay: 1.1s;
}

@keyframes tfs-sheen {
  0%,
  14% {
    transform: translateX(0) skewX(-24deg);
  }

  68%,
  100% {
    transform: translateX(1000px) skewX(-24deg);
  }
}

@keyframes tfs-orbit {
  to {
    transform: rotate(360deg);
  }
}

@keyframes tfs-glow {
  0%,
  100% {
    filter: drop-shadow(0 0 0 rgb(226 168 70 / 0%));
  }

  42% {
    filter: drop-shadow(0 0 4.5px rgb(253 230 138 / 80%));
  }
}

@keyframes tfs-breathe {
  0%,
  100% {
    opacity: 0.78;
  }

  50% {
    opacity: 1;
    filter: drop-shadow(0 0 3px currentcolor);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tfs-sheen,
  .tfs-origin,
  .tfs-dot,
  .tfs-brace {
    animation: none;
  }
}
</style>
