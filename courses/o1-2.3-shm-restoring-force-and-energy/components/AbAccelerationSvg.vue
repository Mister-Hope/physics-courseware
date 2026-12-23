<!-- 第 10 页：A、B 两点加速度求平衡位置；初始只给 A、B 与 AB 长度，加速度箭头与 O 随点击出现 -->
<script setup lang="ts">
const { showO = false, showAccel = false } = defineProps<{
  showO?: boolean;
  showAccel?: boolean;
}>();

const A = { x: 64, y: 140 };
const B = { x: 400, y: 140 };
const O = { x: 198, y: 140 };
const ARROW_LEN = 78;
const aATo = { x: A.x + ARROW_LEN, y: A.y };
const aBTo = { x: B.x - ARROW_LEN, y: B.y };
const totalY = 200;
const partY = 252;
</script>

<template>
  <svg viewBox="0 0 460 300" class="em-ab-svg" role="img" aria-label="A、B 两点加速度方向与平衡位置示意图">
    <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="var(--c-border-glow)" stroke-width="7" opacity="0.13" stroke-linecap="round" />
    <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="var(--c-border-glow)" stroke-width="2" />
    <circle :cx="A.x" :cy="A.y" r="14" fill="var(--c-accent-2)" opacity="0.16" />
    <circle :cx="B.x" :cy="B.y" r="14" fill="var(--c-accent-2)" opacity="0.16" />
    <circle :cx="A.x" :cy="A.y" r="6" fill="var(--c-accent-2)" />
    <circle :cx="B.x" :cy="B.y" r="6" fill="var(--c-accent-2)" />
    <circle :cx="A.x - 1.7" :cy="A.y - 1.8" r="1.7" fill="#fff" opacity="0.55" />
    <circle :cx="B.x - 1.7" :cy="B.y - 1.8" r="1.7" fill="#fff" opacity="0.55" />
    <text :x="A.x" :y="A.y - 24" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text)">A</text>
    <text :x="B.x" :y="B.y - 24" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-text)">B</text>
    <g v-if="showAccel">
      <CourseArrow :from="A" :to="aATo" stroke="var(--c-accent-2)" stroke-width="3" />
      <CourseArrow :from="B" :to="aBTo" stroke="var(--c-accent-2)" stroke-width="3" />
      <text :x="A.x + ARROW_LEN / 2" :y="A.y - 14" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent-2)">
        a<tspan font-family="KaTeX_Math" font-size="16" font-style="italic" dy="5">A</tspan>
      </text>
      <text :x="B.x - ARROW_LEN / 2" :y="B.y - 14" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent-2)">
        a<tspan font-family="KaTeX_Math" font-size="16" font-style="italic" dy="5">B</tspan>
      </text>
    </g>
    <line :x1="A.x" :y1="totalY" :x2="B.x" :y2="totalY" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <line :x1="A.x" :y1="totalY - 10" :x2="A.x" :y2="totalY + 10" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <line :x1="B.x" :y1="totalY - 10" :x2="B.x" :y2="totalY + 10" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <text :x="(A.x + B.x) / 2" :y="totalY + 30" text-anchor="middle" font-family="KaTeX_Main" font-size="22" fill="var(--c-text-dim)">10 cm</text>
    <g v-if="showO">
      <circle :cx="O.x" :cy="O.y" r="16" fill="var(--c-accent)" opacity="0.18" />
      <circle :cx="O.x" :cy="O.y" r="7" fill="var(--c-accent)" />
      <circle :cx="O.x - 2" :cy="O.y - 2.1" r="1.8" fill="#fff" opacity="0.55" />
      <text :x="O.x" :y="O.y - 26" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-accent)">O</text>
      <line :x1="A.x" :y1="partY" :x2="O.x" :y2="partY" stroke="var(--c-text-dim)" stroke-width="1.6" />
      <line :x1="O.x" :y1="partY" :x2="B.x" :y2="partY" stroke="var(--c-text-dim)" stroke-width="1.6" />
      <line :x1="A.x" :y1="partY - 10" :x2="A.x" :y2="partY + 10" stroke="var(--c-text-dim)" stroke-width="1.6" />
      <line :x1="O.x" :y1="partY - 10" :x2="O.x" :y2="partY + 10" stroke="var(--c-text-dim)" stroke-width="1.6" />
      <line :x1="B.x" :y1="partY - 10" :x2="B.x" :y2="partY + 10" stroke="var(--c-text-dim)" stroke-width="1.6" />
      <text :x="(A.x + O.x) / 2" :y="partY + 32" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text-dim)">
        x<tspan font-family="KaTeX_Math" font-size="14" font-style="italic" dy="5">A</tspan
        ><tspan font-family="KaTeX_Main" font-size="21" font-style="normal" dy="-5">=4 cm</tspan>
      </text>
      <text :x="(O.x + B.x) / 2" :y="partY + 32" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text-dim)">
        x<tspan font-family="KaTeX_Math" font-size="14" font-style="italic" dy="5">B</tspan
        ><tspan font-family="KaTeX_Main" font-size="21" font-style="normal" dy="-5">=6 cm</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.em-ab-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
