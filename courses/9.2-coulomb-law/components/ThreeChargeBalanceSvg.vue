<script setup lang="ts">
// 9.2 第15页 拓展：三电荷静力平衡。step 0 干净题目图；step 1 由 C 的平衡定量位；step 2 由 A 的平衡定电性与电荷量。
const { step = 0 } = defineProps<{ step?: number }>();
const A = { x: 100, y: 94 };
const B = { x: 440, y: 94 };
const C = { x: A.x + (340 * 2) / 3, y: 94 };
</script>

<template>
  <div class="three-charge-host">
    <svg viewBox="0 0 540 178" width="100%" xmlns="http://www.w3.org/2000/svg">
      <line x1="42" y1="94" x2="500" y2="94" stroke="var(--c-line)" stroke-width="1.5" />
      <g v-if="step >= 2">
        <CourseArrow :from="A" :to="{ x: 44, y: 94 }" stroke="var(--c-force)" :stroke-width="2.4" />
        <CourseArrow :from="A" :to="{ x: 158, y: 94 }" stroke="var(--c-force)" :stroke-width="2.4" />
        <text x="66" y="76" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-force)">
          F<tspan font-size="10" dy="3">BA</tspan>
        </text>
        <text x="136" y="76" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="15" fill="var(--c-force)">
          F<tspan font-size="10" dy="3">CA</tspan>
        </text>
      </g>
      <g v-if="step >= 1">
        <line x1="100" y1="136" x2="326.67" y2="136" stroke="var(--c-accent)" stroke-width="1.2" stroke-dasharray="4 4" />
        <line x1="326.67" y1="136" x2="440" y2="136" stroke="var(--c-accent)" stroke-width="1.2" stroke-dasharray="4 4" />
        <text x="213" y="159" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-accent)">2L/3</text>
        <text x="383" y="159" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-accent)">L/3</text>
      </g>
      <CourseArrow v-if="step >= 1" :from="C" :to="{ x: C.x - 54, y: 94 }" stroke="var(--c-force)" :stroke-width="2.4" />
      <CourseArrow v-if="step >= 1" :from="C" :to="{ x: C.x + 54, y: 94 }" stroke="var(--c-force)" :stroke-width="2.4" />
      <circle :cx="A.x" :cy="A.y" r="19" fill="var(--c-danger)" />
      <circle :cx="B.x" :cy="B.y" r="15" fill="var(--c-danger)" />
      <text :x="A.x" :y="A.y + 1" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-size="20" fill="var(--c-bg)">+</text>
      <text :x="B.x" :y="B.y + 1" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-size="18" fill="var(--c-bg)">+</text>
      <g v-if="step >= 1">
        <circle
          :cx="C.x"
          :cy="C.y"
          r="16"
          :fill="step >= 2 ? 'var(--c-velocity)' : 'var(--c-surface-solid)'"
          :stroke="step >= 2 ? 'var(--c-velocity)' : 'var(--c-accent)'"
          stroke-width="2"
          :stroke-dasharray="step >= 2 ? undefined : '4 3'"
        />
        <text
          v-if="step >= 2"
          :x="C.x"
          :y="C.y + 1"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="KaTeX_Main"
          font-size="20"
          fill="var(--c-bg)"
        >
          −
        </text>
        <text
          v-else
          :x="C.x"
          :y="C.y + 1"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="18"
          fill="var(--c-accent)"
        >
          ?
        </text>
      </g>
      <text :x="A.x" y="46" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">A</text>
      <text :x="B.x" y="46" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">B</text>
      <text :x="A.x" y="126" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-danger)">+4q</text>
      <text :x="B.x" y="126" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-danger)">+q</text>
      <text v-if="step >= 2" :x="C.x" y="46" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-velocity)">
        −4q/9
      </text>
      <text v-if="step >= 1" :x="C.x" y="126" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">C</text>
      <text x="270" y="24" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="16" fill="var(--c-text-dim)">L</text>
      <line x1="100" y1="18" x2="440" y2="18" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <line x1="100" y1="13" x2="100" y2="23" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <line x1="440" y1="13" x2="440" y2="23" stroke="var(--c-text-dim)" stroke-width="1.2" />
    </svg>
  </div>
</template>

<style scoped>
.three-charge-host {
  width: 100%;
  max-width: 660px;
  margin: 0 auto;
}
</style>
