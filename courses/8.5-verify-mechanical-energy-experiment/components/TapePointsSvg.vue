<template>
  <!-- 第 9 页：A、B、C 三个连续计数点，A 到 C 的距离 h_C − h_A 与历时 2T -->
  <svg width="900" height="170" viewBox="0 0 900 170" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="纸带上的 A、B、C 三个连续计数点；双向箭头标出 A 到 C 的距离 hC 减 hA，下方时间轴显示 A、B、C 对应时刻 0、T、2T。">
    <defs>
      <linearGradient id="tps-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" stop-opacity="0.5" />
        <stop offset="0.12" stop-color="var(--c-neutral-700)" stop-opacity="0.9" />
        <stop offset="0.55" stop-color="var(--c-surface-solid)" />
        <stop offset="1" stop-color="var(--c-bg-soft)" />
      </linearGradient>
      <linearGradient id="tps-edge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.2" />
        <stop offset="0.42" stop-color="var(--c-accent)" stop-opacity="0.75" />
        <stop offset="0.72" stop-color="var(--c-bg-soft)" stop-opacity="0.92" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.75" />
      </linearGradient>
      <radialGradient id="tps-dot" cx="0.36" cy="0.32" r="0.8">
        <stop offset="0" stop-color="var(--c-text)" />
        <stop offset="0.4" stop-color="var(--c-neutral-200)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <filter id="tps-soft" x="-30%" y="-180%" width="160%" height="460%"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <rect x="64" y="36" width="780" height="42" rx="10" fill="var(--c-bg-soft)" opacity="0.75" filter="url(#tps-soft)" />
    <rect x="60" y="30" width="780" height="42" rx="8" fill="url(#tps-paper)" stroke="var(--c-neutral-500)" stroke-width="2.2" />
    <rect x="63" y="33" width="774" height="36" rx="6" fill="none" stroke="url(#tps-edge)" stroke-width="1.1" opacity="0.8" />
    <line x1="72" y1="34" x2="828" y2="34" stroke="var(--c-text)" stroke-width="1.1" opacity="0.22" />
    <line x1="70" y1="62" x2="830" y2="62" stroke="var(--c-bg-soft)" stroke-width="1.5" opacity="0.8" />
    <g fill="var(--c-bg-soft)" opacity="0.78">
      <circle cx="82" cy="38" r="1.7" /><circle cx="152" cy="38" r="1.7" /><circle cx="222" cy="38" r="1.7" /><circle cx="292" cy="38" r="1.7" /><circle cx="362" cy="38" r="1.7" /><circle cx="432" cy="38" r="1.7" /><circle cx="502" cy="38" r="1.7" /><circle cx="572" cy="38" r="1.7" /><circle cx="642" cy="38" r="1.7" /><circle cx="712" cy="38" r="1.7" /><circle cx="782" cy="38" r="1.7" />
      <circle cx="82" cy="64" r="1.7" /><circle cx="152" cy="64" r="1.7" /><circle cx="222" cy="64" r="1.7" /><circle cx="292" cy="64" r="1.7" /><circle cx="362" cy="64" r="1.7" /><circle cx="432" cy="64" r="1.7" /><circle cx="502" cy="64" r="1.7" /><circle cx="572" cy="64" r="1.7" /><circle cx="642" cy="64" r="1.7" /><circle cx="712" cy="64" r="1.7" /><circle cx="782" cy="64" r="1.7" />
    </g>
    <g stroke="url(#tps-edge)" stroke-width="1.3" stroke-dasharray="4 5" opacity="0.55">
      <line x1="180" y1="72" x2="180" y2="142" /><line x1="400" y1="72" x2="400" y2="142" /><line x1="650" y1="72" x2="650" y2="142" />
    </g>
    <g fill="url(#tps-dot)" stroke="var(--c-text-dim)" stroke-width="1.1">
      <circle cx="180" cy="51" r="7.2" /><circle cx="400" cy="51" r="7.2" /><circle cx="650" cy="51" r="7.2" />
    </g>
    <g fill="var(--c-bg-soft)" opacity="0.85">
      <circle cx="178" cy="49" r="2.3" /><circle cx="398" cy="49" r="2.3" /><circle cx="648" cy="49" r="2.3" />
    </g>
    <g font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      <text x="180" y="22">A</text><text x="400" y="22">B</text><text x="650" y="22">C</text>
    </g>
    <line x1="180" y1="86" x2="650" y2="86" stroke="var(--c-ok)" stroke-width="7" opacity="0.16" stroke-linecap="round" />
    <g stroke="var(--c-ok)" stroke-width="2" stroke-linecap="round">
      <line x1="180" y1="86" x2="650" y2="86" />
      <path d="M186 80 l-6 6 l6 6" fill="none" /><path d="M644 80 l6 6 l-6 6" fill="none" />
      <line x1="180" y1="79" x2="180" y2="93" stroke-width="1.2" opacity="0.65" /><line x1="650" y1="79" x2="650" y2="93" stroke-width="1.2" opacity="0.65" />
    </g>
    <text x="380" y="108" font-size="20" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic">h</text>
    <text x="393" y="112" font-size="13" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic">C</text>
    <text x="407" y="108" font-size="20" fill="var(--c-ok)" font-family="KaTeX_Main">−</text>
    <text x="423" y="108" font-size="20" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic">h</text>
    <text x="436" y="112" font-size="13" fill="var(--c-ok)" font-family="KaTeX_Math" font-style="italic">A</text>
    <rect x="170" y="120" width="490" height="20" rx="8" fill="var(--c-bg-soft)" opacity="0.62" stroke="var(--c-neutral-500)" stroke-width="1" />
    <line x1="180" y1="129" x2="650" y2="129" stroke="var(--c-accent)" stroke-width="2" opacity="0.85" stroke-linecap="round" />
    <g fill="var(--c-bg)" stroke="var(--c-accent)" stroke-width="1.8">
      <circle cx="180" cy="129" r="3.5" /><circle cx="400" cy="129" r="3.5" /><circle cx="650" cy="129" r="3.5" />
    </g>
    <g font-size="18" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" text-anchor="middle">
      <text x="180" y="154">0</text><text x="400" y="154">T</text><text x="650" y="154">2T</text>
    </g>
  </svg>
</template>
