<script setup lang="ts">
// 2.5 液体 P2：曲别针让水面鼓起、水黾停在水面、叶面露珠近球形。
</script>

<template>
  <svg viewBox="0 0 840 236" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="phenomena-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.46" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.16" />
      </linearGradient>
      <radialGradient id="phenomena-dew" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.9" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.36" />
      </radialGradient>
    </defs>

    <g>
      <path
        d="M60 64 L60 176 Q60 190 74 190 L226 190 Q240 190 240 176 L240 64"
        fill="none"
        stroke="var(--c-neutral-300)"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        d="M65 92 Q150 4 235 92 L235 176 Q235 185 226 185 L74 185 Q65 185 65 176 Z"
        fill="url(#phenomena-water)"
        stroke="var(--c-velocity)"
        stroke-width="2.2"
      />
      <path d="M65 92 Q150 4 235 92" fill="none" stroke="#93c5fd" stroke-width="2.6" opacity="0.9" />
      <g transform="rotate(-7 150 67)" fill="none" stroke="var(--c-neutral-50)" stroke-width="3" stroke-linecap="round">
        <rect x="112" y="55" width="76" height="22" rx="11" />
        <rect x="122" y="61" width="56" height="10" rx="5" stroke-width="2.2" />
      </g>
      <text x="150" y="222" text-anchor="middle" font-size="18" fill="var(--c-text)">水面鼓起，曲别针不沉</text>
    </g>

    <g>
      <path
        d="M308 160 Q326 155 342 157 Q352 168 362 158 Q380 154 396 158 Q414 170 430 157 Q448 154 464 158 Q484 172 498 158 Q514 155 532 160 L532 188 L308 188 Z"
        fill="url(#phenomena-water)"
        stroke="var(--c-velocity)"
        stroke-width="2.2"
      />
      <g fill="none" stroke="var(--c-neutral-200)" stroke-width="2.6" stroke-linecap="round">
        <path d="M404 130 L378 138 L350 148 L351 158" />
        <path d="M414 133 L400 150 L368 149 L360 158" />
        <path d="M424 133 L442 142 L470 148 L482 158" />
        <path d="M434 130 L462 138 L496 147 L497 158" />
      </g>
      <ellipse cx="420" cy="128" rx="27" ry="8" fill="var(--c-neutral-700)" stroke="var(--c-neutral-300)" stroke-width="1.6" transform="rotate(-5 420 128)" />
      <circle cx="392" cy="124" r="7" fill="var(--c-neutral-700)" stroke="var(--c-neutral-300)" stroke-width="1.4" />
      <circle cx="350" cy="157" r="3" fill="#93c5fd" />
      <circle cx="482" cy="157" r="3" fill="#93c5fd" />
      <text x="420" y="222" text-anchor="middle" font-size="18" fill="var(--c-text)">水黾停在水面上</text>
    </g>

    <g>
      <path
        d="M560 146 Q594 116 654 112 Q718 110 752 132 Q718 166 652 172 Q596 172 560 146 Z"
        fill="rgb(74 222 128 / 0.22)"
        stroke="#4ade80"
        stroke-width="2.4"
      />
      <path d="M572 148 Q620 144 648 138" fill="none" stroke="#4ade80" stroke-width="1.6" opacity="0.75" />
      <path d="M630 164 Q674 142 734 134" fill="none" stroke="#4ade80" stroke-width="1.2" opacity="0.45" />
      <circle cx="654" cy="112" r="27" fill="url(#phenomena-dew)" stroke="#93c5fd" stroke-width="2.2" />
      <ellipse cx="644" cy="101" rx="8" ry="4" fill="#fff" opacity="0.65" transform="rotate(-28 644 101)" />
      <text x="666" y="222" text-anchor="middle" font-size="18" fill="var(--c-text)">叶面露珠接近球形</text>
    </g>
  </svg>
</template>
