<!-- 4.1 光的折射封面装饰：空气—水的界面，入射光线折射后偏折 -->
<template>
  <svg viewBox="0 0 320 200" width="320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="cover-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.22" />
        <stop offset="1" stop-color="#0c1122" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient id="cover-beam" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#f0b95a" />
      </linearGradient>
      <radialGradient id="cover-drop" cx="34%" cy="28%" r="75%">
        <stop offset="0" stop-color="#ffffff" />
        <stop offset="0.42" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
    </defs>
    <rect x="0" y="108" width="320" height="92" fill="url(#cover-water)" />
    <path d="M 0 114 q 16 -6 32 0 t 32 0 M 226 114 q 18 -6 36 0 t 36 0" fill="none" stroke="#5eead4" stroke-width="1.3" opacity="0.22" />
    <line x1="0" y1="108" x2="320" y2="108" stroke="var(--c-neutral-300)" stroke-width="1.4" opacity="0.55" />
    <line x1="190" y1="18" x2="190" y2="108" stroke="var(--c-text-mute)" stroke-width="1.1" stroke-dasharray="4 5" opacity="0.55" />
    <line x1="190" y1="108" x2="190" y2="192" stroke="var(--c-text-mute)" stroke-width="1.1" stroke-dasharray="4 5" opacity="0.55" />
    <path d="M 66 30 L 190 108 L 244 178" fill="none" stroke="#e2a846" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.12" />
    <path d="M 66 30 L 190 108" fill="none" stroke="url(#cover-beam)" stroke-width="2.4" stroke-linecap="round" />
    <path d="M 190 108 L 244 178" fill="none" stroke="#60a5fa" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="66" cy="30" r="12" fill="#e2a846" opacity="0.12" />
    <circle cx="190" cy="108" r="13" fill="#f8fafc" opacity="0.1" />
    <circle cx="244" cy="178" r="12" fill="#60a5fa" opacity="0.12" />
    <circle cx="66" cy="30" r="4.5" fill="#f5bd58" stroke="#fff3c4" stroke-width="1" />
    <circle cx="190" cy="108" r="4.5" fill="#e2e8f0" stroke="#ffffff" stroke-width="1" />
    <circle cx="244" cy="178" r="4.5" fill="#60a5fa" stroke="#dbeafe" stroke-width="1" />
    <path d="M 190 108 L 152 150 L 166 166 Z" fill="url(#cover-drop)" opacity="0.88" stroke="#dbeafe" stroke-width="0.8" />
    <circle cx="168" cy="156" r="2.2" fill="#ffffff" opacity="0.78" />
    <path d="M 28 134 q 14 -7 28 0 t 28 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1.2" opacity="0.45" />
    <path d="M 238 134 q 14 -7 28 0 t 28 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1.2" opacity="0.35" />
    <path d="M 34 166 q 18 -8 36 0 t 36 0" fill="none" stroke="var(--c-accent-2)" stroke-width="1" opacity="0.28" />
  </svg>
</template>
