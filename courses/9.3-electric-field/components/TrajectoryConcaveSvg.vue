<script setup lang="ts">
// 9.3 第16页：电场中曲线运动的受力方向。step 0 干净轨迹+初速度；step 1 静电力指向凹侧；step 2 叠加向右的匀强电场，判定正电荷。
const { step = 0 } = defineProps<{ step?: number }>();
const pts = Array.from({ length: 25 }, (_, i) => {
  const t = i / 24;
  return `${i === 0 ? "M" : "L"} ${(68 + 285 * t * t).toFixed(1)} ${(26 + 198 * t).toFixed(1)}`;
});
const trajectory = pts.join(" ");
const P = { x: 68 + 285 * 0.55 * 0.55, y: 26 + 198 * 0.55 };
const fieldY = [40, 82, 174, 216];
</script>

<template>
  <div class="trajectory-host">
    <svg viewBox="0 0 520 252" width="100%" xmlns="http://www.w3.org/2000/svg">
      <g v-if="step >= 2" opacity="0.62">
        <CourseArrow v-for="y in fieldY" :key="y" :from="{ x: 18, y }" :to="{ x: 502, y }" stroke="var(--c-field)" :stroke-width="2" />
        <text x="480" y="27" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-field)">E</text>
      </g>
      <path :d="trajectory" fill="none" stroke="var(--c-text)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="68" cy="26" r="8" fill="var(--c-accent)" stroke="var(--c-bg)" stroke-width="1.5" />
      <CourseArrow :from="{ x: 44, y: 32 }" :to="{ x: 44, y: 92 }" stroke="var(--c-accent)" :stroke-width="2.6" />
      <text x="22" y="76" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-accent)">
        v<tspan font-size="12" dy="4">0</tspan>
      </text>
      <g v-if="step >= 1">
        <CourseArrow :from="P" :to="{ x: P.x + 108, y: P.y }" stroke="var(--c-force)" :stroke-width="3" />
        <text :x="P.x + 112" :y="P.y - 10" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-force)">F</text>
        <text x="320" y="199" text-anchor="middle" font-family="KaTeX_Main" font-size="15" fill="var(--c-accent)">凹侧</text>
      </g>
      <text v-if="step >= 2" x="88" y="20" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">q &gt; 0</text>
    </svg>
  </div>
</template>

<style scoped>
.trajectory-host {
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
}
</style>
