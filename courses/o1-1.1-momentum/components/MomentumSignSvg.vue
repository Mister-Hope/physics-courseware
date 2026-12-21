<!-- 第 5 页：取东为正方向，m=2 kg 的物体分别以 3 m/s 向东、向西运动。
     速度箭头常显（v 与 v' 的大小同为 3 m/s）；点击后才出现动量箭头与带符号的值。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 520 300" width="520" height="300" class="course-fig" role="img" aria-label="物体向东运动时动量为正，向西运动时动量为负">
    <line x1="56" y1="150" x2="464" y2="150" stroke="var(--c-line)" stroke-width="1" opacity="0.4" />

    <circle cx="112" cy="78" r="24" fill="#94a3b8" opacity="0.55" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <CourseArrow :from="{ x: 146, y: 62 }" :to="{ x: 356, y: 62 }" stroke="var(--c-velocity)" :stroke-width="3" />
    <text x="251" y="46" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="21" text-anchor="middle">v</text>

    <g v-show="showP">
      <CourseArrow :from="{ x: 146, y: 102 }" :to="{ x: 356, y: 102 }" stroke="var(--c-accent)" :stroke-width="3" />
      <text x="251" y="136" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="21" text-anchor="middle">p</text>
    </g>

    <circle cx="408" cy="222" r="24" fill="#94a3b8" opacity="0.55" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <CourseArrow :from="{ x: 374, y: 206 }" :to="{ x: 164, y: 206 }" stroke="var(--c-velocity)" :stroke-width="3" />
    <text x="269" y="190" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="21" text-anchor="middle">v'</text>

    <g v-show="showP">
      <CourseArrow :from="{ x: 374, y: 246 }" :to="{ x: 164, y: 246 }" stroke="var(--c-accent)" :stroke-width="3" />
      <text x="269" y="282" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="21" text-anchor="middle">p'</text>
    </g>
  </svg>
</template>
