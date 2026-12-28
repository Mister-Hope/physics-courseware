<script setup lang="ts">
/**
 * 第 2 / 8 页示意图：物体竖直下落（左格）与竖直抬升（右格）。
 *
 * 干净版只画几何：地面、h₁ 与 h₂ 两条等高虚线、物体在两个位置（实心 = 初位置，虚线 = 末位置）。 showForces：点击后出现重力 G（从物体几何中心竖直向下）。 showEnergy：点击后出现 E_p1 / E_p2 标注与 W_G 的正负。
 *
 * 版面：viewBox 580×274，页面里按 500px 宽渲染（≈236px 高）。
 */
const { showForces = false, showEnergy = false } = defineProps<{
  /** 点击后出现：两个位置上的重力箭头 */
  showForces?: boolean;
  /** 点击后出现：E_p1 / E_p2 与 W_G 的正负 */
  showEnergy?: boolean;
}>();

/** 地面高度（两个格子共用同一水平线） */
const GROUND = 235;
</script>

<template>
  <svg
    viewBox="0 0 580 274"
    width="100%"
    style="max-width: 500px"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="物体竖直下落与竖直抬升时重力做的功"
  >
    <defs>
      <linearGradient id="vrf-panel-a" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#13233d" />
        <stop offset="0.55" stop-color="#0d1930" />
        <stop offset="1" stop-color="#0a1324" />
      </linearGradient>
      <linearGradient id="vrf-panel-b" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#1c2238" />
        <stop offset="0.55" stop-color="#141a2d" />
        <stop offset="1" stop-color="#0c1221" />
      </linearGradient>
      <linearGradient id="vrf-rim" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#93c5fd" stop-opacity="0.55" />
        <stop offset="0.45" stop-color="#cbd5e1" stop-opacity="0.16" />
        <stop offset="1" stop-color="#f6c65b" stop-opacity="0.48" />
      </linearGradient>
      <linearGradient id="vrf-ground-a" x1="48" y1="235" x2="240" y2="235" gradientUnits="userSpaceOnUse">
        <stop stop-color="#60a5fa" stop-opacity="0" />
        <stop offset="0.5" stop-color="#7dd3fc" stop-opacity="0.9" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="vrf-ground-b" x1="340" y1="235" x2="532" y2="235" gradientUnits="userSpaceOnUse">
        <stop stop-color="#e2a846" stop-opacity="0" />
        <stop offset="0.5" stop-color="#fcd34d" stop-opacity="0.9" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="vrf-obj" x1="0" y1="0" x2="0.25" y2="1">
        <stop stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c960" />
        <stop offset="0.75" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a86416" />
      </linearGradient>
      <radialGradient id="vrf-aura-a" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#38bdf8" stop-opacity="0.24" />
        <stop offset="1" stop-color="#38bdf8" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="vrf-aura-b" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#f6c65b" stop-opacity="0.22" />
        <stop offset="1" stop-color="#f6c65b" stop-opacity="0" />
      </radialGradient>
      <filter id="vrf-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>

    <rect x="16" y="6" width="256" height="242" rx="22" fill="url(#vrf-panel-a)" stroke="url(#vrf-rim)" stroke-width="1.4" />
    <rect x="308" y="6" width="256" height="242" rx="22" fill="url(#vrf-panel-b)" stroke="url(#vrf-rim)" stroke-width="1.4" />
    <ellipse class="vrf-breath" cx="145" cy="128" rx="104" ry="84" fill="url(#vrf-aura-a)" />
    <ellipse class="vrf-breath vrf-delay" cx="432" cy="128" rx="104" ry="84" fill="url(#vrf-aura-b)" />

    <SurfaceHatch :from="{ x: 62, y: GROUND }" :to="{ x: 228, y: GROUND }" side="below" :thickness="11" :gap="18" color="#64748b" />
    <SurfaceHatch :from="{ x: 352, y: GROUND }" :to="{ x: 518, y: GROUND }" side="below" :thickness="11" :gap="18" color="#64748b" />
    <line x1="48" y1="235" x2="240" y2="235" stroke="url(#vrf-ground-a)" stroke-width="3" stroke-linecap="round" />
    <line x1="340" y1="235" x2="532" y2="235" stroke="url(#vrf-ground-b)" stroke-width="3" stroke-linecap="round" />

    <line x1="72" y1="70" x2="236" y2="70" stroke="#a8b8d0" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.72" />
    <line x1="72" y1="165" x2="236" y2="165" stroke="#a8b8d0" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.72" />
    <line x1="346" y1="70" x2="516" y2="70" stroke="#a8b8d0" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.72" />
    <line x1="346" y1="165" x2="516" y2="165" stroke="#a8b8d0" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.72" />
    <text x="62" y="63" font-size="21" fill="#bfdbfe" text-anchor="end" class="vrf-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">1</tspan>
    </text>
    <text x="62" y="158" font-size="21" fill="#bfdbfe" text-anchor="end" class="vrf-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">2</tspan>
    </text>
    <text x="337" y="63" font-size="21" fill="#fde68a" text-anchor="end" class="vrf-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">1</tspan>
    </text>
    <text x="337" y="158" font-size="21" fill="#fde68a" text-anchor="end" class="vrf-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">2</tspan>
    </text>

    <rect x="110" y="40" width="64" height="30" rx="9" fill="url(#vrf-obj)" stroke="#fde68a" stroke-width="1.6" class="vrf-obj" />
    <path d="M120 47 H164" stroke="#fffbe6" stroke-width="2.2" stroke-linecap="round" opacity="0.72" />
    <rect
      x="110"
      y="135"
      width="64"
      height="30"
      rx="9"
      fill="#60a5fa"
      fill-opacity="0.08"
      stroke="#93c5fd"
      stroke-width="2"
      stroke-dasharray="6 5"
      class="vrf-ghost"
    />
    <rect x="390" y="135" width="64" height="30" rx="9" fill="url(#vrf-obj)" stroke="#fde68a" stroke-width="1.6" class="vrf-obj" />
    <path d="M400 142 H444" stroke="#fffbe6" stroke-width="2.2" stroke-linecap="round" opacity="0.72" />
    <rect
      x="390"
      y="40"
      width="64"
      height="30"
      rx="9"
      fill="#60a5fa"
      fill-opacity="0.08"
      stroke="#93c5fd"
      stroke-width="2"
      stroke-dasharray="6 5"
      class="vrf-ghost"
    />

    <g class="vrf-brace">
      <line x1="214" y1="70" x2="214" y2="165" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" />
      <line x1="205" y1="70" x2="223" y2="70" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" />
      <line x1="205" y1="165" x2="223" y2="165" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" />
      <rect x="222" y="104" width="48" height="28" rx="11" fill="#f6c65b" fill-opacity="0.12" stroke="#f6c65b" stroke-opacity="0.35" stroke-width="1" />
      <text x="229" y="124" font-size="20" fill="#fcd34d" class="vrf-lbl">
        <tspan font-family="KaTeX_Main">Δ</tspan><tspan font-family="KaTeX_Math" font-style="italic">h</tspan>
      </text>
    </g>
    <g class="vrf-brace">
      <line x1="494" y1="70" x2="494" y2="165" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" />
      <line x1="485" y1="70" x2="503" y2="70" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" />
      <line x1="485" y1="165" x2="503" y2="165" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" />
      <rect x="502" y="104" width="48" height="28" rx="11" fill="#f6c65b" fill-opacity="0.12" stroke="#f6c65b" stroke-opacity="0.35" stroke-width="1" />
      <text x="509" y="124" font-size="20" fill="#fcd34d" class="vrf-lbl">
        <tspan font-family="KaTeX_Main">Δ</tspan><tspan font-family="KaTeX_Math" font-style="italic">h</tspan>
      </text>
    </g>

    <g v-if="showForces">
      <CourseArrow :from="{ x: 142, y: 55 }" :to="{ x: 142, y: 118 }" stroke="var(--c-force)" :stroke-width="3.2" label="G" :label-dx="-17" :label-dy="2" />
      <CourseArrow :from="{ x: 422, y: 150 }" :to="{ x: 422, y: 213 }" stroke="var(--c-force)" :stroke-width="3.2" label="G" :label-dx="-17" :label-dy="2" />
    </g>

    <g v-if="showEnergy">
      <rect x="42" y="22" width="62" height="28" rx="10" fill="#f6c65b" fill-opacity="0.12" stroke="#f6c65b" stroke-opacity="0.4" />
      <text x="94" y="42" font-size="21" fill="#fcd34d" text-anchor="end" class="vrf-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">E</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">p1</tspan>
      </text>
      <rect x="42" y="142" width="62" height="28" rx="10" fill="#38bdf8" fill-opacity="0.1" stroke="#7dd3fc" stroke-opacity="0.4" />
      <text x="94" y="163" font-size="21" fill="#7dd3fc" text-anchor="end" class="vrf-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">E</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">p2</tspan>
      </text>
      <rect x="52" y="184" width="92" height="28" rx="10" fill="#fb7185" fill-opacity="0.1" stroke="#fb7185" stroke-opacity="0.42" />
      <text x="98" y="204" font-size="19" fill="#fda4af" text-anchor="middle" class="vrf-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">W</tspan><tspan font-family="KaTeX_Main" font-size="13" dy="4">G</tspan
        ><tspan dy="-4" font-family="KaTeX_Main"> &gt; 0</tspan>
      </text>
      <rect x="334" y="22" width="62" height="28" rx="10" fill="#38bdf8" fill-opacity="0.1" stroke="#7dd3fc" stroke-opacity="0.4" />
      <text x="386" y="42" font-size="21" fill="#7dd3fc" text-anchor="end" class="vrf-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">E</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">p2</tspan>
      </text>
      <rect x="334" y="142" width="62" height="28" rx="10" fill="#f6c65b" fill-opacity="0.12" stroke="#f6c65b" stroke-opacity="0.4" />
      <text x="386" y="163" font-size="21" fill="#fcd34d" text-anchor="end" class="vrf-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">E</tspan><tspan font-family="KaTeX_Main" font-size="14" dy="5">p1</tspan>
      </text>
      <rect x="344" y="184" width="92" height="28" rx="10" fill="#fb7185" fill-opacity="0.1" stroke="#fb7185" stroke-opacity="0.42" />
      <text x="390" y="204" font-size="19" fill="#fda4af" text-anchor="middle" class="vrf-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">W</tspan><tspan font-family="KaTeX_Main" font-size="13" dy="4">G</tspan
        ><tspan dy="-4" font-family="KaTeX_Main"> &lt; 0</tspan>
      </text>
    </g>

    <rect x="98" y="245" width="94" height="22" rx="11" fill="#38bdf8" fill-opacity="0.12" stroke="#7dd3fc" stroke-opacity="0.35" />
    <text x="145" y="261" font-size="16" font-weight="600" fill="#bfdbfe" text-anchor="middle" letter-spacing="1">竖直下落</text>
    <rect x="379" y="245" width="94" height="22" rx="11" fill="#f6c65b" fill-opacity="0.11" stroke="#f6c65b" stroke-opacity="0.35" />
    <text x="426" y="261" font-size="16" font-weight="600" fill="#fde68a" text-anchor="middle" letter-spacing="1">竖直抬升</text>
  </svg>
</template>

<style scoped>
.vrf-lbl {
  paint-order: stroke;
  stroke: #0b1424;
  stroke-linejoin: round;
  stroke-width: 3.8px;
}

.vrf-obj {
  filter: drop-shadow(0 3px 6px rgb(226 168 70 / 38%));
}

.vrf-ghost {
  filter: drop-shadow(0 0 4px rgb(96 165 250 / 28%));
}

.vrf-breath {
  animation: vrf-breath 4s ease-in-out infinite;
}

.vrf-delay {
  animation-delay: 1.4s;
}

.vrf-brace {
  filter: drop-shadow(0 0 4px rgb(251 191 36 / 28%));
}

@keyframes vrf-breath {
  0%,
  100% {
    opacity: 0.58;
  }

  50% {
    opacity: 0.96;
  }
}

@media (prefers-reduced-motion: reduce) {
  .vrf-breath {
    opacity: 0.78;
    animation: none;
  }
}
</style>
