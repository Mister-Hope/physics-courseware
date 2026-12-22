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
    <path
      d="M 86 60 L 334 60 L 210 330 Z"
      fill="color-mix(in srgb, var(--c-text-dim) 4%, transparent)"
      stroke="var(--c-neutral-500)"
      stroke-width="2"
      stroke-linejoin="round"
    />
    <line x1="86" y1="60" x2="156" y2="60" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.7" />
    <path d="M 146 60 A 60 60 0 0 1 111.4 114.5" fill="none" stroke="var(--c-text-dim)" stroke-width="1.5" />
    <text x="132" y="93" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text-dim)" text-anchor="middle">α</text>
    <line x1="210" y1="150" x2="141" y2="150" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.6" />
    <line x1="210" y1="255" x2="189" y2="255" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-dasharray="5 5" opacity="0.6" />
    <circle :cx="A.x" :cy="A.y" r="12" fill="color-mix(in srgb, var(--c-accent) 28%, transparent)" stroke="var(--c-accent)" stroke-width="1.8" />
    <circle :cx="B.x" :cy="B.y" r="10" fill="color-mix(in srgb, var(--c-accent) 28%, transparent)" stroke="var(--c-accent)" stroke-width="1.8" />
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
