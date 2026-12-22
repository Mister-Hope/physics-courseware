<script setup lang="ts">
// 9.4 第10页：空腔导体内部有带电体。step 1 内表面感应异种电荷；step 2 孤立时外表面感应同种电荷、壳外有场；step 3 接地后外表面电荷被中和、壳外无场，腔内场仍在。
const { step = 0 } = defineProps<{ step?: number }>();
const shellPath =
  "M 140 42 H 350 Q 374 42 374 66 V 214 Q 374 238 350 238 H 140 Q 116 238 116 214 V 66 Q 116 42 140 42 Z M 182 86 H 308 Q 332 86 332 110 V 174 Q 332 198 308 198 H 182 Q 158 198 158 174 V 110 Q 158 86 182 86 Z";
const innerNeg = [
  [176, 142],
  [314, 142],
  [245, 102],
  [245, 182],
  [197, 111],
  [293, 111],
  [197, 173],
  [293, 173],
];
const outerPos = [
  [131, 142],
  [359, 142],
  [245, 61],
  [245, 219],
  [153, 76],
  [337, 76],
  [153, 206],
  [337, 206],
];
</script>

<template>
  <div class="cavity-inner-host">
    <svg viewBox="0 0 520 270" width="100%" xmlns="http://www.w3.org/2000/svg">
      <g v-if="step >= 2 && step < 3" opacity="0.78">
        <CourseArrow :from="{ x: 116, y: 142 }" :to="{ x: 88, y: 142 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 374, y: 142 }" :to="{ x: 402, y: 142 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 245, y: 42 }" :to="{ x: 245, y: 17 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 245, y: 238 }" :to="{ x: 245, y: 258 }" stroke="var(--c-field)" :stroke-width="2" />
      </g>
      <path :d="shellPath" fill="var(--c-line)" fill-opacity="0.62" fill-rule="evenodd" stroke="var(--c-text-dim)" stroke-opacity="0.8" stroke-width="2" />
      <g v-if="step >= 1" opacity="0.9">
        <CourseArrow :from="{ x: 226, y: 142 }" :to="{ x: 180, y: 142 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 264, y: 142 }" :to="{ x: 310, y: 142 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 245, y: 121 }" :to="{ x: 245, y: 104 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 245, y: 163 }" :to="{ x: 245, y: 180 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 231, y: 129 }" :to="{ x: 204, y: 112 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 259, y: 129 }" :to="{ x: 286, y: 112 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 231, y: 155 }" :to="{ x: 204, y: 172 }" stroke="var(--c-field)" :stroke-width="2" />
        <CourseArrow :from="{ x: 259, y: 155 }" :to="{ x: 286, y: 172 }" stroke="var(--c-field)" :stroke-width="2" />
      </g>
      <circle cx="245" cy="142" r="14" fill="var(--c-danger)" />
      <text x="245" y="143" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-size="20" fill="var(--c-bg)">+</text>
      <text x="166" y="103" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-danger)">+q</text>
      <g v-if="step >= 1" font-family="KaTeX_Main" font-size="19" text-anchor="middle" fill="var(--c-velocity)">
        <text v-for="p in innerNeg" :key="`n${p[0]}-${p[1]}`" :x="p[0]" :y="p[1] + 1" dominant-baseline="central">−</text>
      </g>
      <g v-if="step >= 2 && step < 3" font-family="KaTeX_Main" font-size="19" text-anchor="middle" fill="var(--c-danger)">
        <text v-for="p in outerPos" :key="`p${p[0]}-${p[1]}`" :x="p[0]" :y="p[1] + 1" dominant-baseline="central">+</text>
      </g>
      <g v-if="step >= 3" stroke="var(--c-text-dim)" stroke-width="2">
        <line x1="374" y1="210" x2="418" y2="210" />
        <line x1="418" y1="210" x2="418" y2="222" />
        <line x1="405" y1="222" x2="431" y2="222" />
        <line x1="410" y1="228" x2="426" y2="228" />
        <line x1="415" y1="234" x2="421" y2="234" />
      </g>
      <text v-if="step >= 3" x="438" y="215" font-family="KaTeX_Main" font-size="14" fill="var(--c-text-dim)">接地</text>
    </svg>
  </div>
</template>

<style scoped>
.cavity-inner-host {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
}
</style>
