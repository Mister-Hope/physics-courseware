<script setup lang="ts">
/** 第 24 页：倾角 θ = 37°、高 h = 1.2 m 的斜面，底端装有弹性挡板，物块从顶端由静止下滑。题目情境示意：斜面、物块、挡板、高度与倾角标注。 */
</script>

<template>
  <div class="incline-loop">
    <svg viewBox="0 0 520 300" role="img" aria-label="倾角 37 度、高 1.2 米的斜面，底端有弹性挡板，物块在顶端">
      <polygon points="50,250 330,250 330,40" fill="var(--c-accent-2)" fill-opacity="0.08" />
      <SurfaceHatch :from="{ x: 24, y: 250 }" :to="{ x: 470, y: 250 }" side="below" />
      <line x1="50" y1="250" x2="330" y2="40" stroke="var(--c-accent)" stroke-width="3.2" stroke-linecap="round" />
      <line x1="330" y1="250" x2="312" y2="226" stroke="var(--c-text)" stroke-width="5" stroke-linecap="round" />
      <path d="M 100 250 A 50 50 0 0 0 90 220" fill="none" stroke="var(--c-text-dim)" stroke-width="2" />
      <text x="68" y="242" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text)">θ</text>
      <line x1="360" y1="40" x2="360" y2="250" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-dasharray="6 5" />
      <line x1="350" y1="40" x2="370" y2="40" stroke="var(--c-text-dim)" stroke-width="1.8" />
      <line x1="350" y1="250" x2="370" y2="250" stroke="var(--c-text-dim)" stroke-width="1.8" />
      <text x="378" y="152" font-size="20" fill="var(--c-text)">
        <tspan font-family="KaTeX_Math" font-style="italic">h</tspan><tspan font-family="KaTeX_Main"> = 1.2 m</tspan>
      </text>
      <rect
        x="253"
        y="46.75"
        width="46"
        height="30"
        rx="4"
        transform="rotate(-36.87 276 61.75)"
        fill="var(--c-accent)"
        fill-opacity="0.22"
        stroke="var(--c-accent)"
        stroke-width="2.5"
      />
    </svg>
  </div>
</template>

<style scoped>
.incline-loop {
  width: 100%;
  max-width: 520px;
  margin-inline: auto;
}

.incline-loop svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
