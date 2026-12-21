<template>
  <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="挡板 M、N 之间留缝，左边的水波通过缝后，P 点在挡板右上方">
    <defs>
      <clipPath id="sb-right">
        <rect x="197" y="116" width="108" height="32" />
      </clipPath>
    </defs>
    <g stroke="#7dd3fc" stroke-width="2.4" opacity="0.55">
      <line x1="40" y1="26" x2="40" y2="236" />
      <line x1="66" y1="26" x2="66" y2="236" />
      <line x1="92" y1="26" x2="92" y2="236" />
      <line x1="118" y1="26" x2="118" y2="236" />
      <line x1="144" y1="26" x2="144" y2="236" />
    </g>
    <g clip-path="url(#sb-right)" stroke="#7dd3fc" stroke-width="2.4" opacity="0.5">
      <line x1="204" y1="116" x2="204" y2="148" />
      <line x1="230" y1="116" x2="230" y2="148" />
      <line x1="256" y1="116" x2="256" y2="148" />
      <line x1="282" y1="116" x2="282" y2="148" />
    </g>
    <rect x="172" y="20" width="14" height="88" rx="3" fill="#95a9c3" />
    <rect x="172" y="148" width="14" height="88" rx="3" fill="#95a9c3" />
    <text x="198" y="52" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">M</text>
    <text x="198" y="222" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">N</text>
    <circle cx="338" cy="70" r="5" fill="#f87171" />
    <text x="350" y="77" fill="#fca5a5" font-family="KaTeX_Math" font-style="italic" font-size="24">P</text>
    <text x="58" y="22" fill="var(--c-text-dim)" font-size="17" font-family="system-ui, sans-serif">水波</text>
  </svg>
</template>
