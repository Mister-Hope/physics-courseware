<script setup lang="ts">
/**
 * 第 3 页示意图：沿任意路径下滑时重力做的功（微元法）。
 *
 * Step 0：整条曲线路径 A → B（常显） step 1：把路径分成许多小段，每小段近似看作一段倾斜的直线 step 2：高亮其中一小段，标出它与重力方向的夹角 θ_i、沿这一小段的位移 l_i、这一小段的高度差 Δh_i step 3：标出各小段的高度差 Δh₁、Δh₂ …
 *
 * 只标符号，不标数值。viewBox 580×250，页面里按 380px 宽渲染（≈164px 高）。
 */
const { step = 0 } = defineProps<{
  /** 当前步（0–3） */
  step?: number;
}>();

const SEG = 6;
const A = { x: 70, y: 45 };
const B = { x: 490, y: 180 };

/** 路径参数：x 匀速、y 按二次增长（从 A 平滑俯冲到 B） */
const at = (t: number): { x: number; y: number } => ({ x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t * t });

const pts = Array.from({ length: SEG + 1 }, (_, i) => at(i / SEG));
const polyD = pts.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
const curveD = ((): string => {
  let d = `M ${A.x} ${A.y}`;

  for (let i = 1; i <= 40; i++) {
    const p = at(i / 40);

    d += ` L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }

  return d;
})();

/** 高亮的那一小段（第 3 段） */
const segA = at(2 / SEG);
const segB = at(3 / SEG);
const segMid = { x: (segA.x + segB.x) / 2, y: (segA.y + segB.y) / 2 };
const dhX = segB.x + 30;

/** 各小段的高度差标注位置 */
const ticks = Array.from({ length: SEG }, (_, i) => {
  const p = at(i / SEG);
  const q = at((i + 1) / SEG);

  return { x: (p.x + q.x) / 2 + 14, y1: p.y, y2: q.y };
});
</script>

<template>
  <svg viewBox="0 0 580 250" width="100%" style="max-width: 430px" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="沿任意曲线路径下滑时重力做的功">
    <defs>
      <linearGradient id="cpm-bg" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#10233f" />
        <stop offset="0.55" stop-color="#0c172d" />
        <stop offset="1" stop-color="#0a1222" />
      </linearGradient>
      <radialGradient id="cpm-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#38bdf8" stop-opacity="0.22" />
        <stop offset="1" stop-color="#38bdf8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="cpm-aura-warm" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#f6c65b" stop-opacity="0.16" />
        <stop offset="1" stop-color="#f6c65b" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="cpm-rim" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#7dd3fc" stop-opacity="0.5" />
        <stop offset="0.5" stop-color="#cbd5e1" stop-opacity="0.12" />
        <stop offset="1" stop-color="#f6c65b" stop-opacity="0.42" />
      </linearGradient>
      <linearGradient id="cpm-curve" x1="70" y1="45" x2="490" y2="180" gradientUnits="userSpaceOnUse">
        <stop stop-color="#7dd3fc" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#818cf8" />
      </linearGradient>
      <linearGradient id="cpm-gold" x1="210" y1="60" x2="280" y2="79" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fef3c7" />
        <stop offset="0.5" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <linearGradient id="cpm-ground" x1="36" y1="215" x2="548" y2="215" gradientUnits="userSpaceOnUse">
        <stop stop-color="#60a5fa" stop-opacity="0" />
        <stop offset="0.35" stop-color="#7dd3fc" stop-opacity="0.75" />
        <stop offset="0.7" stop-color="#f6c65b" stop-opacity="0.72" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="cpm-orb" cx="0.35" cy="0.3" r="0.8">
        <stop stop-color="#fffbe6" />
        <stop offset="0.4" stop-color="#fcd34d" />
        <stop offset="1" stop-color="#d97706" />
      </radialGradient>
      <filter id="cpm-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <rect x="16" y="10" width="548" height="226" rx="22" fill="url(#cpm-bg)" stroke="url(#cpm-rim)" stroke-width="1.4" />
    <ellipse cx="210" cy="106" rx="200" ry="106" fill="url(#cpm-aura)" />
    <ellipse cx="410" cy="142" rx="160" ry="92" fill="url(#cpm-aura-warm)" />
    <g fill="#cbd5e1" opacity="0.32">
      <circle cx="70" cy="130" r="1.2" />
      <circle cx="130" cy="82" r="1" />
      <circle cx="188" cy="122" r="1.1" />
      <circle cx="292" cy="42" r="1.2" />
      <circle cx="356" cy="70" r="1" />
      <circle cx="438" cy="52" r="1.3" />
      <circle cx="508" cy="98" r="1.1" />
      <circle cx="476" cy="172" r="1" />
      <circle cx="300" cy="208" r="1.1" />
    </g>
    <SurfaceHatch :from="{ x: 36, y: 215 }" :to="{ x: 544, y: 215 }" side="below" :thickness="10" :gap="18" color="#64748b" />
    <line x1="40" y1="215" x2="540" y2="215" stroke="url(#cpm-ground)" stroke-width="2.6" stroke-linecap="round" />
    <line x1="44" y1="45" x2="560" y2="45" stroke="#a8b8d0" stroke-width="1.4" stroke-dasharray="2 8" stroke-linecap="round" opacity="0.66" />
    <line x1="44" y1="180" x2="560" y2="180" stroke="#a8b8d0" stroke-width="1.4" stroke-dasharray="2 8" stroke-linecap="round" opacity="0.62" />
    <text x="558" y="36" font-size="21" fill="#bfdbfe" text-anchor="end" class="cpm-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">1</tspan>
    </text>
    <text x="558" y="172" font-size="21" fill="#fde68a" text-anchor="end" class="cpm-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">2</tspan>
    </text>

    <path v-if="step < 1" class="cpm-path" :d="curveD" fill="none" stroke="url(#cpm-curve)" stroke-width="3.8" stroke-linecap="round" />
    <path v-else class="cpm-path" :d="polyD" fill="none" stroke="url(#cpm-curve)" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" />
    <path
      class="cpm-flow"
      :d="step < 1 ? curveD : polyD"
      fill="none"
      stroke="#f0f9ff"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-dasharray="5 21"
      opacity="0.85"
    />
    <g v-if="step >= 1">
      <g v-for="(p, i) in pts" :key="i">
        <circle :cx="p.x" :cy="p.y" r="6.8" fill="#38bdf8" opacity="0.22" />
        <circle :cx="p.x" :cy="p.y" r="3.6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
      </g>
    </g>

    <g v-if="step >= 2">
      <line :x1="segA.x" :y1="segA.y" :x2="segA.x" :y2="segA.y + 55" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.8" />
      <line
        :x1="segA.x"
        :y1="segA.y"
        :x2="segB.x"
        :y2="segB.y"
        stroke="#f6c65b"
        stroke-width="11"
        stroke-linecap="round"
        opacity="0.3"
        filter="url(#cpm-glow)"
      />
      <line :x1="segA.x" :y1="segA.y" :x2="segB.x" :y2="segB.y" stroke="url(#cpm-gold)" stroke-width="5" stroke-linecap="round" />
      <text :x="segA.x + 26" :y="segA.y + 45" font-size="20" fill="#fcd34d" class="cpm-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">θ</tspan><tspan font-family="KaTeX_Main" font-size="13" dy="4">i</tspan>
      </text>
      <text :x="segMid.x + 2" :y="segMid.y - 15" font-size="20" fill="#e0f2fe" text-anchor="middle" class="cpm-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">l</tspan><tspan font-family="KaTeX_Main" font-size="13" dy="4">i</tspan>
      </text>
      <line :x1="dhX" :y1="segA.y" :x2="dhX" :y2="segB.y" stroke="#fbbf24" stroke-width="2.3" />
      <line :x1="dhX - 8" :y1="segA.y" :x2="dhX + 8" :y2="segA.y" stroke="#fbbf24" stroke-width="2.3" />
      <line :x1="dhX - 8" :y1="segB.y" :x2="dhX + 8" :y2="segB.y" stroke="#fbbf24" stroke-width="2.3" />
      <text :x="dhX + 12" :y="segMid.y + 7" font-size="20" fill="#fcd34d" class="cpm-lbl">
        <tspan font-family="KaTeX_Main">Δ</tspan><tspan font-family="KaTeX_Math" font-style="italic">h</tspan
        ><tspan font-family="KaTeX_Main" font-size="13" dy="4">i</tspan>
      </text>
    </g>

    <g v-if="step >= 3">
      <g v-for="(t, i) in ticks" :key="i" class="cpm-tick" :style="{ animationDelay: `${i * 0.12}s` }">
        <line :x1="t.x" :y1="t.y1" :x2="t.x" :y2="t.y2" stroke="#fbbf24" stroke-width="1.9" opacity="0.78" />
        <line :x1="t.x - 6" :y1="t.y1" :x2="t.x + 6" :y2="t.y1" stroke="#fbbf24" stroke-width="1.9" opacity="0.78" />
        <line :x1="t.x - 6" :y1="t.y2" :x2="t.x + 6" :y2="t.y2" stroke="#fbbf24" stroke-width="1.9" opacity="0.78" />
      </g>
    </g>

    <circle :cx="A.x" :cy="A.y" r="13" fill="#f6c65b" opacity="0.2" />
    <circle :cx="A.x" :cy="A.y" r="7.2" fill="url(#cpm-orb)" stroke="#fff7d6" stroke-width="1.2" />
    <circle :cx="B.x" :cy="B.y" r="13" fill="#f6c65b" opacity="0.2" />
    <circle :cx="B.x" :cy="B.y" r="7.2" fill="url(#cpm-orb)" stroke="#fff7d6" stroke-width="1.2" />
    <text :x="A.x - 14" :y="A.y - 4" font-size="22" font-weight="700" fill="#f8fafc" text-anchor="end" class="cpm-lbl">A</text>
    <text :x="B.x + 14" :y="B.y + 19" font-size="22" font-weight="700" fill="#f8fafc" class="cpm-lbl">B</text>
  </svg>
</template>

<style scoped>
.cpm-lbl {
  paint-order: stroke;
  stroke: #0b1528;
  stroke-linejoin: round;
  stroke-width: 3.8px;
}

.cpm-path {
  filter: drop-shadow(0 0 5px rgb(96 165 250 / 45%));
}

.cpm-flow {
  pointer-events: none;
  animation: cpm-flow 3.8s linear infinite;
}

.cpm-tick {
  animation: cpm-tick 3.6s ease-in-out infinite;
}

@keyframes cpm-flow {
  from {
    stroke-dashoffset: 26;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@keyframes cpm-tick {
  0%,
  100% {
    opacity: 0.68;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cpm-flow,
  .cpm-tick {
    animation: none;
  }
}
</style>
