<template>
  <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="挡板 M、N 之间留缝，左边的水波通过缝后，P 点在挡板右上方">
    <defs>
      <clipPath id="sb-right">
        <rect x="197" y="116" width="108" height="32" />
      </clipPath>
      <linearGradient id="sb-metal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4b617f" />
        <stop offset="0.42" stop-color="#cbd5e1" />
        <stop offset="0.68" stop-color="#8ea4bf" />
        <stop offset="1" stop-color="#3f536d" />
      </linearGradient>
      <linearGradient id="sb-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#38bdf8" stop-opacity="0.025" />
        <stop offset="0.5" stop-color="#38bdf8" stop-opacity="0.1" />
        <stop offset="1" stop-color="#0284c7" stop-opacity="0.025" />
      </linearGradient>
    </defs>
    <rect x="14" y="12" width="372" height="238" rx="18" fill="url(#sb-water)" stroke="#3b82f6" stroke-opacity="0.14" />
    <g stroke="#38bdf8" stroke-width="8" opacity="0.1">
      <line x1="40" y1="26" x2="40" y2="236" />
      <line x1="66" y1="26" x2="66" y2="236" />
      <line x1="92" y1="26" x2="92" y2="236" />
      <line x1="118" y1="26" x2="118" y2="236" />
      <line x1="144" y1="26" x2="144" y2="236" />
    </g>
    <g stroke="#7dd3fc" stroke-width="2.6" opacity="0.68">
      <line x1="40" y1="26" x2="40" y2="236" />
      <line x1="66" y1="26" x2="66" y2="236" />
      <line x1="92" y1="26" x2="92" y2="236" />
      <line x1="118" y1="26" x2="118" y2="236" />
      <line x1="144" y1="26" x2="144" y2="236" />
    </g>
    <g clip-path="url(#sb-right)" stroke="#7dd3fc" stroke-width="2.6" opacity="0.62">
      <line x1="204" y1="116" x2="204" y2="148" />
      <line x1="230" y1="116" x2="230" y2="148" />
      <line x1="256" y1="116" x2="256" y2="148" />
      <line x1="282" y1="116" x2="282" y2="148" />
    </g>
    <rect x="172" y="20" width="14" height="88" rx="4" fill="url(#sb-metal)" stroke="#dbeafe" stroke-width="1" />
    <rect x="172" y="148" width="14" height="88" rx="4" fill="url(#sb-metal)" stroke="#dbeafe" stroke-width="1" />
    <line x1="174.5" y1="26" x2="174.5" y2="102" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity="0.45" />
    <line x1="174.5" y1="154" x2="174.5" y2="230" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity="0.45" />
    <circle cx="179" cy="32" r="2.2" fill="#334155" stroke="#e2e8f0" stroke-width="0.8" />
    <circle cx="179" cy="96" r="2.2" fill="#334155" stroke="#e2e8f0" stroke-width="0.8" />
    <circle cx="179" cy="160" r="2.2" fill="#334155" stroke="#e2e8f0" stroke-width="0.8" />
    <circle cx="179" cy="224" r="2.2" fill="#334155" stroke="#e2e8f0" stroke-width="0.8" />
    <text x="198" y="52" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">M</text>
    <text x="198" y="222" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic" font-size="24">N</text>
    <circle cx="338" cy="70" r="15" fill="#f87171" opacity="0.1" />
    <circle cx="338" cy="70" r="6.2" fill="#f87171" stroke="#7f1d1d" stroke-width="1.4" />
    <circle cx="336.4" cy="68.4" r="1.8" fill="#fff" opacity="0.55" />
    <text x="350" y="77" fill="#fca5a5" font-family="KaTeX_Math" font-style="italic" font-size="24">P</text>
    <text x="58" y="22" fill="var(--c-text-dim)" font-size="17" font-family="system-ui, sans-serif">水波</text>
  </svg>
</template>
