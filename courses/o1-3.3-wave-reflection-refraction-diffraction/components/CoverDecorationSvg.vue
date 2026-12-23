<template>
  <svg viewBox="0 0 320 200" width="320" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="cover-wave-right">
        <rect x="190" y="0" width="130" height="200" />
      </clipPath>
      <filter id="cc-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="320" height="200">
        <feGaussianBlur stdDeviation="3.6" />
      </filter>
      <linearGradient
        id="cc-deep"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="44"
        x2="0"
        y2="156"
      >
        <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.95" />
        <stop offset="52%" stop-color="#60a5fa" stop-opacity="0.82" />
        <stop offset="100%" stop-color="#2563eb" stop-opacity="0.35" />
      </linearGradient>
      <radialGradient
        id="cc-gold"
        gradientUnits="userSpaceOnUse"
        cx="190"
        cy="100"
        r="116"
      >
        <stop offset="0%" stop-color="#fff0b8" stop-opacity="1" />
        <stop offset="52%" stop-color="#e2a846" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#a66a1f" stop-opacity="0.4" />
      </radialGradient>
      <radialGradient id="cc-halo-blue">
        <stop offset="0%" stop-color="#bfdbfe" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="cc-halo-gold">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.6" />
        <stop offset="100%" stop-color="#d97706" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="cc-slit" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="50%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
    </defs>
    <g
      stroke="#60a5fa"
      stroke-width="7"
      stroke-linecap="round"
      opacity="0.16"
      filter="url(#cc-glow)"
    >
      <line x1="42" y1="44" x2="42" y2="156" />
      <line x1="72" y1="44" x2="72" y2="156" />
      <line x1="102" y1="44" x2="102" y2="156" />
      <line x1="132" y1="44" x2="132" y2="156" />
      <line x1="162" y1="44" x2="162" y2="156" />
    </g>
    <g stroke="url(#cc-deep)" stroke-width="1.8" stroke-linecap="round" opacity="0.82">
      <line x1="42" y1="44" x2="42" y2="156" />
      <line x1="72" y1="44" x2="72" y2="156" />
      <line x1="102" y1="44" x2="102" y2="156" />
      <line x1="132" y1="44" x2="132" y2="156" />
      <line x1="162" y1="44" x2="162" y2="156" />
    </g>
    <circle cx="30" cy="100" r="18" fill="url(#cc-halo-blue)" />
    <circle cx="30" cy="100" r="4" fill="var(--c-accent)" />
    <rect x="186" y="18" width="8" height="62" rx="2" fill="url(#cc-slit)" />
    <rect x="186" y="120" width="8" height="62" rx="2" fill="url(#cc-slit)" />
    <g clip-path="url(#cover-wave-right)">
      <g
        fill="none"
        stroke="#e2a846"
        stroke-width="7"
        opacity="0.24"
        filter="url(#cc-glow)"
      >
        <path d="M 190 52 A 48 48 0 0 1 238 100" />
        <path d="M 190 52 A 48 48 0 0 0 190 148" />
        <path d="M 190 28 A 72 72 0 0 1 262 100" />
        <path d="M 190 28 A 72 72 0 0 0 190 172" />
        <path d="M 190 4 A 96 96 0 0 1 286 100" />
        <path d="M 190 4 A 96 96 0 0 0 190 196" />
      </g>
      <g
        fill="none"
        stroke="url(#cc-gold)"
        stroke-width="1.8"
        stroke-linecap="round"
        opacity="0.9"
      >
        <path d="M 190 52 A 48 48 0 0 1 238 100" />
        <path d="M 190 52 A 48 48 0 0 0 190 148" />
        <path d="M 190 28 A 72 72 0 0 1 262 100" />
        <path d="M 190 28 A 72 72 0 0 0 190 172" />
        <path d="M 190 4 A 96 96 0 0 1 286 100" />
        <path d="M 190 4 A 96 96 0 0 0 190 196" />
      </g>
    </g>
    <circle cx="190" cy="100" r="20" fill="url(#cc-halo-gold)" />
    <circle cx="190" cy="100" r="4" fill="var(--c-physics)" />
    <line x1="18" y1="180" x2="302" y2="180" stroke="var(--c-neutral-600)" stroke-width="1" opacity="0.6" />
  </svg>
</template>
