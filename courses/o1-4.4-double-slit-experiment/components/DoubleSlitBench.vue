<!-- 第 3 页：双缝干涉实验光路。active=1 滤光片与单缝；2 双缝与屏；3 透镜 -->
<template>
  <svg
    class="bench"
    viewBox="0 0 900 250"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="dsb-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.62" />
        <stop offset="0.55" stop-color="#f59e0b" stop-opacity="0.16" />
        <stop offset="1" stop-color="#f59e0b" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="dsb-beam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.9" />
        <stop offset="0.62" stop-color="#fde68a" stop-opacity="0.55" />
        <stop offset="1" stop-color="#86efac" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="dsb-cone" x1="382" y1="0" x2="756" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#a7f3d0" stop-opacity="0.26" />
        <stop offset="0.5" stop-color="#86efac" stop-opacity="0.12" />
        <stop offset="1" stop-color="#86efac" stop-opacity="0.03" />
      </linearGradient>
      <linearGradient id="dsb-lens" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dbeafe" stop-opacity="0.66" />
        <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.28" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.58" />
      </linearGradient>
      <linearGradient id="dsb-filter" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#22c55e" stop-opacity="0.3" />
        <stop offset="0.5" stop-color="#bbf7d0" stop-opacity="0.68" />
        <stop offset="1" stop-color="#22c55e" stop-opacity="0.32" />
      </linearGradient>
      <linearGradient id="dsb-metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f1f5f9" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="dsb-fringe" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4ade80" stop-opacity="0.2" />
        <stop offset="0.5" stop-color="#f0fdf4" stop-opacity="1" />
        <stop offset="1" stop-color="#4ade80" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="dsb-screen-wash" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#86efac" stop-opacity="0" />
        <stop offset="0.5" stop-color="#86efac" stop-opacity="0.24" />
        <stop offset="1" stop-color="#86efac" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="dsb-slit-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#ecfccb" stop-opacity="0.95" />
        <stop offset="0.4" stop-color="#86efac" stop-opacity="0.45" />
        <stop offset="1" stop-color="#86efac" stop-opacity="0" />
      </radialGradient>
      <filter id="dsb-bloom" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
      <clipPath id="dsb-tube-clip">
        <rect x="386" y="96" width="366" height="122" />
      </clipPath>
    </defs>

    <!-- 光具座导轨 -->
    <line
      x1="28"
      y1="214"
      x2="872"
      y2="214"
      stroke="#475569"
      stroke-width="4"
      stroke-linecap="round"
    />
    <line
      x1="44"
      y1="219"
      x2="856"
      y2="219"
      stroke="#1e293b"
      stroke-width="2"
      stroke-linecap="round"
    />
    <line x1="46" y1="213" x2="854" y2="213" stroke="#94a3b8" stroke-width="1" opacity="0.3" />

    <!-- 传播中的光束（流动虚线） -->
    <g :opacity="active === 0 || active === 2 ? 0.9 : 0.42">
      <line
        x1="100"
        y1="135"
        x2="276"
        y2="135"
        stroke="#fbbf24"
        stroke-width="16"
        opacity="0.16"
        filter="url(#dsb-bloom)"
      />
      <line
        x1="292"
        y1="135"
        x2="366"
        y2="135"
        stroke="#86efac"
        stroke-width="15"
        opacity="0.16"
        filter="url(#dsb-bloom)"
      />
      <line
        x1="102"
        y1="135"
        x2="274"
        y2="135"
        stroke="url(#dsb-beam)"
        stroke-width="7"
        stroke-linecap="round"
        opacity="0.5"
      />
      <line
        class="dsb-flow"
        x1="102"
        y1="135"
        x2="274"
        y2="135"
        stroke="#fde68a"
        stroke-width="2.4"
        stroke-dasharray="10 15"
        opacity="0.9"
      />
      <line
        class="dsb-flow dsb-flow-slow"
        x1="294"
        y1="135"
        x2="364"
        y2="135"
        stroke="#86efac"
        stroke-width="2.4"
        stroke-dasharray="8 13"
        opacity="0.85"
      />
    </g>

    <!-- 双缝出射的两列波（等距圆形波前） -->
    <g clip-path="url(#dsb-tube-clip)" :opacity="active === 0 || active === 2 ? 1 : 0.22">
      <ellipse
        cx="556"
        cy="137"
        rx="186"
        ry="58"
        fill="#86efac"
        opacity="0.07"
        filter="url(#dsb-bloom)"
      />
      <g fill="none" stroke="#86efac" style="filter: drop-shadow(0 0 2px rgb(134 239 172 / 40%))">
        <circle
          v-for="(r, i) in waveRadii"
          :key="`a-${r}`"
          cx="378"
          cy="127"
          :r="r"
          :stroke-width="1.7"
          :opacity="waveOpacities[i]"
          class="dsb-pulse"
          :style="{ animationDelay: `${-i * 0.45}s` }"
        />
        <circle
          v-for="(r, i) in waveRadii"
          :key="`b-${r}`"
          cx="378"
          cy="143"
          :r="r"
          :stroke-width="1.7"
          :opacity="waveOpacities[i]"
          class="dsb-pulse"
          :style="{ animationDelay: `${-i * 0.45 - 0.22}s` }"
        />
      </g>
      <path d="M 382 127 L 756 70 L 756 200 Z" fill="url(#dsb-cone)" />
      <path d="M 382 143 L 756 70 L 756 200 Z" fill="url(#dsb-cone)" />
    </g>

    <!-- 1 光源 -->
    <g :opacity="active === 0 || active === 1 ? 1 : 0.38">
      <circle cx="72" cy="135" r="47" fill="url(#dsb-glow)" />
      <rect
        x="36"
        y="112"
        width="57"
        height="46"
        rx="13"
        fill="#1e293b"
        stroke="#94a3b8"
        stroke-opacity="0.65"
        stroke-width="2"
      />
      <rect x="48" y="121" width="25" height="28" rx="6" fill="#fbbf24" opacity="0.65" />
      <circle cx="96" cy="135" r="25" fill="#fbbf24" opacity="0.2" filter="url(#dsb-bloom)" />
      <circle cx="96" cy="135" r="12" fill="#fef3c7" opacity="0.95" />
      <line
        x1="72"
        y1="158"
        x2="72"
        y2="212"
        stroke="#64748b"
        stroke-width="6"
        stroke-linecap="round"
      />
      <rect x="56" y="206" width="32" height="8" rx="3" fill="#64748b" />
    </g>

    <!-- 3 透镜：使射向单缝的光更集中 -->
    <g :opacity="active === 0 || active === 3 ? 1 : 0.36">
      <ellipse
        cx="152"
        cy="135"
        rx="10"
        ry="41"
        fill="url(#dsb-lens)"
        stroke="#93c5fd"
        stroke-width="2.2"
      />
      <path
        d="M 147 109 Q 143 135 147 161"
        fill="none"
        stroke="#eff6ff"
        stroke-width="1.4"
        opacity="0.6"
      />
      <path
        d="M 146 112 Q 152 135 146 158"
        fill="none"
        stroke="#dbeafe"
        stroke-width="1.5"
        opacity="0.6"
      />
      <line
        x1="152"
        y1="176"
        x2="152"
        y2="212"
        stroke="#64748b"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect x="138" y="206" width="28" height="8" rx="3" fill="#64748b" />
      <circle
        v-if="active === 3"
        cx="152"
        cy="135"
        r="60"
        fill="#60a5fa"
        opacity="0.1"
        filter="url(#dsb-bloom)"
      />
    </g>

    <!-- 1 滤光片（绿色） -->
    <g :opacity="active === 0 || active === 1 ? 1 : 0.36">
      <rect
        x="213"
        y="88"
        width="16"
        height="94"
        rx="4"
        fill="url(#dsb-filter)"
        stroke="#86efac"
        stroke-width="2"
      />
      <line
        x1="217.5"
        y1="96"
        x2="217.5"
        y2="174"
        stroke="#f0fdf4"
        stroke-width="1.4"
        opacity="0.55"
      />
      <line
        x1="221"
        y1="182"
        x2="221"
        y2="212"
        stroke="#64748b"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect x="206" y="206" width="30" height="8" rx="3" fill="#64748b" />
      <circle v-if="active === 1" cx="221" cy="135" r="58" fill="#4ade80" opacity="0.07" />
    </g>

    <!-- 1 单缝：线光源 -->
    <g :opacity="active === 0 || active === 1 ? 1 : 0.36">
      <rect x="279" y="76" width="12" height="55" rx="2.5" fill="url(#dsb-metal)" />
      <rect x="279" y="139" width="12" height="67" rx="2.5" fill="url(#dsb-metal)" />
      <line
        x1="285"
        y1="176"
        x2="285"
        y2="212"
        stroke="#64748b"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect x="270" y="206" width="30" height="8" rx="3" fill="#64748b" />
      <circle v-if="active === 1" cx="285" cy="135" r="24" fill="#fde68a" opacity="0.12" />
    </g>

    <!-- 2 双缝：两个相干光源 -->
    <g :opacity="active === 0 || active === 2 ? 1 : 0.36">
      <rect x="370" y="70" width="13" height="51" rx="2.5" fill="url(#dsb-metal)" />
      <rect x="370" y="133" width="13" height="9" rx="2" fill="url(#dsb-metal)" />
      <rect x="370" y="150" width="13" height="60" rx="2.5" fill="url(#dsb-metal)" />
      <line
        x1="376"
        y1="176"
        x2="376"
        y2="212"
        stroke="#64748b"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect x="360" y="206" width="34" height="8" rx="3" fill="#64748b" />
      <circle cx="376" cy="127" r="13" fill="url(#dsb-slit-glow)" />
      <circle cx="376" cy="143" r="13" fill="url(#dsb-slit-glow)" />
      <circle cx="376" cy="127" r="3.6" fill="#fefce8" />
      <circle cx="376" cy="143" r="3.6" fill="#fefce8" />
    </g>

    <!-- 2 遮光筒与毛玻璃屏 -->
    <g :opacity="active === 0 || active === 2 ? 1 : 0.36">
      <rect
        x="404"
        y="86"
        width="338"
        height="8"
        rx="4"
        fill="#334155"
        stroke="#64748b"
        stroke-opacity="0.6"
        stroke-width="1.4"
      />
      <rect
        x="404"
        y="186"
        width="338"
        height="8"
        rx="4"
        fill="#334155"
        stroke="#64748b"
        stroke-opacity="0.6"
        stroke-width="1.4"
      />
      <rect x="408" y="94" width="8" height="92" rx="3" fill="#334155" />
      <rect x="734" y="94" width="8" height="92" rx="3" fill="#334155" />
      <rect
        x="760"
        y="54"
        width="22"
        height="168"
        rx="6"
        fill="#0b1220"
        stroke="#cbd5e1"
        stroke-opacity="0.55"
        stroke-width="2"
      />
      <rect x="762" y="58" width="18" height="160" rx="6" fill="url(#dsb-screen-wash)" />
      <rect
        v-for="(f, i) in screenFringes"
        :key="i"
        x="764"
        :y="f.y"
        width="14"
        :height="f.h"
        :rx="f.h / 2"
        fill="url(#dsb-fringe)"
        :opacity="f.opacity"
        class="dsb-fringe"
      />
      <rect
        x="760"
        y="54"
        width="22"
        height="168"
        rx="6"
        fill="none"
        stroke="#cbd5e1"
        stroke-opacity="0.3"
        stroke-width="1"
      />
    </g>

    <!-- 元件名称（始终可读） -->
    <g
      font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif"
      font-size="22"
      font-weight="500"
      fill="var(--c-text)"
      text-anchor="middle"
    >
      <text x="66" y="241">光源</text>
      <text x="152" y="241">透镜</text>
      <text x="221" y="241">滤光片</text>
      <text x="285" y="241">单缝</text>
      <text x="376" y="241">双缝</text>
      <text x="572" y="241">遮光筒</text>
      <text x="771" y="241">毛玻璃屏</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
interface Props {
  /** 0 全部常态；1 滤光片与单缝；2 双缝、遮光筒与屏；3 透镜 */
  active?: number;
}

const { active = 0 } = defineProps<Props>();

const waveRadii = [24, 52, 80, 108, 136, 164, 192, 220, 248, 276, 304, 332];
const waveOpacities = [0.34, 0.3, 0.26, 0.23, 0.2, 0.17, 0.14, 0.12, 0.1, 0.08, 0.06, 0.045];

const screenFringes = Array.from({ length: 13 }, (_, index) => {
  const order = index - 6;
  return {
    y: 138 + order * 10.6,
    h: 5.2,
    opacity: 0.18 + 0.76 * Math.exp(-(order * order) / 18),
  };
});
</script>

<style scoped>
.dsb-flow {
  animation: dsb-flow 1.25s linear infinite;
}

.dsb-flow-slow {
  animation-duration: 1.6s;
}

.dsb-fringe {
  filter: drop-shadow(0 0 2px rgb(134 239 172 / 65%));
}

.dsb-pulse {
  animation: dsb-pulse 2.4s ease-out infinite;
}

@keyframes dsb-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -50;
  }
}

@keyframes dsb-pulse {
  0% {
    opacity: 0.34;
  }

  50% {
    opacity: 0.22;
  }

  100% {
    opacity: 0.34;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsb-flow,
  .dsb-pulse {
    animation: none;
  }
}
</style>
