<script setup lang="ts">
/** 练习二（二十四节气 · 地球公转）：椭圆是地球的公转轨道，太阳在右侧焦点上。 冬至在长轴右端（离太阳最近，约为近日点），夏至在长轴左端（约为远日点），春分、秋分在短轴两端；地球公转方向是逆时针（正对纸面）。 点开解析后才补上“近日点 / 远日点”与公转方向箭头。 */
const { showAnalysis = false } = defineProps<{ showAnalysis?: boolean }>();

/** 椭圆中心、半长轴、离心率 */
const C = { x: 258, y: 152 };
const A = 145;
const ECC = 0.5;
const B = A * Math.sqrt(1 - ECC * ECC);
const FC = A * ECC;
/** 太阳所在的右焦点 */
const SUN = { x: C.x + FC, y: C.y };
/** 四个节点：冬至（右，近）、春分（上）、夏至（左，远）、秋分（下） */
const WINTER = { x: C.x + A, y: C.y };
const SPRING = { x: C.x, y: C.y - B };
const SUMMER = { x: C.x - A, y: C.y };
const AUTUMN = { x: C.x, y: C.y + B };
const aria = "地球沿椭圆轨道绕太阳公转的示意图：太阳在右侧焦点上，长轴两端分别是冬至与夏至，短轴两端分别是春分与秋分，公转方向为逆时针。";
</script>

<template>
  <svg viewBox="0 0 520 300" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="aria" class="so-svg">
    <defs>
      <radialGradient id="so-bg" cx="52%" cy="48%" r="70%">
        <stop offset="0" stop-color="#142544" />
        <stop offset="0.65" stop-color="#0c1529" />
        <stop offset="1" stop-color="#080e1c" />
      </radialGradient>
      <radialGradient id="so-field" cx="56%" cy="50%" r="58%">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.17" />
        <stop offset="0.6" stop-color="#e2a846" stop-opacity="0.06" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.01" />
      </radialGradient>
      <linearGradient id="so-orbit" gradientUnits="userSpaceOnUse" x1="113" y1="26" x2="403" y2="278">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="so-comet" gradientUnits="userSpaceOnUse" x1="113" y1="152" x2="403" y2="152">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0" />
        <stop offset="0.5" stop-color="#e0f2fe" />
        <stop offset="1" stop-color="#93c5fd" stop-opacity="0" />
      </linearGradient>
      <radialGradient id="so-earth" cx="34%" cy="28%" r="78%">
        <stop offset="0" stop-color="#eff6ff" />
        <stop offset="0.42" stop-color="#7dd3fc" />
        <stop offset="0.8" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1e40af" />
      </radialGradient>
      <linearGradient id="so-arrow" gradientUnits="userSpaceOnUse" x1="426" y1="78" x2="370" y2="42">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#3b82f6" />
      </linearGradient>
      <filter id="so-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="so-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>

    <!-- 深空窗口背景 -->
    <rect x="6" y="6" width="508" height="288" rx="20" fill="url(#so-bg)" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.2" />
    <g fill="#e2e8f0">
      <circle cx="32" cy="44" r="1.4" opacity="0.5" />
      <circle cx="54" cy="244" r="1.3" opacity="0.4" />
      <circle cx="190" cy="262" r="1.1" opacity="0.36" />
      <circle cx="438" cy="46" r="1.3" opacity="0.42" />
      <circle cx="486" cy="250" r="1.5" opacity="0.36" />
      <circle cx="476" cy="102" r="1" opacity="0.4" />
      <circle cx="70" cy="112" r="1" opacity="0.32" />
      <circle cx="360" cy="270" r="1.1" opacity="0.34" />
    </g>

    <!-- 椭圆轨道：柔光底、渐变线、内部微弱引力场、顺时针流动的微光 -->
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="url(#so-field)" />
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="none" stroke="#e2a846" stroke-width="9" opacity="0.2" filter="url(#so-soft)" />
    <ellipse :cx="C.x" :cy="C.y" :rx="A" :ry="B" fill="none" stroke="url(#so-orbit)" stroke-width="3.2" stroke-linecap="round" />
    <ellipse
      :cx="C.x"
      :cy="C.y"
      :rx="A"
      :ry="B"
      fill="none"
      stroke="url(#so-comet)"
      stroke-width="2.4"
      stroke-linecap="round"
      pathLength="100"
      stroke-dasharray="5 95"
      class="so-flow"
    />

    <!-- 太阳：右焦点 -->
    <circle :cx="SUN.x" :cy="SUN.y" r="34" fill="#fbbf24" opacity="0.22" filter="url(#so-soft)" />
    <CelestialSun :x="SUN.x" :y="SUN.y" :r="18" label="太阳" :label-size="20" />

    <!-- 四个节气位置的地球：带光晕的玻璃蓝小球 -->
    <g v-for="(pt, i) in [WINTER, SPRING, SUMMER, AUTUMN]" :key="i">
      <circle
        :cx="pt.x"
        :cy="pt.y"
        r="15"
        fill="#7dd3fc"
        opacity="0.32"
        filter="url(#so-soft)"
        class="so-node-glow"
        :style="{ animationDelay: `${i * -0.6}s` }"
      />
      <circle :cx="pt.x" :cy="pt.y" r="6.8" fill="url(#so-earth)" stroke="#e0f2fe" stroke-width="1" stroke-opacity="0.8" />
      <circle :cx="pt.x - 2.1" :cy="pt.y - 2.2" r="1.7" fill="#ffffff" opacity="0.72" />
    </g>

    <!-- 节气标注 -->
    <text :x="WINTER.x + 12" :y="WINTER.y + 6" font-size="22" font-weight="600" fill="#f1f5f9" class="so-halo">冬至</text>
    <text :x="SPRING.x + 74" :y="SPRING.y + 4" font-size="22" font-weight="600" fill="#f1f5f9" class="so-halo">春分</text>
    <text :x="SUMMER.x - 12" :y="SUMMER.y + 6" text-anchor="end" font-size="22" font-weight="600" fill="#f1f5f9" class="so-halo">夏至</text>
    <text :x="AUTUMN.x - 74" :y="AUTUMN.y + 6" text-anchor="end" font-size="22" font-weight="600" fill="#f1f5f9" class="so-halo">秋分</text>

    <g v-if="showAnalysis">
      <circle :cx="SUN.x + 50" :cy="C.y - 96" r="42" fill="#3b82f6" opacity="0.16" filter="url(#so-soft)" />
      <CourseArrow :from="{ x: SUN.x + 96, y: C.y - 74 }" :to="{ x: SUN.x + 40, y: C.y - 110 }" stroke="url(#so-arrow)" :stroke-width="2.8" />
      <text :x="SUN.x + 106" :y="C.y - 62" font-size="18" font-weight="600" fill="#93c5fd" class="so-halo">公转方向</text>
      <text :x="WINTER.x + 12" :y="WINTER.y + 30" font-size="18" font-weight="600" fill="#fbbf24" class="so-halo">近日点附近</text>
      <text :x="SUMMER.x - 12" :y="SUMMER.y + 30" text-anchor="end" font-size="18" font-weight="600" fill="#fbbf24" class="so-halo">远日点附近</text>
    </g>
  </svg>
</template>

<style scoped>
.so-svg {
  display: block;

  width: 100%;
  max-width: 470px;
  height: auto;
  margin: 0 auto;
}

/* 图内小字压在轨道上时加描边光晕 */
.so-halo {
  paint-order: stroke;
  stroke: #0b1224;
  stroke-linejoin: round;
  stroke-width: 3.8px;
}

.so-flow {
  animation: so-flow 6.4s linear infinite;
}

.so-node-glow {
  animation: so-breathe 3.6s ease-in-out infinite;
}

@keyframes so-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -100;
  }
}

@keyframes so-breathe {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.48;
  }
}

@media (prefers-reduced-motion: reduce) {
  .so-flow,
  .so-node-glow {
    animation: none;
  }
}
</style>
