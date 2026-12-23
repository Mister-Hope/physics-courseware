<!-- 4.3 第 2 页起：阳光下肥皂膜的彩色条纹（厚度不同的薄膜，干涉颜色不同） -->
<template>
  <svg viewBox="0 0 800 290" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <clipPath id="li-soap-clip"><ellipse cx="400" cy="134" rx="292" ry="98" /></clipPath>
      <radialGradient id="li-soap-light" cx="34%" cy="26%" r="80%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34" />
        <stop offset="38%" stop-color="#ffffff" stop-opacity="0.06" />
        <stop offset="72%" stop-color="#000000" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.4" />
      </radialGradient>
      <linearGradient id="li-soap-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.75" />
        <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.16" />
        <stop offset="0.72" stop-color="#f8fafc" stop-opacity="0.34" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0.62" />
      </linearGradient>
      <filter id="li-soap-soft" x="-5%" y="-10%" width="110%" height="120%">
        <feGaussianBlur stdDeviation="1.3" />
      </filter>
      <filter id="li-soap-sheen" x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
      <filter id="li-soap-halo" x="-6%" y="-18%" width="112%" height="136%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>
    <ellipse cx="400" cy="148" rx="298" ry="104" fill="var(--c-accent)" opacity="0.09" filter="url(#li-soap-halo)" />
    <ellipse cx="400" cy="134" rx="292" ry="98" fill="var(--c-surface-solid)" />
    <g clip-path="url(#li-soap-clip)">
      <g filter="url(#li-soap-soft)">
        <path v-for="band in bands" :key="band.i" :d="band.d" :fill="band.color" :opacity="band.opacity" />
      </g>
      <ellipse cx="400" cy="134" rx="292" ry="98" fill="url(#li-soap-light)" />
      <ellipse cx="315" cy="92" rx="150" ry="30" fill="#ffffff" opacity="0.2" filter="url(#li-soap-sheen)" transform="rotate(-14 315 92)" />
      <ellipse cx="292" cy="82" rx="98" ry="23" fill="#ffffff" opacity="0.13" transform="rotate(-12 292 82)" />
      <ellipse cx="512" cy="190" rx="30" ry="12" fill="#ffffff" opacity="0.12" transform="rotate(-14 512 190)" />
      <ellipse cx="470" cy="62" rx="10" ry="5" fill="#ffffff" opacity="0.3" transform="rotate(-18 470 62)" />
      <ellipse cx="238" cy="140" rx="6" ry="3" fill="#ffffff" opacity="0.28" transform="rotate(-22 238 140)" />
      <ellipse cx="400" cy="134" rx="280" ry="89" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.16" />
    </g>
    <ellipse cx="400" cy="134" rx="292" ry="98" fill="none" stroke="url(#li-soap-rim)" stroke-width="3" />
    <text x="400" y="278" font-size="28" fill="var(--c-text-dim)" text-anchor="middle">肥皂膜</text>
  </svg>
</template>

<script setup lang="ts">
interface Band {
  i: number;
  d: string;
  color: string;
  opacity: number;
}

const palette = ["#f472b6", "#f87171", "#fb923c", "#fbbf24", "#facc15", "#86efac", "#2dd4bf", "#38bdf8", "#60a5fa", "#818cf8", "#c084fc", "#f472b6"];
const top = 36;
const total = 196;
const n = palette.length;
const left = 108;
const right = 692;

/** 相邻彩条共用同一条柔性边界：只是把平直的色带变成随膜厚起伏的流纹，不改条带顺序与位置。 */
const boundary = (i: number, x: number): number => {
  const strength = Math.sin((i / n) * Math.PI);
  return top + (i * total) / n + strength * (5 * Math.sin(x / 54 + i * 0.62) + 2.2 * Math.sin(x / 23 - i * 0.9));
};

const bandPath = (i: number): string => {
  const pts: string[] = [];
  for (let x = left; x <= right; x += 20) pts.push(`${x} ${boundary(i, x).toFixed(1)}`);
  for (let x = right; x >= left; x -= 20) pts.push(`${x} ${boundary(i + 1, x).toFixed(1)}`);
  return `M ${pts.join(" L ")} Z`;
};

const bands: Band[] = palette.map((color, i) => ({
  i,
  d: bandPath(i),
  color,
  opacity: 0.56 + 0.16 * Math.sin((i / (n - 1)) * Math.PI),
}));
</script>
