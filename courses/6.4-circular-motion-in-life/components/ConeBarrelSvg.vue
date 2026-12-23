<script setup lang="ts">
// 第 28 页：倒圆锥筒内不同高度的 a、b 两球做水平圆周运动（剖面）。
// showForces：画出 a 球受到的重力和内壁支持力；α 为筒壁与水平面的夹角。
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const A = { x: 141, y: 150 };
const B = { x: 189, y: 255 };
/** 筒壁与水平面夹角 α 的余弦、正弦：由左壁从 (86,60) 到 (210,330) 得到。 */
const KX = 124 / 298.1;
const KY = 270 / 298.1;
const normalA = { x: A.x + 58 * KY, y: A.y - 58 * KX };
const normalB = { x: B.x + 46 * KY, y: B.y - 46 * KX };
</script>

<template>
  <svg viewBox="0 0 420 360" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cone-shell" x1="86" y1="60" x2="334" y2="330" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.17" />
        <stop offset="36%" stop-color="var(--c-neutral-700)" stop-opacity="0.1" />
        <stop offset="72%" stop-color="var(--c-physics)" stop-opacity="0.11" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.07" />
      </linearGradient>
      <linearGradient id="cone-rim" x1="86" y1="60" x2="334" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="34%" stop-color="#f1f5f9" />
        <stop offset="56%" stop-color="var(--c-neutral-200)" />
        <stop offset="82%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </linearGradient>
      <linearGradient id="cone-wall-l" x1="86" y1="60" x2="210" y2="330" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="45%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </linearGradient>
      <linearGradient id="cone-wall-r" x1="334" y1="60" x2="210" y2="330" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="48%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <radialGradient id="cone-ball" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="38%" stop-color="var(--c-accent-light)" />
        <stop offset="74%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </radialGradient>
      <radialGradient id="cone-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.42" />
        <stop offset="62%" stop-color="var(--c-accent)" stop-opacity="0.15" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="cone-ball-b" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#ecfeff" />
        <stop offset="38%" stop-color="var(--c-velocity-light)" />
        <stop offset="74%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="#1e3a8a" />
      </radialGradient>
    </defs>
    <!-- 倒锥筒：径向渐染玻璃壁 + 椭圆筒口金属亮边 + 受光左壁/暗部右壁 -->
    <path
      d="M 86 60 L 334 60 L 210 330 Z"
      fill="url(#cone-shell)"
      stroke="var(--c-neutral-500)"
      stroke-width="2"
      stroke-linejoin="round"
    />
    <path d="M 86 60 L 334 60 L 210 330 Z" fill="none" stroke="var(--c-velocity)" stroke-width="9" stroke-linejoin="round" opacity="0.09" />
    <line x1="86" y1="60" x2="334" y2="60" stroke="url(#cone-rim)" stroke-width="4.2" stroke-linecap="round" />
    <line x1="90" y1="61.4" x2="330" y2="61.4" stroke="#ffffff" stroke-width="1.1" opacity="0.52" stroke-linecap="round" />
    <line x1="86" y1="60" x2="210" y2="330" stroke="url(#cone-wall-l)" stroke-width="2.6" stroke-linecap="round" />
    <line x1="334" y1="60" x2="210" y2="330" stroke="url(#cone-wall-r)" stroke-width="2.6" stroke-linecap="round" />
    <line x1="89" y1="65" x2="208" y2="322" stroke="#ffffff" stroke-width="1" opacity="0.35" stroke-linecap="round" />
    <!-- 筒口内沿水平虚线与 α 角 -->
    <line x1="86" y1="60" x2="156" y2="60" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.7" />
    <path d="M 146 60 A 60 60 0 0 1 111.4 114.5" fill="none" stroke="var(--c-accent)" stroke-width="7" opacity="0.16" />
    <path d="M 146 60 A 60 60 0 0 1 111.4 114.5" fill="none" stroke="var(--c-accent-light)" stroke-width="1.8" />
    <text x="132" y="93" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-accent-light)" text-anchor="middle">α</text>
    <!-- 竖直转轴 -->
    <line x1="210" y1="58" x2="210" y2="332" stroke="var(--c-neutral-500)" stroke-width="1.6" stroke-dasharray="7 6" opacity="0.55" />
    <circle cx="210" cy="60" r="3.4" fill="var(--c-neutral-200)" />
    <circle cx="210" cy="330" r="3.4" fill="var(--c-neutral-300)" />
    <!-- a、b 两个水平圆轨道（冷蓝柔光 + 亮蓝虚线椭圆）：a 半径大、b 半径小且更靠下 -->
    <ellipse cx="210" cy="150" rx="69" ry="13.8" fill="var(--c-velocity)" opacity="0.035" />
    <ellipse cx="210" cy="150" rx="69" ry="13.8" fill="none" stroke="var(--c-velocity)" stroke-width="9" opacity="0.1" />
    <ellipse cx="210" cy="150" rx="69" ry="13.8" fill="none" stroke="var(--c-velocity-light)" stroke-width="2.2" stroke-dasharray="6.5 5.5" opacity="0.7" />
    <ellipse cx="210" cy="255" rx="21" ry="4.2" fill="var(--c-velocity)" opacity="0.04" />
    <ellipse cx="210" cy="255" rx="21" ry="4.2" fill="none" stroke="var(--c-velocity)" stroke-width="7" opacity="0.1" />
    <ellipse cx="210" cy="255" rx="21" ry="4.2" fill="none" stroke="var(--c-velocity-light)" stroke-width="2" stroke-dasharray="4.5 4" opacity="0.72" />
    <!-- a、b 半径辅助线 -->
    <line x1="210" y1="150" x2="141" y2="150" stroke="var(--c-neutral-300)" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.66" />
    <line x1="210" y1="255" x2="189" y2="255" stroke="var(--c-neutral-300)" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.66" />
    <!-- 两个小球：光晕 + 径向立体球（a 暖金 / b 冷蓝区分层次）+ 高光 -->
    <circle :cx="A.x" :cy="A.y" r="26" fill="url(#cone-halo)" />
    <circle :cx="A.x" :cy="A.y" r="15" fill="none" stroke="var(--c-accent)" stroke-width="1.2" opacity="0.32" />
    <circle :cx="A.x" :cy="A.y" r="12" fill="url(#cone-ball)" stroke="var(--c-accent-light)" stroke-width="1.5" />
    <circle :cx="A.x - 3.8" :cy="A.y - 4.3" r="2.8" fill="#ffffff" opacity="0.74" />
    <circle :cx="B.x" :cy="B.y" r="22" fill="url(#cone-halo)" opacity="0.85" />
    <circle :cx="B.x" :cy="B.y" r="13" fill="none" stroke="var(--c-velocity-light)" stroke-width="1.2" opacity="0.38" />
    <circle :cx="B.x" :cy="B.y" r="10" fill="url(#cone-ball-b)" stroke="var(--c-velocity-light)" stroke-width="1.4" />
    <circle :cx="B.x - 3.1" :cy="B.y - 3.4" r="2.4" fill="#ffffff" opacity="0.8" />
    <text
      :x="A.x - 25"
      :y="A.y - 12"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      fill="var(--c-text-dim)"
      text-anchor="end"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      a
    </text>
    <text
      :x="B.x + 18"
      :y="B.y + 30"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      fill="var(--c-text-dim)"
      text-anchor="start"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      b
    </text>
    <text
      x="174"
      y="169"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="15"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <text x="183" y="174" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-text-dim)" text-anchor="middle">a</text>
    <g v-if="showForces">
      <CourseArrow :from="A" :to="normalA" stroke="var(--c-velocity)" :stroke-width="3" />
      <CourseArrow :from="A" :to="{ x: A.x, y: A.y + 52 }" stroke="var(--c-force)" :stroke-width="3" />
      <text
        :x="normalA.x + 12"
        :y="normalA.y - 5"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-velocity)"
        text-anchor="start"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text
        :x="normalA.x + 21"
        :y="normalA.y - 1"
        dy="4"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="11"
        fill="var(--c-velocity)"
        text-anchor="start"
      >
        N
      </text>
      <text
        :x="A.x + 16"
        :y="A.y + 54"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-force)"
        text-anchor="start"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        G
      </text>
      <CourseArrow :from="B" :to="normalB" stroke="var(--c-velocity)" :stroke-width="2.6" />
      <CourseArrow :from="B" :to="{ x: B.x, y: B.y + 46 }" stroke="var(--c-force)" :stroke-width="2.6" />
    </g>
  </svg>
</template>
