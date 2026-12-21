<script setup lang="ts">
// 第 5 页：气垫导轨上的三种碰撞；step 1 = 弹性碰撞架，2 = 撞针 + 橡皮泥，3 = 弹簧 + 细线
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 900 300" role="img" aria-label="三种碰撞的碰前与碰后示意">
    <text x="330" y="22" text-anchor="middle" font-size="22" fill="var(--c-text-dim)">碰前</text>
    <text x="712" y="22" text-anchor="middle" font-size="22" fill="var(--c-text-dim)">碰后</text>
    <line
      x1="518"
      y1="32"
      x2="518"
      y2="286"
      stroke="var(--c-border)"
      stroke-width="1.4"
      stroke-dasharray="5 5"
    />

    <text x="14" y="95" font-size="24" fill="var(--c-text)">① 弹性碰撞架</text>
    <g>
      <rect
        x="205"
        y="71"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent-2)"
        stroke-width="2"
      />
      <rect
        x="325"
        y="71"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-dim)"
        stroke-width="2"
      />
      <text
        x="245"
        y="92"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        A
      </text>
      <text
        x="365"
        y="92"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        B
      </text>
      <CourseArrow
        :from="{ x: 205, y: 56 }"
        :to="{ x: 275, y: 56 }"
        stroke="var(--c-accent-2)"
        :stroke-width="1.8"
      />
      <text
        x="240"
        y="47"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        v1
      </text>
      <text x="365" y="49" text-anchor="middle" font-size="20" fill="var(--c-text-dim)">静止</text>
    </g>
    <g v-if="step >= 1">
      <rect
        x="560"
        y="71"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent-2)"
        stroke-width="2"
      />
      <rect
        x="652"
        y="71"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-dim)"
        stroke-width="2"
      />
      <text
        x="600"
        y="92"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        A
      </text>
      <text
        x="692"
        y="92"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        B
      </text>
      <CourseArrow
        :from="{ x: 607, y: 56 }"
        :to="{ x: 535, y: 56 }"
        stroke="var(--c-accent-2)"
        :stroke-width="1.8"
      />
      <CourseArrow
        :from="{ x: 692, y: 56 }"
        :to="{ x: 776, y: 56 }"
        stroke="var(--c-text-dim)"
        :stroke-width="1.8"
      />
      <text
        x="548"
        y="47"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        v1'
      </text>
      <text
        x="740"
        y="47"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        v2'
      </text>
    </g>

    <text x="14" y="166" font-size="24" fill="var(--c-text)">② 撞针 + 橡皮泥</text>
    <g>
      <rect
        x="205"
        y="143"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent-2)"
        stroke-width="2"
      />
      <rect
        x="325"
        y="143"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-dim)"
        stroke-width="2"
      />
      <text
        x="245"
        y="164"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        A
      </text>
      <text
        x="365"
        y="164"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        B
      </text>
      <path
        d="M 285 157 H 315"
        stroke="var(--c-accent)"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <path d="M 315 151 L 327 157 L 315 163 Z" fill="var(--c-accent)" />
      <circle cx="337" cy="157" r="7" fill="var(--c-accent)" opacity="0.4" />
      <CourseArrow
        :from="{ x: 205, y: 128 }"
        :to="{ x: 275, y: 128 }"
        stroke="var(--c-accent-2)"
        :stroke-width="1.8"
      />
      <text
        x="240"
        y="119"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        v1
      </text>
      <text x="365" y="121" text-anchor="middle" font-size="20" fill="var(--c-text-dim)">静止</text>
    </g>
    <g v-if="step >= 2">
      <rect
        x="570"
        y="143"
        width="152"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent)"
        stroke-width="2"
      />
      <text x="646" y="164" text-anchor="middle" font-size="21" fill="var(--c-text)">A + B</text>
      <CourseArrow
        :from="{ x: 570, y: 128 }"
        :to="{ x: 724, y: 128 }"
        stroke="var(--c-accent)"
        :stroke-width="1.8"
      />
      <text
        x="646"
        y="119"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent)"
      >
        v'
      </text>
      <text x="738" y="164" font-size="20" fill="var(--c-text-dim)">粘在一起</text>
    </g>

    <text x="14" y="238" font-size="24" fill="var(--c-text)">③ 弹簧 + 细线</text>
    <g>
      <rect
        x="205"
        y="215"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent-2)"
        stroke-width="2"
      />
      <rect
        x="325"
        y="215"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-dim)"
        stroke-width="2"
      />
      <text
        x="245"
        y="236"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        A
      </text>
      <text
        x="365"
        y="236"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        B
      </text>
      <path
        d="M 287 230 l 6 -8 l 6 16 l 6 -16 l 6 16 l 6 -16 l 6 8"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
        stroke-linejoin="round"
      />
      <path
        d="M 288 213 H 325"
        stroke="var(--c-accent)"
        stroke-width="1.4"
        stroke-dasharray="4 3"
      />
      <text x="245" y="207" text-anchor="middle" font-size="19" fill="var(--c-text-dim)">静止</text>
      <text x="365" y="207" text-anchor="middle" font-size="19" fill="var(--c-text-dim)">静止</text>
    </g>
    <g v-if="step >= 3">
      <rect
        x="552"
        y="215"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent-2)"
        stroke-width="2"
      />
      <rect
        x="775"
        y="215"
        width="80"
        height="30"
        rx="5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-dim)"
        stroke-width="2"
      />
      <text
        x="592"
        y="236"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        A
      </text>
      <text
        x="815"
        y="236"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        B
      </text>
      <CourseArrow
        :from="{ x: 600, y: 200 }"
        :to="{ x: 523, y: 200 }"
        stroke="var(--c-accent-2)"
        :stroke-width="1.8"
      />
      <CourseArrow
        :from="{ x: 790, y: 200 }"
        :to="{ x: 862, y: 200 }"
        stroke="var(--c-text-dim)"
        :stroke-width="1.8"
      />
      <text
        x="540"
        y="191"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent-2)"
      >
        v1'
      </text>
      <text
        x="838"
        y="191"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        v2'
      </text>
    </g>
  </svg>
</template>
