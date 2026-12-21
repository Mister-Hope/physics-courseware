<!-- 第 7 页：同一物体先向东、后向西。初态、末态两行；v 常显，p 与 p′ 点击后出现。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 330" width="400" height="330" class="course-fig" role="img" aria-label="物体先向东运动、后向西运动，初态与末态的速度、动量箭头方向相反">
    <text x="8" y="38" fill="var(--c-text-dim)" font-size="17">初态</text>
    <circle cx="130" cy="98" r="26" fill="#94a3b8" opacity="0.42" />
    <circle cx="130" cy="98" r="26" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <CourseArrow :from="{ x: 166, y: 78 }" :to="{ x: 352, y: 78 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="259" y="66" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v</text>
    <g v-show="showP">
      <CourseArrow :from="{ x: 166, y: 122 }" :to="{ x: 352, y: 122 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="259" y="154" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p</text>
    </g>

    <text x="8" y="196" fill="var(--c-text-dim)" font-size="17">末态</text>
    <circle cx="300" cy="250" r="26" fill="#94a3b8" opacity="0.42" />
    <circle cx="300" cy="250" r="26" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <CourseArrow :from="{ x: 264, y: 230 }" :to="{ x: 78, y: 230 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="171" y="218" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v′</text>
    <g v-show="showP">
      <CourseArrow :from="{ x: 264, y: 274 }" :to="{ x: 78, y: 274 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="171" y="306" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p′</text>
    </g>
  </svg>
</template>
