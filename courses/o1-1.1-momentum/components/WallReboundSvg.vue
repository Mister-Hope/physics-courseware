<!-- 第 6 页：钢球撞墙反弹。碰前、碰后两行；v 常显，p 与 p′ 分别点击后出现。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
  showPAfter: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 330" width="400" height="330" class="course-fig" role="img" aria-label="钢球撞墙前后的速度与动量方向：碰前向右，碰后向左">
    <line x1="372" y1="18" x2="372" y2="296" stroke="var(--c-text-dim)" stroke-width="5" />
    <g stroke="var(--c-text-dim)" stroke-width="2" opacity="0.5">
      <line x1="378" y1="40" x2="394" y2="24" />
      <line x1="378" y1="84" x2="394" y2="68" />
      <line x1="378" y1="128" x2="394" y2="112" />
      <line x1="378" y1="172" x2="394" y2="156" />
      <line x1="378" y1="216" x2="394" y2="200" />
      <line x1="378" y1="260" x2="394" y2="244" />
      <line x1="378" y1="296" x2="392" y2="282" />
    </g>
    <text x="378" y="320" text-anchor="middle" fill="var(--c-text-dim)" font-size="16">墙</text>

    <text x="8" y="38" fill="var(--c-text-dim)" font-size="17">碰前</text>
    <circle cx="180" cy="98" r="26" fill="#94a3b8" opacity="0.42" />
    <circle cx="180" cy="98" r="26" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <CourseArrow :from="{ x: 216, y: 78 }" :to="{ x: 352, y: 78 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="286" y="66" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v</text>
    <g v-show="showP">
      <CourseArrow :from="{ x: 216, y: 122 }" :to="{ x: 352, y: 122 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="286" y="154" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p</text>
    </g>

    <text x="8" y="196" fill="var(--c-text-dim)" font-size="17">碰后</text>
    <circle cx="180" cy="250" r="26" fill="#94a3b8" opacity="0.42" />
    <circle cx="180" cy="250" r="26" fill="none" stroke="var(--c-text-dim)" stroke-width="2" opacity="0.7" />
    <CourseArrow :from="{ x: 144, y: 230 }" :to="{ x: 10, y: 230 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="80" y="218" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v′</text>
    <g v-show="showPAfter">
      <CourseArrow :from="{ x: 144, y: 274 }" :to="{ x: 10, y: 274 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="80" y="306" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p′</text>
    </g>
  </svg>
</template>
