<script setup lang="ts">
/**
 * 第 2 页「动能的表达式（情境）」示意图：图 8.3-1。
 *
 * 光滑水平面上，物块在与运动方向相同的恒力 F 作用下发生一段位移 l，速度由 v₁ 增加到 v₂。 几何约束（旧稿踩过的坑）：
 *
 * - F 从物块**几何中心**出发；
 * - L 的尺寸线两端对准物块初、末位置的**几何中心**（不是虚线框边缘），否则图示自相矛盾。
 */

const BLOCK_W = 64;
const BLOCK_H = 52;
/** 水平面 y 坐标 */
const GROUND = 176;

/** 初位置物块（底边贴水平面） */
const START = { x: 80, y: GROUND - BLOCK_H };
/** 末位置虚影物块 */
const END = { x: 470, y: GROUND - BLOCK_H };

/** 物块几何中心：F 的起点、l 尺寸线的端点都取这里 */
const startCenter = { x: START.x + BLOCK_W / 2, y: START.y + BLOCK_H / 2 };
const endCenter = { x: END.x + BLOCK_W / 2, y: END.y + BLOCK_H / 2 };
</script>

<template>
  <svg
    viewBox="0 0 720 232"
    width="100%"
    style="max-width: 700px; margin-inline: auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="光滑水平面上物块在恒力作用下发生一段位移，速度由 v1 增到 v2"
  >
    <defs>
      <linearGradient id="fw-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0b1730" />
        <stop offset="0.5" stop-color="#112a4b" />
        <stop offset="1" stop-color="#0b1830" />
      </linearGradient>
      <linearGradient id="fw-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.58" />
        <stop offset="0.5" stop-color="#e2a846" stop-opacity="0.28" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient id="fw-floor" gradientUnits="userSpaceOnUse" x1="28" y1="176" x2="692" y2="176">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.12" />
        <stop offset="0.4" stop-color="#bfdbfe" stop-opacity="0.86" />
        <stop offset="0.72" stop-color="#fcd34d" stop-opacity="0.82" />
        <stop offset="1" stop-color="#fcd34d" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id="fw-block" x1="82" y1="124" x2="140" y2="182" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fffbe8" />
        <stop offset="0.34" stop-color="#fbd66f" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a05a12" />
      </linearGradient>
      <linearGradient id="fw-ghost" x1="470" y1="124" x2="534" y2="176" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.18" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0.04" />
      </linearGradient>
      <linearGradient id="fw-trail" gradientUnits="userSpaceOnUse" x1="156" y1="150" x2="462" y2="150">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0" />
        <stop offset="0.35" stop-color="#fbbf24" stop-opacity="0.5" />
        <stop offset="0.72" stop-color="#fde68a" stop-opacity="0.26" />
        <stop offset="1" stop-color="#fde68a" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="fw-bracket" gradientUnits="userSpaceOnUse" x1="112" y1="0" x2="502" y2="0">
        <stop offset="0" stop-color="#fbbf24" />
        <stop offset="0.5" stop-color="#fde68a" />
        <stop offset="1" stop-color="#f472b6" />
      </linearGradient>
      <radialGradient id="fw-aura" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.55" />
        <stop offset="0.55" stop-color="#f59e0b" stop-opacity="0.18" />
        <stop offset="1" stop-color="#f59e0b" stop-opacity="0" />
      </radialGradient>
      <filter id="fw-soft" x="-40%" y="-120%" width="180%" height="340%"><feGaussianBlur stdDeviation="4" /></filter>
      <filter id="fw-drop" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#020617" flood-opacity="0.55" />
      </filter>
      <clipPath id="fw-clip"><rect x="1" y="1" width="718" height="230" rx="22" /></clipPath>
    </defs>

    <g clip-path="url(#fw-clip)">
      <rect x="1" y="1" width="718" height="230" rx="22" fill="url(#fw-bg)" />
      <ellipse cx="330" cy="166" rx="290" ry="52" fill="#3b82f6" opacity="0.13" filter="url(#fw-soft)" />
      <g fill="#dbeafe">
        <circle cx="58" cy="34" r="1.2" opacity="0.5" />
        <circle cx="182" cy="22" r="0.9" opacity="0.36" />
        <circle cx="404" cy="28" r="1.2" opacity="0.42" />
        <circle cx="626" cy="46" r="1.1" opacity="0.46" />
        <circle cx="672" cy="112" r="0.9" opacity="0.32" />
        <circle cx="590" cy="152" r="1.3" opacity="0.36" />
        <circle cx="52" cy="132" r="1" opacity="0.32" />
      </g>

      <!-- 光滑水平面 -->
      <rect x="28" y="174" width="664" height="16" fill="#93c5fd" opacity="0.16" filter="url(#fw-soft)" />
      <SurfaceHatch :from="{ x: 28, y: GROUND }" :to="{ x: 692, y: GROUND }" side="below" :thickness="12" :gap="22" color="#64748b" :line-width="1.5" />
      <line x1="28" y1="176" x2="692" y2="176" stroke="url(#fw-floor)" stroke-width="2.8" />
      <rect x="592" y="151" width="98" height="22" rx="11" fill="#0a1630" fill-opacity="0.8" stroke="#93c5fd" stroke-opacity="0.24" />
      <text x="641" y="167" font-size="14.5" fill="#bfdbfe" text-anchor="middle" font-family="KaTeX_Main">光滑水平面</text>

      <!-- 运动轨迹提示：初位置指向末位置 -->
      <path d="M 158 150 H 458" fill="none" stroke="url(#fw-trail)" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 10" class="fw-trail" />
      <path d="M 158 150 H 458" fill="none" stroke="#fde68a" stroke-width="12" opacity="0.15" filter="url(#fw-soft)" />

      <!-- 末位置虚影（只表示"运动到了这里"） -->
      <rect
        :x="END.x"
        :y="END.y"
        :width="BLOCK_W"
        :height="BLOCK_H"
        rx="9"
        fill="url(#fw-ghost)"
        stroke="#fcd34d"
        stroke-opacity="0.22"
        stroke-width="8"
        filter="url(#fw-soft)"
      />
      <rect
        :x="END.x"
        :y="END.y"
        :width="BLOCK_W"
        :height="BLOCK_H"
        rx="9"
        fill="url(#fw-ghost)"
        stroke="#fcd34d"
        stroke-width="2.4"
        stroke-dasharray="8 5"
        stroke-opacity="0.88"
      />

      <!-- 物块（初位置） -->
      <ellipse :cx="startCenter.x" :cy="startCenter.y" rx="68" ry="50" fill="url(#fw-aura)" class="fw-aura" />
      <rect
        :x="START.x"
        :y="START.y"
        :width="BLOCK_W"
        :height="BLOCK_H"
        rx="9"
        fill="url(#fw-block)"
        stroke="#fff3c4"
        stroke-width="1.8"
        filter="url(#fw-drop)"
        class="fw-block"
      />
      <rect
        :x="START.x + 5"
        :y="START.y + 5"
        :width="BLOCK_W - 10"
        :height="BLOCK_H - 10"
        rx="5"
        fill="none"
        stroke="#ffffff"
        stroke-opacity="0.4"
        stroke-width="1"
      />
      <path :d="`M ${START.x + 12} ${START.y + 11} H ${START.x + 42}`" stroke="#fffdf0" stroke-width="2.2" stroke-linecap="round" opacity="0.62" />
      <text
        :x="startCenter.x"
        :y="GROUND - 11"
        font-family="KaTeX_Math"
        font-style="italic"
        font-weight="700"
        font-size="21"
        fill="#3b2503"
        text-anchor="middle"
      >
        m
      </text>

      <!-- 恒力 F：从物块几何中心出发 -->
      <CourseArrow
        :from="{ x: startCenter.x, y: startCenter.y }"
        :to="{ x: startCenter.x + 150, y: startCenter.y }"
        stroke="var(--c-force)"
        :stroke-width="3.4"
      />
      <text :x="startCenter.x + 165" :y="startCenter.y + 8" font-family="KaTeX_Math" font-style="italic" font-weight="600" font-size="24" fill="var(--c-force)">
        F
      </text>

      <!-- 速度：画在物块上方旁侧；v₂ 箭头比 v₁ 长，体现速度增大 -->
      <CourseArrow :from="{ x: 78, y: 100 }" :to="{ x: 148, y: 100 }" stroke="var(--c-velocity)" :stroke-width="2.8" />
      <text x="113" y="88" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-velocity)" text-anchor="middle">
        <tspan>v</tspan>
        <tspan dy="4" font-family="KaTeX_Main" font-style="normal" font-size="14">1</tspan>
      </text>

      <CourseArrow :from="{ x: 466, y: 100 }" :to="{ x: 582, y: 100 }" stroke="var(--c-velocity)" :stroke-width="2.8" />
      <text x="524" y="88" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-velocity)" text-anchor="middle">
        <tspan>v</tspan>
        <tspan dy="4" font-family="KaTeX_Main" font-style="normal" font-size="14">2</tspan>
      </text>

      <!-- 位移 l：两端对准两个位置的几何中心 -->
      <line :x1="startCenter.x" y1="182" :x2="startCenter.x" y2="222" stroke="#93c5fd" stroke-opacity="0.55" stroke-width="1.6" />
      <line :x1="endCenter.x" y1="182" :x2="endCenter.x" y2="222" stroke="#fcd34d" stroke-opacity="0.55" stroke-width="1.6" />
      <line
        :x1="startCenter.x"
        y1="214"
        :x2="endCenter.x"
        y2="214"
        stroke="#fbbf24"
        stroke-width="8"
        stroke-linecap="round"
        opacity="0.2"
        filter="url(#fw-soft)"
      />
      <line :x1="startCenter.x" y1="214" :x2="endCenter.x" y2="214" stroke="url(#fw-bracket)" stroke-width="2.4" />
      <line :x1="startCenter.x" y1="206" :x2="startCenter.x" y2="222" stroke="#fbbf24" stroke-width="2.4" stroke-linecap="round" />
      <line :x1="endCenter.x" y1="206" :x2="endCenter.x" y2="222" stroke="#f472b6" stroke-width="2.4" stroke-linecap="round" />
      <rect
        :x="(startCenter.x + endCenter.x) / 2 - 15"
        y="194"
        width="30"
        height="22"
        rx="11"
        fill="#0a1630"
        fill-opacity="0.96"
        stroke="#e2a846"
        stroke-opacity="0.55"
      />
      <text
        :x="(startCenter.x + endCenter.x) / 2"
        y="211"
        font-family="KaTeX_Math"
        font-style="italic"
        font-weight="600"
        font-size="21"
        fill="#fde68a"
        text-anchor="middle"
      >
        l
      </text>
    </g>
    <rect x="1" y="1" width="718" height="230" rx="22" fill="none" stroke="url(#fw-rim)" stroke-width="1.6" />
  </svg>
</template>

<style scoped>
.fw-aura {
  transform-origin: center;
  transform-box: fill-box;
  animation: fw-breathe 3.6s ease-in-out infinite;
}

.fw-trail {
  animation: fw-march 1.7s linear infinite;
}

@keyframes fw-breathe {
  0%,
  100% {
    opacity: 0.72;
    transform: scale(0.94);
  }

  50% {
    opacity: 1;
    transform: scale(1.05);
  }
}

@keyframes fw-march {
  to {
    stroke-dashoffset: -28;
  }
}

@media (prefers-reduced-motion: reduce) {
  .fw-aura,
  .fw-trail {
    animation: none;
  }
}
</style>
