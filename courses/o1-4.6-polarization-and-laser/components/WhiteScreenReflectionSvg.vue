<!-- 第 6 页：偏振光射到白色光屏发生反射。点击后出现检偏检验：与反射光振动方向平行时亮，垂直时暗 -->
<template>
  <svg viewBox="0 0 880 276" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="pz-white-screen" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f1f5f9" stop-opacity="0.94" />
        <stop offset="100%" stop-color="#94a3b8" stop-opacity="0.78" />
      </linearGradient>
      <radialGradient id="pz-screen-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pz-white-hotspot" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.52" />
        <stop offset="0.5" stop-color="#e2a846" stop-opacity="0.16" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="pz-white-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.16" />
        <stop offset="0.35" stop-color="#ffffff" stop-opacity="0.03" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.2" />
      </linearGradient>
      <radialGradient id="pz-white-p-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.24" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <filter id="pz-white-bloom" x="-20%" y="-30%" width="140%" height="160%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
      <clipPath id="pz-white-screen-clip">
        <rect x="566" y="46" width="88" height="184" rx="13" />
      </clipPath>
    </defs>
    <circle cx="552" cy="164" r="86" fill="url(#pz-screen-glow)" />
    <rect x="566" y="46" width="88" height="184" rx="13" fill="url(#pz-white-screen)" stroke="var(--c-neutral-300)" stroke-width="2.6" />
    <g clip-path="url(#pz-white-screen-clip)" pointer-events="none">
      <rect x="566" y="46" width="88" height="184" fill="url(#pz-white-glass)" />
      <ellipse cx="566" cy="164" rx="26" ry="62" fill="url(#pz-white-hotspot)" />
      <line x1="580" y1="56" x2="642" y2="56" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.55" />
      <line x1="654" y1="60" x2="654" y2="216" stroke="#f8fafc" stroke-width="1.4" opacity="0.14" />
    </g>
    <rect x="566" y="46" width="88" height="184" rx="13" fill="none" stroke="#f8fafc" stroke-width="1" opacity="0.24" />
    <text x="610" y="253" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="var(--c-neutral-300)">白色光屏</text>
    <circle cx="98" cy="188" r="58" fill="url(#pz-white-p-aura)" />
    <g>
      <circle cx="98" cy="188" r="40" fill="var(--c-physics)" fill-opacity="0.08" stroke="var(--c-physics)" stroke-width="2.4" />
      <line x1="84" y1="188" x2="84" y2="158" stroke="var(--c-physics)" stroke-width="1.5" opacity="0.34" />
      <line x1="98" y1="188" x2="98" y2="152" stroke="var(--c-physics)" stroke-width="3.4" opacity="0.9" />
      <line x1="112" y1="188" x2="112" y2="158" stroke="var(--c-physics)" stroke-width="1.5" opacity="0.34" />
      <CourseArrow :from="{ x: 98, y: 188 }" :to="{ x: 98, y: 146 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 98, y: 188 }" :to="{ x: 98, y: 230 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <circle cx="98" cy="188" r="5" fill="var(--c-physics)" />
      <text x="98" y="33" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="var(--c-physics)">
        P 后：竖直偏振光
      </text>
    </g>
    <g filter="url(#pz-white-bloom)" opacity="0.6">
      <path :d="incomingWave" fill="none" stroke="var(--c-accent)" stroke-width="10" stroke-linecap="round" opacity="0.6" />
      <path :d="reflectedWave" fill="none" stroke="var(--c-accent)" stroke-width="10" stroke-linecap="round" opacity="0.6" />
    </g>
    <path :d="incomingWave" fill="none" stroke="var(--c-accent)" stroke-width="4" stroke-linecap="round" />
    <path :d="reflectedWave" fill="none" stroke="var(--c-accent)" stroke-width="4" stroke-linecap="round" />
    <text x="360" y="113" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" fill="var(--c-accent)">入射光</text>
    <text x="388" y="87" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" fill="var(--c-accent)">反射光</text>
    <g v-if="showTest">
      <rect x="677" y="42" width="195" height="216" rx="14" fill="var(--c-neutral-900)" fill-opacity="0.66" stroke="var(--c-border)" stroke-width="1.2" />
      <line x1="692" y1="36" x2="692" y2="244" stroke="var(--c-neutral-600)" stroke-width="1.6" stroke-dasharray="5 7" opacity="0.65" />
      <text x="778" y="34" text-anchor="middle" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--c-text)">用检偏器检验</text>
      <g>
        <circle cx="728" cy="91" r="45" fill="url(#pz-screen-glow)" opacity="0.9" />
        <circle cx="728" cy="91" r="29" fill="var(--c-accent)" fill-opacity="0.10" stroke="var(--c-accent)" stroke-width="2.2" />
        <CourseArrow :from="{ x: 728, y: 91 }" :to="{ x: 728, y: 64 }" stroke="var(--c-accent)" :stroke-width="2.8" />
        <CourseArrow :from="{ x: 728, y: 91 }" :to="{ x: 728, y: 118 }" stroke="var(--c-accent)" :stroke-width="2.8" />
        <circle cx="728" cy="91" r="4" fill="var(--c-accent)" />
        <text x="771" y="90" text-anchor="start" font-family="system-ui, sans-serif" font-size="18" fill="var(--c-accent)">透振竖直</text>
        <text x="771" y="116" text-anchor="start" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="var(--c-accent)">最亮</text>
      </g>
      <g>
        <circle cx="728" cy="191" r="29" fill="var(--c-text-dim)" fill-opacity="0.05" stroke="var(--c-accent)" stroke-width="2.2" />
        <CourseArrow :from="{ x: 728, y: 191 }" :to="{ x: 699, y: 191 }" stroke="var(--c-accent)" :stroke-width="2.8" />
        <CourseArrow :from="{ x: 728, y: 191 }" :to="{ x: 757, y: 191 }" stroke="var(--c-accent)" :stroke-width="2.8" />
        <circle cx="728" cy="191" r="4" fill="var(--c-accent)" />
        <text x="771" y="190" text-anchor="start" font-family="system-ui, sans-serif" font-size="18" fill="var(--c-text-dim)">透振水平</text>
        <text x="771" y="216" text-anchor="start" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="var(--c-text-dim)">几乎无光</text>
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ showTest?: boolean }>();

const waveAlong = (from: { x: number; y: number }, to: { x: number; y: number }, cycles: number, amplitude: number): string => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const ux = dx / length;
  const uy = dy / length;
  const px = -uy;
  const py = ux;
  const points: string[] = [];
  for (let index = 0; index <= 120; index++) {
    const t = index / 120;
    const oscillation = amplitude * Math.sin(t * Math.PI * 2 * cycles);
    const x = from.x + dx * t + px * oscillation;
    const y = from.y + dy * t + py * oscillation;
    points.push(`${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
};

const incomingWave = waveAlong({ x: 138, y: 188 }, { x: 562, y: 164 }, 3.25, 13);
const reflectedWave = waveAlong({ x: 562, y: 164 }, { x: 154, y: 86 }, 3.15, 13);
</script>
