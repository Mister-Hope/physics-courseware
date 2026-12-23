<!-- 第 2 页：烧瓶 + 橡胶塞 + 玻璃管 + 小水柱。heated 时水柱向外（右）移动，并留下虚线原位置 -->
<script setup lang="ts">
const { heated = false } = defineProps<{ heated?: boolean }>();

const gasDots = [
  { x: 190, y: 150, r: 3.1 },
  { x: 220, y: 140, r: 2.4 },
  { x: 244, y: 168, r: 2.8 },
  { x: 206, y: 186, r: 2.4 },
  { x: 232, y: 200, r: 3.2 },
  { x: 196, y: 214, r: 2.3 },
  { x: 252, y: 184, r: 2.2 },
  { x: 222, y: 216, r: 2.6 },
];
</script>

<template>
  <svg viewBox="0 0 440 280" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fl-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="rgb(148 163 184 / 24%)" />
        <stop offset="55%" stop-color="rgb(96 165 250 / 8%)" />
        <stop offset="100%" stop-color="rgb(148 163 184 / 14%)" />
      </linearGradient>
      <linearGradient id="fl-stopper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.62" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.25" />
      </linearGradient>
      <linearGradient id="fl-tube" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="rgb(148 163 184 / 24%)" />
        <stop offset="45%" stop-color="rgb(148 163 184 / 5%)" />
        <stop offset="100%" stop-color="rgb(148 163 184 / 20%)" />
      </linearGradient>
      <linearGradient id="fl-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.55" />
      </linearGradient>
      <radialGradient id="fl-warm" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-danger)" stop-opacity="0.32" />
        <stop offset="100%" stop-color="var(--c-danger)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="fl-mol" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 75%)" />
        <stop offset="45%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.55" />
      </radialGradient>
    </defs>

    <circle v-if="heated" cx="220" cy="212" r="88" fill="url(#fl-warm)" />
    <path
      d="M196 52 L196 112 C196 132 168 140 168 178 A52 52 0 0 0 272 178 C272 140 244 132 244 112 L244 52"
      fill="url(#fl-glass)"
      stroke="var(--c-text-dim)"
      stroke-width="2.2"
    />
    <path d="M177 174 C179 150 190 140 196 128" fill="none" stroke="rgb(255 255 255 / 28%)" stroke-width="2.4" stroke-linecap="round" />
    <path d="M178 192 A46 46 0 0 0 204 222" fill="none" stroke="rgb(255 255 255 / 14%)" stroke-width="2" stroke-linecap="round" />
    <circle v-for="(dot, i) in gasDots" :key="i" :cx="dot.x" :cy="dot.y" :r="dot.r" fill="url(#fl-mol)" opacity="0.88" />

    <path d="M184 30 Q220 24 256 30 L248 53 L192 53 Z" fill="url(#fl-stopper)" stroke="var(--c-accent)" stroke-width="1.3" />
    <rect x="196" y="36" width="228" height="16" rx="3" fill="url(#fl-tube)" stroke="var(--c-text-dim)" stroke-width="1.2" />
    <line x1="200" y1="40.5" x2="420" y2="40.5" stroke="rgb(255 255 255 / 18%)" stroke-width="1" stroke-linecap="round" />

    <line
      x1="330"
      y1="45"
      x2="354"
      y2="45"
      stroke="var(--c-velocity)"
      stroke-width="9"
      stroke-linecap="round"
      :visibility="heated ? 'visible' : 'hidden'"
      stroke-opacity=".28"
      stroke-dasharray="3 5"
    />
    <rect :x="heated ? 366 : 330" y="38.5" width="24" height="13" rx="6.5" fill="url(#fl-water)" />
    <rect :x="heated ? 371 : 335" y="41" width="8" height="2.6" rx="1.3" fill="rgb(255 255 255 / 35%)" />
    <g v-if="heated">
      <circle cx="390" cy="45" r="4" fill="none" stroke="var(--c-velocity)" stroke-width="1.4">
        <animate attributeName="r" values="4;14" dur="1.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="1.6s" repeatCount="indefinite" />
      </circle>
    </g>

    <g v-for="(x, i) in [188, 212, 236]" :key="i" fill="none" stroke="var(--c-danger)" stroke-width="2.2" stroke-opacity="0.55" stroke-linecap="round">
      <path :d="`M${x} 258 L${x + 8} 244 L${x + 16} 258`">
        <animate attributeName="opacity" values="0.25;0.85;0.25" :begin="`${i * 0.28}s`" :dur="`${1.8}s`" repeatCount="indefinite" />
      </path>
    </g>
    <text x="118" y="226" font-size="12" text-anchor="middle" fill="var(--c-text-dim)">烧瓶</text>
    <text x="300" y="24" font-size="12" text-anchor="middle" fill="var(--c-text-dim)">玻璃管</text>
    <text :x="heated ? 378 : 342" y="84" font-size="12" text-anchor="middle" fill="var(--c-velocity)">水柱</text>
    <text x="220" y="276" font-size="11" text-anchor="middle" fill="var(--c-danger)" fill-opacity=".8">手捂烧瓶</text>
  </svg>
</template>
