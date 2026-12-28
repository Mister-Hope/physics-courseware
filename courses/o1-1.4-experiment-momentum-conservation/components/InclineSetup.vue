<script setup lang="ts">
// 第 6 页：斜槽末端小球碰撞装置；step 1 = 末端水平，2 = 铅垂线定 O 点，3 = 三个落点与水平距离
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 900 390" role="img" aria-label="斜槽末端小球碰撞装置和三个落点">
    <defs>
      <linearGradient id="is-post" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#c7d2e2" />
        <stop offset="0.5" stop-color="#8494a8" />
        <stop offset="1" stop-color="#3a4759" />
      </linearGradient>
      <linearGradient id="is-base" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3a4a60" />
        <stop offset="1" stop-color="#131c29" />
      </linearGradient>
      <linearGradient id="is-track" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5d6f88" />
        <stop offset="0.45" stop-color="#29384d" />
        <stop offset="1" stop-color="#101927" />
      </linearGradient>
      <radialGradient id="is-ball1" cx="35%" cy="28%" r="82%">
        <stop offset="0" stop-color="#37618f" />
        <stop offset="0.55" stop-color="#1a2f4b" />
        <stop offset="1" stop-color="#0a1322" />
      </radialGradient>
      <radialGradient id="is-ball2" cx="35%" cy="28%" r="82%">
        <stop offset="0" stop-color="#8c6a2e" />
        <stop offset="0.55" stop-color="#4a3414" />
        <stop offset="1" stop-color="#1d1408" />
      </radialGradient>
    </defs>
    <SurfaceHatch :from="{ x: 50, y: 350 }" :to="{ x: 850, y: 350 }" side="below" />
    <g>
      <path
        d="M 130 56 V 336"
        fill="none"
        stroke="url(#is-post)"
        stroke-width="4.4"
        stroke-linecap="round"
      />
      <line
        x1="131.5"
        y1="62"
        x2="131.5"
        y2="328"
        stroke="#fff"
        stroke-width="1.1"
        opacity="0.22"
      />
      <rect
        x="72"
        y="335"
        width="118"
        height="12"
        rx="4"
        fill="url(#is-base)"
        stroke="var(--c-text)"
        stroke-width="1.6"
      />
      <rect
        x="118"
        y="52"
        width="28"
        height="15"
        rx="3"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text)"
        stroke-width="1.4"
      />
      <text x="144" y="306" font-size="20" fill="var(--c-text-dim)">铁架台</text>
    </g>
    <path
      d="M 136 63 Q 300 90 420 184 Q 468 234 520 242 L 632 242"
      fill="none"
      stroke="var(--c-text-mute)"
      stroke-width="22"
      stroke-linecap="round"
    />
    <path
      d="M 140 59 Q 300 86 420 180 Q 468 230 520 238 L 628 238"
      fill="none"
      stroke="#dbeafe"
      stroke-width="2.4"
      stroke-linecap="round"
      opacity="0.2"
    />
    <path
      d="M 136 63 Q 300 90 420 184 Q 468 234 520 242 L 632 242"
      fill="none"
      stroke="url(#is-track)"
      stroke-width="17"
      stroke-linecap="round"
    />
    <text x="166" y="118" font-size="20" fill="var(--c-text-dim)">斜槽</text>
    <CourseArrow
      :from="{ x: 470, y: 181 }"
      :to="{ x: 545, y: 181 }"
      stroke="var(--c-accent-2)"
      :stroke-width="1.8"
    />
    <text
      x="506"
      y="173"
      text-anchor="middle"
      font-size="22"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-accent-2)"
    >
      v1
    </text>
    <circle
      cx="560"
      cy="212"
      r="18"
      fill="url(#is-ball1)"
      stroke="var(--c-accent-2)"
      stroke-width="2"
    />
    <ellipse
      cx="553"
      cy="202"
      rx="7"
      ry="4.2"
      fill="#fff"
      opacity="0.2"
      transform="rotate(-32 553 202)"
    />
    <circle
      cx="600"
      cy="212"
      r="18"
      fill="url(#is-ball2)"
      stroke="var(--c-accent)"
      stroke-width="2"
    />
    <ellipse
      cx="593"
      cy="202"
      rx="7"
      ry="4.2"
      fill="#fff"
      opacity="0.24"
      transform="rotate(-32 593 202)"
    />
    <text
      x="560"
      y="220"
      text-anchor="middle"
      font-size="21"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-accent-2)"
    >
      1
    </text>
    <text
      x="600"
      y="220"
      text-anchor="middle"
      font-size="21"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-accent)"
    >
      2
    </text>
    <g v-if="step >= 1" class="is-appear">
      <line
        x1="642"
        y1="242"
        x2="736"
        y2="242"
        stroke="var(--c-accent-2)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <text x="744" y="249" font-size="22" fill="var(--c-accent-2)">末端水平</text>
    </g>
    <g v-if="step >= 2" class="is-appear">
      <line
        x1="610"
        y1="250"
        x2="610"
        y2="346"
        stroke="var(--c-text-mute)"
        stroke-width="1.8"
        stroke-dasharray="5 5"
      />
      <circle cx="610" cy="348" r="4" fill="var(--c-accent)" />
      <text x="600" y="292" text-anchor="end" font-size="20" fill="var(--c-text-dim)">铅垂线</text>
      <text
        x="610"
        y="378"
        text-anchor="middle"
        font-size="23"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text)"
      >
        O
      </text>
    </g>
    <g v-if="step >= 3" class="is-appear">
      <path
        d="M 630 243 Q 700 266 758 348"
        fill="none"
        stroke="var(--c-accent-2)"
        stroke-width="1.6"
        stroke-dasharray="5 4"
        opacity="0.9"
      />
      <path
        d="M 628 243 Q 660 285 690 348"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.6"
        stroke-dasharray="5 4"
        opacity="0.9"
      />
      <path
        d="M 634 242 Q 732 266 830 348"
        fill="none"
        stroke="var(--c-text-dim)"
        stroke-width="1.6"
        stroke-dasharray="5 4"
        opacity="0.9"
      />
      <g fill="var(--c-text)">
        <circle cx="758" cy="348" r="8" opacity="0.18" />
        <circle cx="690" cy="348" r="8" opacity="0.18" />
        <circle cx="830" cy="348" r="8" opacity="0.18" />
        <circle cx="758" cy="348" r="4" />
        <circle cx="690" cy="348" r="4" />
        <circle cx="830" cy="348" r="4" />
      </g>
      <text
        x="758"
        y="379"
        text-anchor="middle"
        font-size="23"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        x1
      </text>
      <text
        x="690"
        y="379"
        text-anchor="middle"
        font-size="23"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent)"
      >
        x1'
      </text>
      <text
        x="830"
        y="379"
        text-anchor="middle"
        font-size="23"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text)"
      >
        x2
      </text>
    </g>
  </svg>
</template>

<style scoped>
.is-appear {
  animation: is-fade 0.3s ease-out both;
}

@keyframes is-fade {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}
</style>
