<!-- 1.3 第 2 页：伽尔顿板（单个小球是偶然的，大量小球的分布有规律） -->
<template>
  <svg viewBox="0 0 360 252" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="gb-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#12233f" />
        <stop offset="100%" stop-color="#08132a" />
      </linearGradient>
      <linearGradient id="gb-funnel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2e8f0" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.06" />
      </linearGradient>
      <radialGradient id="gb-peg" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="60%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#8a5a12" />
      </radialGradient>
      <radialGradient id="gb-ball-a" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#b87516" />
      </radialGradient>
      <radialGradient id="gb-ball-b" cx="34%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#bfdbfe" />
        <stop offset="55%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient id="gb-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="7" y="5" width="346" height="222" rx="20" fill="url(#gb-bg)" stroke="var(--c-border)" stroke-width="1.2" />
    <path d="M148 10 H212 L198 32 H162 Z" fill="url(#gb-funnel)" stroke="var(--c-text-dim)" stroke-width="2" stroke-linejoin="round" />
    <line x1="132" y1="162" x2="228" y2="162" stroke="var(--c-text-dim)" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="2 4" />
    <g fill="var(--c-neutral-50)" fill-opacity="0.03">
      <rect v-for="(count, bin) in counts" :key="`tint-${bin}`" :x="80 + bin * 40" y="168" width="40" height="56" />
    </g>
    <circle v-for="(peg, index) in pegs" :key="`peg-${index}`" :cx="peg.x" :cy="peg.y" r="3.2" fill="url(#gb-peg)" />
    <circle v-for="(peg, index) in pegs" :key="`peg-hi-${index}`" :cx="peg.x - 1" :cy="peg.y - 1" r="1" fill="#fff7d6" opacity="0.5" />
    <line x1="78" y1="224" x2="322" y2="224" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.9" />
    <line
      v-for="divider in dividers"
      :key="`div-${divider}`"
      :x1="divider"
      y1="168"
      :x2="divider"
      y2="224"
      stroke="var(--c-text-dim)"
      stroke-width="1.6"
      opacity="0.7"
    />
    <template v-if="step === 0">
      <path
        d="M180 34 L166 62 L194 86 L178 110 L200 134 L188 158 L196 176"
        fill="none"
        stroke="var(--c-accent)"
        stroke-opacity="0.75"
        stroke-width="1.6"
        stroke-dasharray="5 5"
      />
      <circle cx="196" cy="196" r="18" fill="url(#gb-glow)" />
      <circle cx="196" cy="196" r="6.5" fill="url(#gb-ball-a)" />
      <text x="196" y="246" font-size="14" text-anchor="middle" fill="var(--c-text-dim)">一个球：落在哪个槽是偶然的</text>
    </template>
    <template v-else>
      <template v-for="(ball, index) in balls" :key="`ball-${index}`">
        <circle :cx="ball.x" :cy="ball.y" r="4.1" :fill="ball.fill" />
        <circle :cx="ball.x - 1.2" :cy="ball.y - 1.4" r="1.1" fill="#fff7d6" opacity="0.5" />
      </template>
      <text x="200" y="246" font-size="14" text-anchor="middle" fill="var(--c-text-dim)">大量球：中间多，两头少</text>
    </template>
    <text x="318" y="164" font-size="13" text-anchor="end" fill="var(--c-text-mute)">狭槽（等宽）</text>
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const pegs: { x: number; y: number }[] = [];
for (let row = 0; row < 5; row += 1) {
  const count = row + 3;
  const spacing = 30;
  const startX = 180 - ((count - 1) * spacing) / 2;
  for (let index = 0; index < count; index += 1) pegs.push({ x: startX + index * spacing, y: 50 + row * 24 });
}

const dividers = computed(() => [80, 120, 160, 200, 240, 280, 320]);

const counts = [4, 12, 20, 18, 10, 4];
const balls: { x: number; y: number; fill: string }[] = [];
counts.forEach((count, bin) => {
  const centerX = 100 + bin * 40;
  for (let index = 0; index < count; index += 1) {
    const row = Math.floor(index / 4);
    const col = index % 4;
    balls.push({
      x: centerX - 13 + col * 9,
      y: 216 - row * 9,
      fill: bin % 2 === 0 ? "url(#gb-ball-a)" : "url(#gb-ball-b)",
    });
  }
});
</script>
