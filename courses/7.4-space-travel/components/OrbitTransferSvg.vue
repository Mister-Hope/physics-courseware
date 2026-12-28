<script setup lang="ts">
// 第 12 页：低圆轨道 → 转移椭圆 → 高圆轨道（示意，不按真实比例）。
// focus：0 只显示两条圆轨道；1 显示 P 点加速后的椭圆；2 显示 Q 点再次加速。
const { focus = 0 } = defineProps<{ focus?: number }>();

const O = { x: 236, y: 170 };
const R1 = 58;
const R2 = 148;
/** 转移椭圆的中心（地心在它的左焦点）、半长轴、半短轴 */
const CX = O.x + (R2 - R1) / 2;
const A = (R1 + R2) / 2;
const B = Math.sqrt(R1 * R2);
const P = { x: O.x - R1, y: O.y };
const Q = { x: O.x + R2, y: O.y };
</script>

<template>
  <svg viewBox="0 0 500 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="低圆轨道经 P 点加速进入转移椭圆，再在 Q 点加速进入高圆轨道">
    <defs>
      <radialGradient id="ot-bg" cx="0.46" cy="0.48" r="0.72">
        <stop offset="0" stop-color="#12264a" />
        <stop offset="0.55" stop-color="#0a1530" />
        <stop offset="1" stop-color="#060b18" />
      </radialGradient>
      <linearGradient id="ot-rim" gradientUnits="userSpaceOnUse" x1="1" y1="1" x2="499" y2="329">
        <stop stop-color="#60a5fa" stop-opacity="0.46" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.34" />
      </linearGradient>
      <radialGradient id="ot-aura" cx="0.46" cy="0.5" r="0.52">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="0.55" stop-color="#3b82f6" stop-opacity="0.08" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="ot-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#bae6fd" />
        <stop offset="1" stop-color="#3b82f6" />
      </linearGradient>
      <linearGradient id="ot-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#e2a846" />
      </linearGradient>
      <filter id="ot-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>
    <rect x="1" y="1" width="498" height="328" rx="24" fill="url(#ot-bg)" />
    <rect x="1" y="1" width="498" height="328" rx="24" fill="none" stroke="url(#ot-rim)" stroke-width="1.5" />
    <g fill="#cbd5e1">
      <circle class="ot-star" cx="44" cy="48" r="1.4" opacity="0.5" />
      <circle class="ot-star ot-tw2" cx="108" cy="292" r="1.2" opacity="0.4" />
      <circle class="ot-star ot-tw3" cx="420" cy="44" r="1.5" opacity="0.5" />
      <circle class="ot-star ot-tw2" cx="462" cy="266" r="1.2" opacity="0.42" />
      <circle class="ot-star ot-tw3" cx="286" cy="34" r="1.1" opacity="0.36" />
      <circle class="ot-star ot-tw2" cx="62" cy="166" r="1.1" opacity="0.34" />
      <circle class="ot-star" cx="448" cy="176" r="1.2" opacity="0.38" />
      <circle class="ot-star ot-tw3" cx="242" cy="304" r="1.1" opacity="0.34" />
    </g>
    <circle class="ot-aura" :cx="O.x" :cy="O.y" :r="R2 + 18" fill="url(#ot-aura)" />
    <circle :cx="O.x" :cy="O.y" :r="R2" fill="none" stroke="#60a5fa" stroke-width="7" opacity="0.26" filter="url(#ot-glow)" />
    <circle
      class="ot-outer"
      :cx="O.x"
      :cy="O.y"
      :r="R2"
      fill="none"
      stroke="url(#ot-gold)"
      stroke-width="2"
      stroke-dasharray="3 8"
      stroke-linecap="round"
      opacity="0.82"
    />
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="#60a5fa" stroke-width="8" opacity="0.28" filter="url(#ot-glow)" />
    <circle :cx="O.x" :cy="O.y" :r="R1" fill="none" stroke="url(#ot-blue)" stroke-width="2.6" />
    <circle
      class="ot-inner-spark"
      :cx="O.x"
      :cy="O.y"
      :r="R1"
      fill="none"
      stroke="#e0f2fe"
      stroke-width="1.5"
      stroke-dasharray="14 110"
      stroke-linecap="round"
      opacity="0.85"
    />
    <ellipse v-if="focus >= 1" :cx="CX" :cy="O.y" :rx="A" :ry="B" fill="none" stroke="#e2a846" stroke-width="8" opacity="0.28" filter="url(#ot-glow)" />
    <ellipse
      v-if="focus >= 1"
      class="ot-ellipse"
      :cx="CX"
      :cy="O.y"
      :rx="A"
      :ry="B"
      fill="none"
      stroke="url(#ot-gold)"
      stroke-width="2.7"
      stroke-dasharray="10 5"
      stroke-linecap="round"
    />
    <circle :cx="O.x" :cy="O.y" :r="39" fill="none" stroke="#38bdf8" stroke-width="1.1" opacity="0.28" />
    <CelestialEarth :x="O.x" :y="O.y" :r="30" :show-label="false" />
    <g v-if="focus >= 1">
      <circle class="ot-ping" :cx="P.x" :cy="O.y" r="13" fill="none" stroke="#fbbf24" stroke-width="1.3" opacity="0.7" />
      <circle :cx="P.x" :cy="O.y" r="12" fill="#e2a846" opacity="0.36" filter="url(#ot-glow)" />
      <circle :cx="P.x" :cy="O.y" r="6" fill="none" stroke="#fde68a" stroke-width="1.2" opacity="0.8" />
      <CourseArrow :from="{ x: P.x, y: P.y + 12 }" :to="{ x: P.x, y: P.y + 52 }" stroke="#fbbf24" :stroke-width="3" />
      <text
        :x="P.x - 12"
        :y="P.y + 46"
        font-family="KaTeX_Main"
        font-weight="700"
        font-size="15"
        fill="#fde68a"
        text-anchor="end"
        stroke="#0a1530"
        stroke-width="3.6"
        paint-order="stroke"
        stroke-linejoin="round"
      >
        ① 加速
      </text>
    </g>
    <g v-if="focus >= 2">
      <circle class="ot-ping ot-delay" :cx="Q.x" :cy="O.y" r="13" fill="none" stroke="#fbbf24" stroke-width="1.3" opacity="0.7" />
      <circle :cx="Q.x" :cy="O.y" r="12" fill="#e2a846" opacity="0.36" filter="url(#ot-glow)" />
      <circle :cx="Q.x" :cy="O.y" r="6" fill="none" stroke="#fde68a" stroke-width="1.2" opacity="0.8" />
      <CourseArrow :from="{ x: Q.x, y: Q.y - 12 }" :to="{ x: Q.x, y: Q.y - 52 }" stroke="#fbbf24" :stroke-width="3" />
      <text
        :x="Q.x + 12"
        :y="Q.y - 26"
        font-family="KaTeX_Main"
        font-weight="700"
        font-size="15"
        fill="#fde68a"
        text-anchor="start"
        stroke="#0a1530"
        stroke-width="3.6"
        paint-order="stroke"
        stroke-linejoin="round"
      >
        ② 加速
      </text>
    </g>
    <circle :cx="P.x" :cy="P.y" r="4.6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <circle :cx="Q.x" :cy="Q.y" r="4.6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" />
    <text
      :x="P.x - 13"
      :y="P.y + 5"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      font-weight="700"
      fill="#f8fafc"
      text-anchor="end"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      P
    </text>
    <text
      :x="Q.x + 13"
      :y="Q.y + 5"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      font-weight="700"
      fill="#f8fafc"
      text-anchor="start"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      Q
    </text>
    <text
      :x="O.x - R1 / 2 + 2"
      :y="O.y - 11"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15.5"
      font-weight="600"
      fill="#93c5fd"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      r<tspan dy="4" font-size="11">1</tspan>
    </text>
    <text
      :x="O.x + R2 / 2 + 2"
      :y="O.y - 11"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15.5"
      font-weight="600"
      fill="#fcd34d"
      text-anchor="middle"
      stroke="#0a1530"
      stroke-width="3.6"
      paint-order="stroke"
      stroke-linejoin="round"
    >
      r<tspan dy="4" font-size="11">2</tspan>
    </text>
  </svg>
</template>

<style scoped>
.ot-star {
  animation: ot-twinkle 3.6s ease-in-out infinite;
}

.ot-tw2 {
  animation-delay: -1.3s;
}

.ot-tw3 {
  animation-delay: -2.4s;
}

.ot-aura {
  animation: ot-breathe 3.4s ease-in-out infinite;
}

.ot-outer {
  animation: ot-flow-outer 4s linear infinite;
}

.ot-inner-spark {
  animation: ot-flow-inner 2.8s linear infinite;
}

.ot-ellipse {
  animation: ot-flow-ellipse 2.4s linear infinite;
}

.ot-ping {
  transform-origin: center;
  transform-box: fill-box;
  animation: ot-ping 1.9s ease-out infinite;
}

.ot-delay {
  animation-delay: -0.9s;
}

@keyframes ot-twinkle {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.7;
  }
}

@keyframes ot-breathe {
  0%,
  100% {
    opacity: 0.72;
  }

  50% {
    opacity: 1;
  }
}

@keyframes ot-flow-outer {
  to {
    stroke-dashoffset: -22;
  }
}

@keyframes ot-flow-inner {
  to {
    stroke-dashoffset: -124;
  }
}

@keyframes ot-flow-ellipse {
  to {
    stroke-dashoffset: -30;
  }
}

@keyframes ot-ping {
  0% {
    opacity: 0.8;
    transform: scale(0.72);
  }

  100% {
    opacity: 0;
    transform: scale(1.45);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ot-star,
  .ot-aura,
  .ot-outer,
  .ot-inner-spark,
  .ot-ellipse,
  .ot-ping {
    animation: none;
  }
}
</style>
