<script setup lang="ts">
// 第 20–23 页：竖直平面内最高点的绳—球、杆—球、圆管模型。
// force：约束力方向；none 不画约束力，down 向下，up 向上。showGravity：画重力。
const {
  model = "rope",
  position = "top",
  force = "none",
  showGravity = false,
} = defineProps<{
  model?: "rope" | "rod" | "tube";
  position?: "top" | "bottom";
  force?: "none" | "up" | "down";
  showGravity?: boolean;
}>();

const O = { x: 190, y: 190 };
const R = 110;
const ball = { x: O.x, y: position === "top" ? O.y - R : O.y + R };
const isTop = position === "top";
const forceLength = force === "down" && model === "rope" ? 50 : 62;
const forceEnd = { x: ball.x, y: ball.y + (force === "down" ? forceLength : -forceLength) };
const gravityEnd = { x: ball.x, y: ball.y + 72 };
</script>

<template>
  <svg viewBox="0 0 380 400" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" :aria-label="`${model}模型`">
    <template v-if="model === 'tube'">
      <circle :cx="O.x" :cy="O.y" :r="R - 14" fill="none" stroke="var(--c-neutral-400)" stroke-width="1.8" />
      <circle :cx="O.x" :cy="O.y" :r="R + 14" fill="none" stroke="var(--c-neutral-400)" stroke-width="1.8" />
    </template>
    <circle v-else :cx="O.x" :cy="O.y" :r="R" fill="none" stroke="var(--c-text-dim)" stroke-width="1.5" stroke-dasharray="6 7" opacity="0.65" />
    <line v-if="model === 'rope'" :x1="O.x" :y1="O.y" :x2="ball.x" :y2="ball.y" stroke="var(--c-neutral-400)" stroke-width="2.2" />
    <line v-if="model === 'rod'" :x1="O.x" :y1="O.y" :x2="ball.x" :y2="ball.y" stroke="var(--c-neutral-400)" stroke-width="6" stroke-linecap="round" />
    <circle :cx="O.x" :cy="O.y" r="3.6" fill="var(--c-text-dim)" />
    <text :x="O.x - 12" :y="O.y + 20" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text-dim)" text-anchor="end">O</text>
    <circle :cx="ball.x" :cy="ball.y" r="16" fill="color-mix(in srgb, var(--c-accent) 26%, transparent)" stroke="var(--c-accent)" stroke-width="2" />
    <g v-if="showGravity">
      <CourseArrow :from="ball" :to="gravityEnd" stroke="var(--c-force)" :stroke-width="3" />
      <text
        :x="ball.x - 16"
        :y="ball.y + 80"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        fill="var(--c-force)"
        text-anchor="end"
        stroke="var(--c-bg-soft)"
        stroke-width="3"
        paint-order="stroke"
      >
        G
      </text>
    </g>
    <g v-if="force !== 'none'">
      <CourseArrow :from="ball" :to="forceEnd" stroke="var(--c-velocity)" :stroke-width="3" />
      <text
        :x="ball.x + 18"
        :y="isTop ? (force === 'down' ? ball.y + 58 : ball.y - 48) : ball.y - 50"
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
        :x="ball.x + 25"
        :y="isTop ? (force === 'down' ? ball.y + 62 : ball.y - 44) : ball.y - 46"
        dy="4"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="11"
        fill="var(--c-velocity)"
      >
        {{ model === "rope" ? "T" : "N" }}
      </text>
    </g>
  </svg>
</template>
