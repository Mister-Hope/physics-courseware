<script setup lang="ts">
/** 第 3 页：炮身反冲。after 显示射击后（炮弹右移、炮身左移），showArrows 时才叠加速度箭头。 */
const { after = false, showArrows = false } = defineProps<{
  after?: boolean;
  showArrows?: boolean;
}>();
</script>

<template>
  <svg viewBox="0 0 900 260" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="rc-barrel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f1f5f9" />
        <stop offset="0.42" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="rc-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.48" stop-color="#334155" />
        <stop offset="1" stop-color="#0f172a" />
      </linearGradient>
      <radialGradient id="rc-wheel" cx="36%" cy="30%" r="72%">
        <stop offset="0" stop-color="#cbd5e1" />
        <stop offset="0.45" stop-color="#475569" />
        <stop offset="1" stop-color="#0f172a" />
      </radialGradient>
      <radialGradient id="rc-shot" cx="32%" cy="28%" r="76%">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.38" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="rc-smoke" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#e2e8f0" stop-opacity="0.34" />
        <stop offset="1" stop-color="#e2e8f0" stop-opacity="0" />
      </radialGradient>
    </defs>
    <text x="22" y="32" font-size="25" fill="var(--c-text-dim)">{{ after ? "射击后" : "射击前" }}</text>
    <ellipse cx="420" cy="224" rx="140" ry="5" fill="#000" opacity="0.28" />
    <SurfaceHatch :from="{ x: 20, y: 230 }" :to="{ x: 880, y: 230 }" side="below" />
    <line x1="20" y1="230" x2="880" y2="230" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.55" />
    <g :transform="after ? 'translate(-58 0)' : 'translate(0 0)'">
      <line x1="510" y1="126" x2="630" y2="96" stroke="url(#rc-barrel)" stroke-width="30" stroke-linecap="round" />
      <line x1="516" y1="119" x2="620" y2="93" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.38" />
      <circle cx="630" cy="96" r="20" fill="var(--c-neutral-600)" stroke="var(--c-neutral-300)" stroke-width="2" />
      <rect x="310" y="132" width="220" height="58" rx="13" fill="url(#rc-body)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
      <path d="M 320 158 C 382 140 454 140 514 154" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.14" />
      <circle cx="356" cy="198" r="27" fill="url(#rc-wheel)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <circle cx="488" cy="198" r="27" fill="url(#rc-wheel)" stroke="var(--c-neutral-300)" stroke-width="2.4" />
      <circle cx="356" cy="198" r="9" fill="var(--c-neutral-500)" />
      <circle cx="488" cy="198" r="9" fill="var(--c-neutral-500)" />
      <circle cx="356" cy="198" r="14" fill="none" stroke="#94a3b8" stroke-width="2" opacity="0.55" />
      <circle cx="488" cy="198" r="14" fill="none" stroke="#94a3b8" stroke-width="2" opacity="0.55" />
      <circle cx="350" cy="190" r="3.4" fill="#fff" opacity="0.25" />
      <circle cx="482" cy="190" r="3.4" fill="#fff" opacity="0.25" />
      <text x="390" y="177" font-family="KaTeX_Math" font-style="italic" font-size="31" fill="var(--c-accent)">M</text>
    </g>
    <g v-if="after">
      <circle cx="598" cy="84" r="24" fill="url(#rc-smoke)" />
      <circle cx="574" cy="60" r="17" fill="url(#rc-smoke)" />
      <circle cx="612" cy="118" r="15" fill="url(#rc-smoke)" />
      <circle cx="636" cy="60" r="13" fill="url(#rc-smoke)" />
    </g>
    <circle :cx="after ? 782 : 636" :cy="after ? 84 : 96" r="20" fill="url(#rc-shot)" stroke="var(--c-border-glow)" stroke-width="1.4" />
    <circle :cx="(after ? 782 : 636) - 6" :cy="(after ? 84 : 96) - 6" r="6" fill="#fff" opacity="0.23" />
    <text :x="after ? 756 : 636" :y="after ? 48 : 63" font-family="KaTeX_Math" font-style="italic" font-size="29" fill="#bfdbfe" text-anchor="middle">
      m
    </text>
    <g v-if="showArrows && after">
      <CourseArrow :from="{ x: 242, y: 80 }" :to="{ x: 70, y: 80 }" stroke="var(--c-accent)" :stroke-width="4.4" :head-size="16" />
      <text x="156" y="64" font-family="KaTeX_Math" font-style="italic" font-size="30" fill="var(--c-accent)" text-anchor="middle">V</text>
      <CourseArrow :from="{ x: 812, y: 84 }" :to="{ x: 888, y: 84 }" stroke="var(--c-physics)" :stroke-width="4.4" :head-size="16" />
      <text x="847" y="64" font-family="KaTeX_Math" font-style="italic" font-size="30" fill="var(--c-physics)" text-anchor="middle">v</text>
    </g>
  </svg>
</template>
