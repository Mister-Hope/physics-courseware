<!-- 第 6 页：钢球撞墙反弹。碰前、碰后两行；v 常显，p 与 p′ 分别点击后出现。 -->
<script setup>
defineProps({
  showP: { type: Boolean, default: false },
  showPAfter: { type: Boolean, default: false },
});
</script>

<template>
  <svg viewBox="0 0 400 330" width="400" height="330" class="course-fig" role="img" aria-label="钢球撞墙前后的速度与动量方向：碰前向右，碰后向左">
    <defs>
      <radialGradient id="wr-steel" cx="34%" cy="28%" r="78%">
        <stop offset="0" stop-color="#eef4ff" />
        <stop offset="0.4" stop-color="#a8b8ce" />
        <stop offset="1" stop-color="#536277" />
      </radialGradient>
      <linearGradient id="wr-wall" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.55" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#475569" />
      </linearGradient>
    </defs>
    <rect x="369" y="16" width="9" height="282" rx="4" fill="url(#wr-wall)" />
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
    <circle cx="180" cy="98" r="29" fill="var(--c-accent)" opacity="0.08" />
    <circle cx="180" cy="98" r="26" fill="url(#wr-steel)" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <ellipse cx="171" cy="87" rx="10" ry="6" fill="#fff" opacity="0.38" transform="rotate(-30 171 87)" />
    <CourseArrow :from="{ x: 216, y: 78 }" :to="{ x: 352, y: 78 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="286" y="66" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v</text>
    <g v-show="showP">
      <CourseArrow :from="{ x: 216, y: 122 }" :to="{ x: 352, y: 122 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="286" y="154" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p</text>
    </g>

    <text x="8" y="196" fill="var(--c-text-dim)" font-size="17">碰后</text>
    <circle cx="180" cy="250" r="29" fill="var(--c-accent)" opacity="0.08" />
    <circle cx="180" cy="250" r="26" fill="url(#wr-steel)" stroke="var(--c-text-dim)" stroke-width="1.4" />
    <ellipse cx="171" cy="239" rx="10" ry="6" fill="#fff" opacity="0.38" transform="rotate(-30 171 239)" />
    <CourseArrow :from="{ x: 144, y: 230 }" :to="{ x: 10, y: 230 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="80" y="218" text-anchor="middle" fill="var(--c-velocity)" font-family="KaTeX_Math" font-style="italic" font-size="23">v′</text>
    <g v-show="showPAfter">
      <CourseArrow :from="{ x: 144, y: 274 }" :to="{ x: 10, y: 274 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text x="80" y="306" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="23">p′</text>
    </g>
  </svg>
</template>
