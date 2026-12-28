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
    <defs>
      <radialGradient id="vc-arena" cx="50%" cy="46%" r="54%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.11" />
        <stop offset="58%" stop-color="var(--c-physics)" stop-opacity="0.045" />
        <stop offset="88%" stop-color="var(--c-velocity)" stop-opacity="0.07" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.02" />
      </radialGradient>
      <radialGradient id="vc-ball" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="36%" stop-color="var(--c-accent-light)" />
        <stop offset="72%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </radialGradient>
      <radialGradient id="vc-hub" cx="36%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="52%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </radialGradient>
      <radialGradient id="vc-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.34" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="vc-line" x1="0" y1="74" x2="0" y2="308" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="42%" stop-color="var(--c-neutral-200)" />
        <stop offset="72%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-accent-light)" />
      </linearGradient>
      <linearGradient id="vc-tube" x1="66" y1="100" x2="314" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-600)" />
        <stop offset="24%" stop-color="var(--c-neutral-200)" />
        <stop offset="42%" stop-color="#f8fafc" />
        <stop offset="58%" stop-color="var(--c-neutral-500)" />
        <stop offset="76%" stop-color="var(--c-neutral-200)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </linearGradient>
    </defs>
    <!-- 圆形场地径向渐染盘面（绳/杆为参考轨道，管内为水平圆面） -->
    <circle :cx="O.x" :cy="O.y" :r="R" fill="url(#vc-arena)" />
    <template v-if="model === 'tube'">
      <!-- 圆管：冷暖金属渐变双壁 + 壁面柔光与高光 -->
      <circle :cx="O.x" :cy="O.y" :r="R - 14" fill="none" stroke="var(--c-velocity)" stroke-width="9" opacity="0.12" />
      <circle :cx="O.x" :cy="O.y" :r="R + 14" fill="none" stroke="var(--c-velocity)" stroke-width="9" opacity="0.12" />
      <circle :cx="O.x" :cy="O.y" :r="R" fill="none" stroke="var(--c-neutral-700)" stroke-width="31" opacity="0.7" />
      <circle :cx="O.x" :cy="O.y" :r="R - 14" fill="none" stroke="url(#vc-tube)" stroke-width="5.6" />
      <circle :cx="O.x" :cy="O.y" :r="R + 14" fill="none" stroke="url(#vc-tube)" stroke-width="5.6" />
      <circle
        :cx="O.x"
        :cy="O.y"
        :r="R - 11.4"
        fill="none"
        stroke="#ffffff"
        stroke-width="1.1"
        opacity="0.42"
        stroke-dasharray="88 470"
        stroke-dashoffset="-214"
      />
      <circle
        :cx="O.x"
        :cy="O.y"
        :r="R + 16.8"
        fill="none"
        stroke="#ffffff"
        stroke-width="1.1"
        opacity="0.36"
        stroke-dasharray="110 490"
        stroke-dashoffset="-246"
      />
    </template>
    <template v-else>
      <!-- 参考圆周：冷蓝柔光底 + 虚线轨迹 + 内侧点状辅助圈 -->
      <circle :cx="O.x" :cy="O.y" :r="R" fill="none" stroke="var(--c-velocity)" stroke-width="13" opacity="0.09" />
      <circle :cx="O.x" :cy="O.y" :r="R - 16" fill="none" stroke="var(--c-velocity-light)" stroke-width="1.2" stroke-dasharray="2.6 8" opacity="0.32" />
      <circle :cx="O.x" :cy="O.y" :r="R" fill="none" stroke="var(--c-neutral-300)" stroke-width="2" stroke-dasharray="8 8" opacity="0.72" />
    </template>
    <template v-if="model === 'rope'">
      <!-- 细绳：冷白柔光底 + 渐变纤维 + 并行受光丝 -->
      <line :x1="O.x" :y1="O.y" :x2="ball.x" :y2="ball.y" stroke="var(--c-velocity)" stroke-width="10" opacity="0.13" stroke-linecap="round" />
      <line :x1="O.x" :y1="O.y" :x2="ball.x" :y2="ball.y" stroke="url(#vc-line)" stroke-width="2.8" stroke-linecap="round" />
      <line :x1="O.x - 1.2" :y1="O.y" :x2="ball.x - 1.2" :y2="ball.y" stroke="#ffffff" stroke-width="0.9" opacity="0.5" stroke-linecap="round" />
    </template>
    <template v-if="model === 'rod'">
      <!-- 轻杆：金属杆身：暗边 + 渐变主体 + 纵向高光 -->
      <line :x1="O.x" :y1="O.y" :x2="ball.x" :y2="ball.y" stroke="#020617" stroke-width="10" opacity="0.55" stroke-linecap="round" />
      <line :x1="O.x" :y1="O.y" :x2="ball.x" :y2="ball.y" stroke="url(#vc-line)" stroke-width="7.2" stroke-linecap="round" />
      <line :x1="O.x - 1.7" :y1="O.y" :x2="ball.x - 1.7" :y2="ball.y" stroke="#ffffff" stroke-width="1.5" opacity="0.62" stroke-linecap="round" />
      <line :x1="O.x + 2.1" :y1="O.y" :x2="ball.x + 2.1" :y2="ball.y" stroke="var(--c-neutral-700)" stroke-width="1.1" opacity="0.6" stroke-linecap="round" />
    </template>
    <!-- 悬点：柔光光晕 + 双圈轮毂 -->
    <circle :cx="O.x" :cy="O.y" r="11" fill="var(--c-velocity)" opacity="0.18" />
    <circle :cx="O.x" :cy="O.y" r="4.9" fill="var(--c-bg-soft)" stroke="var(--c-neutral-200)" stroke-width="1.4" />
    <circle :cx="O.x" :cy="O.y" r="2" fill="var(--c-neutral-200)" />
    <text :x="O.x - 12" :y="O.y + 22" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-neutral-300)" text-anchor="end">O</text>
    <!-- 小球：外圈光晕 + 径向立体金球 + 高光 -->
    <circle :cx="ball.x" :cy="ball.y" r="30" fill="url(#vc-glow)" />
    <circle :cx="ball.x" :cy="ball.y" r="21" fill="none" stroke="var(--c-accent)" stroke-width="1.4" opacity="0.26" stroke-dasharray="2.4 4" />
    <circle :cx="ball.x" :cy="ball.y" r="16" fill="url(#vc-ball)" stroke="var(--c-accent-light)" stroke-width="2" />
    <circle :cx="ball.x - 5.2" :cy="ball.y - 6" r="3.8" fill="#ffffff" opacity="0.64" />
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
