<script setup lang="ts">
// 第 28 页：圆锥摆。小球在水平面内做匀速圆周运动，悬线与竖直方向成 θ。
// showForces：画出拉力、重力和二者的合力（指向圆心）。
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const P = { x: 250, y: 42 };
const C = { x: 372, y: 205 };
const O = { x: 250, y: 205 };
/** 拉力大小使竖直分量与重力箭头等长，便于看出合力水平。 */
const T = { x: 305.7, y: 114.8 };
const G = { x: 372, y: 295 };
const N = { x: 305.7, y: 205 };
</script>

<template>
  <svg viewBox="0 0 520 360" width="100%" xmlns="http://www.w3.org/2000/svg">
    <line x1="187" y1="42" x2="313" y2="42" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-linecap="round" />
    <circle :cx="P.x" :cy="P.y" r="3.8" fill="var(--c-text-dim)" />
    <line :x1="P.x" :y1="P.y" :x2="O.x" :y2="O.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="6 5" opacity="0.65" />
    <line :x1="O.x" :y1="O.y" :x2="C.x" :y2="C.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="6 5" opacity="0.65" />
    <line :x1="P.x" :y1="P.y" :x2="C.x" :y2="C.y" stroke="var(--c-velocity)" stroke-width="2.3" stroke-linecap="round" />
    <path d="M 250 100 A 58 58 0 0 0 291.5 88.6" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text x="271" y="108" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text-dim)" text-anchor="middle">θ</text>
    <text
      x="315"
      y="100"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="18"
      fill="var(--c-velocity)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      L
    </text>
    <text
      x="310"
      y="195"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      fill="var(--c-text-dim)"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      r
    </text>
    <text :x="O.x" :y="O.y + 26" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text-dim)" text-anchor="middle">O</text>
    <circle :cx="C.x" :cy="C.y" r="15" fill="color-mix(in srgb, var(--c-accent) 26%, transparent)" stroke="var(--c-accent)" stroke-width="1.8" />
    <g v-if="showForces">
      <line :x1="T.x" :y1="T.y" :x2="N.x" :y2="N.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.75" />
      <line :x1="G.x" :y1="G.y" :x2="N.x" :y2="N.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.75" />
      <CourseArrow :from="C" :to="T" stroke="var(--c-velocity)" :stroke-width="3" />
      <CourseArrow :from="C" :to="G" stroke="var(--c-force)" :stroke-width="3" />
      <CourseArrow :from="C" :to="N" stroke="var(--c-accent)" :stroke-width="3.3" />
      <text
        x="278"
        y="151"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-velocity)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text x="278" y="155" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-velocity)" text-anchor="end">T</text>
      <text
        :x="G.x + 8"
        :y="G.y + 8"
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
      <text
        :x="N.x + 8"
        :y="N.y + 26"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-accent)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        F
      </text>
      <text :x="N.x + 8" :y="N.y + 30" dy="4" font-family="KaTeX_Math" font-style="italic" font-size="11" fill="var(--c-accent)" text-anchor="middle">n</text>
    </g>
  </svg>
</template>
