<!-- 4.5 光的衍射：衍射光栅——许多等宽等距的狭缝使屏上条纹更窄、更亮 -->
<template>
  <svg
    class="grating-svg"
    viewBox="0 0 880 288"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="平行光通过有许多等宽等距狭缝的光栅，在屏上形成窄而亮的条纹"
  >
    <defs>
      <linearGradient id="df-gr-plate" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.48" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="df-gr-screen" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#172033" />
        <stop offset="0.55" stop-color="#0b1222" />
        <stop offset="1" stop-color="#101a2e" />
      </linearGradient>
      <linearGradient id="df-gr-fan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.19" />
        <stop offset="0.6" stop-color="#60a5fa" stop-opacity="0.055" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.015" />
      </linearGradient>
      <filter id="df-gr-fringe" x="-160%" y="-30%" width="420%" height="160%">
        <feGaussianBlur stdDeviation="4.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g fill="none" stroke-linecap="round">
      <g opacity="0.12" stroke="var(--c-accent-2)" stroke-width="9">
        <line v-for="y in waveY" :key="'wg' + y" x1="22" :y1="y" x2="174" :y2="y" />
      </g>
      <line v-for="y in waveY" :key="'w' + y" x1="22" :y1="y" x2="174" :y2="y" stroke="var(--c-accent-2)" stroke-width="1.8" opacity="0.36" />
      <rect x="190" y="28" width="88" height="220" rx="6" fill="url(#df-gr-plate)" stroke="#cbd5e1" stroke-width="1.5" />
      <line x1="198" y1="34" x2="270" y2="34" stroke="#f8fafc" stroke-width="1.5" opacity="0.4" />
      <rect v-for="x in slitX" :key="'s' + x" :x="x" y="40" width="4.5" height="196" rx="2" fill="var(--c-accent)" opacity="0.95" />
      <polygon points="278,60 730,52 730,226 278,216" fill="url(#df-gr-fan)" />
      <line x1="278" y1="60" x2="730" y2="52" stroke="var(--c-accent)" stroke-width="1.5" opacity="0.38" />
      <line x1="278" y1="216" x2="730" y2="226" stroke="var(--c-accent)" stroke-width="1.5" opacity="0.38" />
      <rect x="730" y="28" width="124" height="220" rx="6" fill="url(#df-gr-screen)" stroke="var(--c-border)" stroke-width="1.4" />
      <rect x="738" y="36" width="108" height="204" rx="4" fill="none" stroke="#e2a846" stroke-width="1" opacity="0.2" />
      <g filter="url(#df-gr-fringe)">
        <rect v-for="b in brightX" :key="'b' + b.x" :x="b.x" y="58" width="8" height="160" rx="3" fill="#fbbf24" :opacity="b.o" />
      </g>
      <rect v-for="b in brightX" :key="'bc' + b.x" :x="b.x + 2.2" y="66" width="2.4" height="144" rx="1.2" fill="#fff3c4" :opacity="b.o * 0.62" />
      <line x1="20" y1="266" x2="860" y2="266" stroke="var(--c-border)" stroke-width="1" opacity="0.28" />
      <text
        x="234"
        y="282"
        fill="var(--c-text-dim)"
        font-family="'Noto Sans SC', 'PingFang SC', sans-serif"
        font-size="22"
        font-weight="600"
        text-anchor="middle"
      >
        光栅
      </text>
      <text
        x="792"
        y="282"
        fill="var(--c-text-dim)"
        font-family="'Noto Sans SC', 'PingFang SC', sans-serif"
        font-size="22"
        font-weight="600"
        text-anchor="middle"
      >
        屏
      </text>
      <text x="22" y="20" fill="var(--c-text-mute)" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="21">平行光</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const waveY = [52, 80, 108, 136, 164, 192, 220];
const slitX = [202, 210, 218, 226, 234, 242, 250, 258, 266];
const brightX = [
  { x: 748, o: 0.62 },
  { x: 770, o: 0.84 },
  { x: 792, o: 1 },
  { x: 814, o: 0.84 },
  { x: 836, o: 0.62 },
];
</script>

<style scoped>
.grating-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
