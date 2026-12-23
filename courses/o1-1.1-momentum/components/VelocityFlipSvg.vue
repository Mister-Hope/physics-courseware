<!-- 第 7 页：同一物体先向东、后向西。初态、末态两行；v 常显，p 与 p′ 点击后出现。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 330" width="400" height="330" class="course-fig" role="img" aria-label="物体先向东运动、后向西运动，初态与末态的速度、动量箭头方向相反">
    <defs>
      <radialGradient id="vfl-steel" cx="34%" cy="27%" r="78%">
        <stop offset="0" stop-color="#eef4ff" />
        <stop offset="0.4" stop-color="#a8b8ce" />
        <stop offset="0.82" stop-color="#5d6d84" />
        <stop offset="1" stop-color="#3b4759" />
      </radialGradient>
    </defs>
    <text x="8" y="38" fill="var(--c-text-dim)" font-size="17">初态</text>
    <circle cx="130" cy="98" r="26" fill="url(#vfl-steel)" />
    <circle cx="130" cy="98" r="26" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <ellipse cx="121" cy="88" rx="8" ry="4.5" fill="#fff" opacity="0.34" transform="rotate(-30 121 88)" />
    <CourseArrow :from="{ x: 166, y: 78 }" :to="{ x: 352, y: 78 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="259" y="66" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v</text>
    <g v-show="showP">
      <CourseArrow :from="{ x: 166, y: 122 }" :to="{ x: 352, y: 122 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="259" y="154" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p</text>
    </g>

    <text x="8" y="196" fill="var(--c-text-dim)" font-size="17">末态</text>
    <circle cx="300" cy="250" r="26" fill="url(#vfl-steel)" />
    <circle cx="300" cy="250" r="26" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <ellipse cx="291" cy="240" rx="8" ry="4.5" fill="#fff" opacity="0.34" transform="rotate(-30 291 240)" />
    <CourseArrow :from="{ x: 264, y: 230 }" :to="{ x: 78, y: 230 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="171" y="218" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v′</text>
    <g v-show="showP">
      <CourseArrow :from="{ x: 264, y: 274 }" :to="{ x: 78, y: 274 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="171" y="306" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p′</text>
    </g>
  </svg>
</template>
