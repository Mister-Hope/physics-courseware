<!-- 4.5 衍射条件：声波绕门与可见光过宽缝对比；宽缝波前平直，窄缝波前绕向缝后 -->
<template>
  <svg class="dfc-svg" viewBox="0 0 900 274" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="声波绕门与可见光通过宽缝的对比示意">
    <defs>
      <filter id="dfc-bloom" x="-12%" y="-12%" width="124%" height="124%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <linearGradient id="dfc-wide-wave" x1="0" y1="72" x2="0" y2="226" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.22" />
        <stop offset="0.5" stop-color="var(--c-accent-2)" stop-opacity="1" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.22" />
      </linearGradient>
      <linearGradient id="dfc-narrow-wave" x1="0" y1="72" x2="0" y2="226" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.2" />
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="1" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.2" />
      </linearGradient>
      <radialGradient id="dfc-wide-door-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.3" />
        <stop offset="0.55" stop-color="var(--c-accent-2)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="dfc-narrow-door-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.32" />
        <stop offset="0.55" stop-color="var(--c-accent)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <clipPath id="dfc-wide-clip">
        <rect x="19" y="19" width="422" height="234" rx="10" />
      </clipPath>
      <clipPath id="dfc-narrow-clip">
        <rect x="459" y="19" width="422" height="234" rx="10" />
      </clipPath>
    </defs>
    <g fill="var(--c-neutral-900)" stroke="var(--c-border)" stroke-width="1.4">
      <rect x="17" y="17" width="426" height="238" rx="12" />
      <rect x="457" y="17" width="426" height="238" rx="12" />
    </g>
    <g clip-path="url(#dfc-wide-clip)" fill="none" stroke-linecap="round">
      <circle cx="226" cy="150" r="72" fill="url(#dfc-wide-door-glow)" stroke="none" />
      <g filter="url(#dfc-bloom)" opacity="0.6">
        <line v-for="x in wideIncoming" :key="'wig' + x" :x1="x" y1="72" :x2="x" y2="226" stroke="var(--c-accent-2)" stroke-width="7" opacity="0.4" />
        <line v-for="x in wideOutgoing" :key="'wog' + x" :x1="x" y1="121" :x2="x" y2="179" stroke="var(--c-accent-2)" stroke-width="7" opacity="0.45" />
      </g>
      <line v-for="x in wideIncoming" :key="'wi' + x" :x1="x" y1="72" :x2="x" y2="226" stroke="url(#dfc-wide-wave)" stroke-width="3.2" opacity="0.85" />
      <line v-for="x in wideOutgoing" :key="'wo' + x" :x1="x" y1="121" :x2="x" y2="179" stroke="url(#dfc-wide-wave)" stroke-width="3.2" opacity="0.95" />
      <g stroke="var(--c-neutral-300)" stroke-width="5.5">
        <line x1="226" y1="68" x2="226" y2="117" />
        <line x1="226" y1="183" x2="226" y2="232" />
      </g>
      <path d="M 240 150 H 406" stroke="var(--c-accent-2)" stroke-width="1.6" opacity="0.5" stroke-dasharray="5 8" />
    </g>
    <g clip-path="url(#dfc-narrow-clip)" fill="none" stroke-linecap="round">
      <circle cx="696" cy="150" r="86" fill="url(#dfc-narrow-door-glow)" stroke="none" />
      <g filter="url(#dfc-bloom)" opacity="0.6">
        <line v-for="x in narrowIncoming" :key="'nig' + x" :x1="x" y1="72" :x2="x" y2="226" stroke="var(--c-accent)" stroke-width="7" opacity="0.36" />
        <path v-for="(r, i) in arcs" :key="'ag' + r" :d="arcPath(r)" stroke="var(--c-accent)" :stroke-width="i < 3 ? 7 : 6" :opacity="i < 3 ? 0.48 : 0.32" />
      </g>
      <line v-for="x in narrowIncoming" :key="'ni' + x" :x1="x" y1="72" :x2="x" y2="226" stroke="url(#dfc-narrow-wave)" stroke-width="3.2" opacity="0.85" />
      <path v-for="(r, i) in arcs" :key="'a' + r" :d="arcPath(r)" stroke="var(--c-accent)" :stroke-width="i < 3 ? 3.2 : 2.6" :opacity="i < 3 ? 0.95 : 0.72" />
      <g stroke="var(--c-neutral-300)" stroke-width="5.5">
        <line x1="696" y1="68" x2="696" y2="139" />
        <line x1="696" y1="161" x2="696" y2="232" />
      </g>
      <path d="M 705 150 H 842" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.48" stroke-dasharray="5 8" />
    </g>
    <g fill="var(--c-neutral-900)" opacity="0.9">
      <rect x="27" y="216" width="362" height="31" rx="8" />
      <rect x="467" y="216" width="362" height="31" rx="8" />
    </g>
    <g font-family="'Noto Sans SC', 'PingFang SC', sans-serif" fill="var(--c-text)">
      <text x="37" y="51" font-size="23" font-weight="700" fill="var(--c-accent-2)">
        声波绕门：<tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">λ</tspan> 与
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">a</tspan> 相近
      </text>
      <text x="37" y="239" font-size="20.5" fill="var(--c-text-dim)">
        波长约 <tspan font-family="KaTeX_Main" font-size="0.86em">1 m</tspan>，门宽约 <tspan font-family="KaTeX_Main" font-size="0.86em">1 m</tspan>
      </text>
      <text x="477" y="51" font-size="23" font-weight="700" fill="var(--c-accent)">
        可见光过宽缝：<tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">λ</tspan> ≪
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">a</tspan>
      </text>
      <text x="477" y="239" font-size="20.5" fill="var(--c-text-dim)">
        波长约 <tspan font-family="KaTeX_Main" font-size="0.86em">0.5 μm</tspan>，缝宽约 <tspan font-family="KaTeX_Main" font-size="0.86em">1 m</tspan>
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const wideIncoming = [52, 88, 124, 160, 196];
const wideOutgoing = [252, 288, 324, 360, 396];
const narrowIncoming = [494, 530, 566, 602, 638, 674];
const arcs = [28, 58, 90, 124, 158, 192];
const arcPath = (r: number): string => {
  const cx = 704;
  const cy = 150;
  const a = (-76 * Math.PI) / 180;
  const b = (76 * Math.PI) / 180;
  const x1 = cx + r * Math.cos(a);
  const y1 = cy + r * Math.sin(a);
  const x2 = cx + r * Math.cos(b);
  const y2 = cy + r * Math.sin(b);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};
</script>

<style scoped>
.dfc-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
