<script setup lang="ts">
// 食盐、松香、明矾、石英、雪花的外形对比
type Shape = "salt" | "rosin" | "alum" | "quartz" | "snowflake";

const { parts = ["salt", "rosin"] } = defineProps<{ parts?: Shape[] }>();

const labels: Record<Shape, string> = {
  salt: "食盐（立方体）",
  rosin: "松香（无规则）",
  alum: "明矾（八面体）",
  quartz: "石英（六棱柱）",
  snowflake: "雪花（六角）",
};

const slotWidth = 190;
const width = parts.length * slotWidth;
</script>

<template>
  <svg :viewBox="`0 0 ${width} 220`" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="cs-salt-top" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff7d6" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0.78" />
      </linearGradient>
      <linearGradient id="cs-salt-left" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d9a441" stop-opacity="0.62" />
        <stop offset="100%" stop-color="#7a4a10" stop-opacity="0.48" />
      </linearGradient>
      <linearGradient id="cs-salt-right" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f3c870" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#b67720" stop-opacity="0.5" />
      </linearGradient>
      <radialGradient id="cs-rosin" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#f2c46b" stop-opacity="0.52" />
        <stop offset="60%" stop-color="#b5761f" stop-opacity="0.34" />
        <stop offset="100%" stop-color="#7a4a10" stop-opacity="0.35" />
      </radialGradient>
      <linearGradient id="cs-alum-a" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="cs-alum-b" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#dbeafe" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="cs-quartz" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.48" />
        <stop offset="60%" stop-color="#3b82f6" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.18" />
      </linearGradient>
      <radialGradient id="cs-snow-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#93c5fd" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="cs-floor" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.5" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g v-for="(p, i) in parts" :key="p" :transform="`translate(${i * slotWidth + slotWidth / 2} 100)`">
      <ellipse v-if="p !== 'snowflake'" cx="0" cy="54" rx="42" ry="8" fill="url(#cs-floor)" />
      <template v-if="p === 'salt'">
        <polygon points="-30,-30 0,-46 30,-30 0,-14" fill="url(#cs-salt-top)" />
        <polygon points="-30,-30 0,-14 0,42 -30,26" fill="url(#cs-salt-left)" />
        <polygon points="30,-30 0,-14 0,42 30,26" fill="url(#cs-salt-right)" />
        <path
          d="M -30 -30 L 0 -46 L 30 -30 L 30 26 L 0 42 L -30 26 Z M -30 -30 L 0 -14 L 30 -30 M 0 -14 L 0 42"
          fill="none"
          stroke="var(--c-accent)"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <path d="M -30 26 L 0 10 L 30 26 M 0 10 L 0 -14" fill="none" stroke="var(--c-accent)" stroke-width="1" stroke-dasharray="4 4" opacity="0.45" />
        <path d="M -21 -34 L 0 -43 L 18 -35" fill="none" stroke="rgba(255, 255, 255, 0.5)" stroke-width="1.4" stroke-linecap="round" />
      </template>
      <template v-else-if="p === 'rosin'">
        <path
          d="M -46 -14 C -52 10 -34 38 -4 42 C 24 46 46 30 48 6 C 50 -22 28 -40 0 -42 C -28 -44 -40 -34 -46 -14 Z"
          fill="url(#cs-rosin)"
          stroke="var(--c-text-dim)"
          stroke-width="2"
        />
        <path d="M -22 -18 C -12 -8 6 -12 14 -2 M -8 14 C 2 22 14 20 24 12" fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.5" />
        <path d="M -25 -27 C -15 -34 2 -36 14 -30" fill="none" stroke="rgba(255, 255, 255, 0.25)" stroke-width="2" stroke-linecap="round" />
      </template>
      <template v-else-if="p === 'alum'">
        <polygon points="0,-52 44,0 0,0" fill="url(#cs-alum-a)" />
        <polygon points="0,-52 -44,0 0,0" fill="url(#cs-alum-b)" />
        <polygon points="-44,0 0,0 0,52" fill="url(#cs-alum-a)" />
        <polygon points="44,0 0,0 0,52" fill="url(#cs-alum-b)" />
        <path d="M 0 -52 L 44 0 L 0 52 L -44 0 Z M 0 -52 L 0 52 M -44 0 L 44 0" stroke="var(--c-sky)" stroke-width="2" stroke-linejoin="round" fill="none" />
        <path d="M -22 -26 L 22 26 M 22 -26 L -22 26" stroke="var(--c-sky)" stroke-width="0.9" stroke-dasharray="4 4" opacity="0.45" />
        <path d="M 0 -48 L 0 0" stroke="rgba(255, 255, 255, 0.45)" stroke-width="1.4" />
      </template>
      <template v-else-if="p === 'quartz'">
        <path
          d="M 0 -60 L 30 -44 L 30 28 L 0 44 L -30 28 L -30 -44 Z"
          fill="url(#cs-quartz)"
          stroke="var(--c-sky)"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <polygon points="-30,-44 0,-60 30,-44 0,-28" fill="rgba(219, 234, 254, 0.22)" stroke="var(--c-sky)" stroke-width="1.2" />
        <path d="M -30 -30 L 0 -14 L 30 -30 M -30 18 L 0 34 L 30 18 M 0 -14 L 0 34" fill="none" stroke="var(--c-sky)" stroke-width="1.2" opacity="0.7" />
        <path d="M -30 -44 L -30 -30 M 30 -44 L 30 -30 M -30 28 L -30 18 M 30 28 L 30 18" fill="none" stroke="var(--c-sky)" stroke-width="1.2" opacity="0.7" />
        <path d="M -23 -29 L -12 -24" stroke="rgba(255, 255, 255, 0.5)" stroke-width="1.5" stroke-linecap="round" />
      </template>
      <template v-else>
        <circle cx="0" cy="0" r="34" fill="url(#cs-snow-glow)" />
        <g stroke="var(--c-sky)" stroke-width="2" stroke-linecap="round">
          <line x1="0" y1="-48" x2="0" y2="48" />
          <line x1="-42" y1="-24" x2="42" y2="24" />
          <line x1="-42" y1="24" x2="42" y2="-24" />
          <line x1="0" y1="-32" x2="-12" y2="-42" />
          <line x1="0" y1="-32" x2="12" y2="-42" />
          <line x1="0" y1="32" x2="-12" y2="42" />
          <line x1="0" y1="32" x2="12" y2="42" />
          <line x1="-28" y1="-16" x2="-38" y2="-10" />
          <line x1="-28" y1="16" x2="-38" y2="10" />
          <line x1="28" y1="-16" x2="38" y2="-10" />
          <line x1="28" y1="16" x2="38" y2="10" />
        </g>
        <circle cx="0" cy="0" r="2.6" fill="var(--c-sky)" />
      </template>
      <text y="86" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">{{ labels[p] }}</text>
    </g>
  </svg>
</template>
