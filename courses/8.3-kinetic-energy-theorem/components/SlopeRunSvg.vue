<script setup lang="ts">
/** 第 25 页：滑块从 A 沿粗糙水平面滑行 L = 4 m 到 B，再冲上倾角 30° 的光滑斜面。 题目情境示意：水平段、斜面、A/B 点、初速度 v0 与斜面上的最大高度 h。 */
</script>

<template>
  <div class="slope-run">
    <svg viewBox="0 0 620 300" role="img" aria-label="滑块从 A 沿粗糙水平面滑到 B，再冲上 30 度光滑斜面的示意图">
      <SurfaceHatch :from="{ x: 30, y: 240 }" :to="{ x: 300, y: 240 }" side="below" :thickness="10" :gap="22" />
      <SurfaceHatch :from="{ x: 300, y: 240 }" :to="{ x: 490, y: 130 }" side="below" :thickness="10" :gap="22" />
      <line x1="40" y1="240" x2="300" y2="240" stroke="var(--c-accent)" stroke-width="3.2" stroke-linecap="round" />
      <line x1="300" y1="240" x2="490" y2="130.3" stroke="var(--c-accent)" stroke-width="3.2" stroke-linecap="round" />
      <line x1="300" y1="240" x2="390" y2="240" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 5" />
      <path d="M 355 240 A 55 55 0 0 0 347.6 212.5" fill="none" stroke="var(--c-text-dim)" stroke-width="2" />
      <text x="357" y="233" font-family="KaTeX_Math" font-style="italic" font-size="20" fill="var(--c-text)">θ</text>
      <rect x="70" y="210" width="44" height="30" rx="4" fill="var(--c-accent)" fill-opacity="0.22" stroke="var(--c-accent)" stroke-width="2.5" />
      <CourseArrow :from="{ x: 150, y: 205 }" :to="{ x: 228, y: 205 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text x="168" y="194" font-size="20" fill="var(--c-velocity)">
        <tspan font-family="KaTeX_Math" font-style="italic">v</tspan><tspan font-family="KaTeX_Math" font-style="italic" font-size="14" dy="4">0</tspan>
      </text>
      <text x="92" y="274" font-size="20" fill="var(--c-text)" text-anchor="middle">A</text>
      <text x="300" y="274" font-size="20" fill="var(--c-text)" text-anchor="middle">B</text>
      <line x1="440" y1="159.2" x2="440" y2="240" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-dasharray="5 4" />
      <text x="450" y="208" font-family="KaTeX_Math" font-style="italic" font-size="22" fill="var(--c-text)">h</text>
      <rect
        x="409.5"
        y="131.2"
        width="46"
        height="30"
        rx="4"
        transform="rotate(-30 432.5 146.2)"
        fill="none"
        stroke="var(--c-accent-2)"
        stroke-width="2.2"
        stroke-dasharray="5 4"
      />
    </svg>
  </div>
</template>

<style scoped>
.slope-run {
  width: 100%;
  max-width: 620px;
  margin-inline: auto;
}

.slope-run svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
