<!--
  通电导线在磁场中受力（俯视）：平行导轨 + 横放的导线棒 + 垂直纸面向里/向外的磁场。
  I 沿导线棒向上/向下，B 垂直纸面，F 沿水平方向（I 与 B 所决定的平面的法线方向）。
  第 2 页用于「点击后揭示 F」；第 3 页把 i-up / b-in 绑到按钮上，现场反向。
-->
<script setup lang="ts">
import { computed, useId } from "vue";

const {
  iUp = true,
  bIn = true,
  showForce = false,
  step = 0,
  rails = true,
} = defineProps<{
  /** 导线棒中的电流方向：true = 向上，false = 向下 */
  iUp?: boolean;
  /** 磁场方向：true = 垂直纸面向里（×），false = 垂直纸面向外（·） */
  bIn?: boolean;
  /** 是否显示安培力 F（第 3 页常显） */
  showForce?: boolean;
  /** 第 2 页的点击步数：≥1 时显 F */
  step?: number;
  /** 是否画平行导轨（第 8 页只要「导线 + 磁场」时可关掉） */
  rails?: boolean;
}>();

/** F 是否可见：常显开关或点击步数任一满足 */
const forceVisible = computed(() => showForce || step >= 1);

/** F 的水平指向：I 向上 + B 向里 → F 向左；只反一个就向右 */
const fLeft = computed(() => iUp === bIn);

/** 安培力箭头：从导线棒中点出发，沿水平方向 */
const forceFrom = { x: 240, y: 160 };
const forceTo = computed(() => ({ x: fLeft.value ? 92 : 388, y: 160 }));

/** 电流箭头沿导线棒，方向随 iUp 翻转 */
const currentFrom = computed(() => ({ x: 240, y: iUp ? 200 : 120 }));
const currentTo = computed(() => ({ x: 240, y: iUp ? 120 : 200 }));

const uid = useId().replaceAll(":", "");

/** 电流流动光点的两端（与箭头同向） */
const flowFrom = computed(() => ({ x: 240, y: iUp ? 212 : 108 }));
const flowTo = computed(() => ({ x: 240, y: iUp ? 108 : 212 }));
</script>

<template>
  <svg
    viewBox="0 0 480 300"
    width="480"
    height="300"
    class="course-fig ard"
    role="img"
    aria-label="通电导线在磁场中受力"
  >
    <defs>
      <radialGradient :id="`ard-${uid}-bg`" cx="50%" cy="48%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.10" />
        <stop offset="58%" stop-color="var(--c-accent-2)" stop-opacity="0.03" />
        <stop offset="100%" stop-color="var(--c-bg-soft)" stop-opacity="0.85" />
      </radialGradient>
      <linearGradient :id="`ard-${uid}-rail`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="42%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient :id="`ard-${uid}-wire`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-accent-glow)" />
        <stop offset="38%" stop-color="var(--c-accent-light)" />
        <stop offset="68%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="var(--c-accent-glow)" />
      </linearGradient>
      <linearGradient :id="`ard-${uid}-glow-line`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-text)" stop-opacity="0" />
        <stop offset="50%" stop-color="var(--c-text)" stop-opacity="0.55" />
        <stop offset="100%" stop-color="var(--c-text)" stop-opacity="0" />
      </linearGradient>
      <filter
        :id="`ard-${uid}-soft`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="480"
        height="300"
      >
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter
        :id="`ard-${uid}-force-glow`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="480"
        height="300"
      >
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="3.2"
          flood-color="var(--c-danger)"
          flood-opacity="0.55"
        />
      </filter>
      <pattern :id="`ard-${uid}-grid`" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--c-border)" stroke-width="0.8" />
      </pattern>
    </defs>
    <rect
      x="62"
      y="38"
      width="356"
      height="238"
      rx="18"
      :fill="`url(#ard-${uid}-bg)`"
      stroke="var(--c-accent)"
      stroke-opacity="0.34"
      stroke-width="1.4"
    />
    <rect
      x="68"
      y="44"
      width="344"
      height="226"
      rx="14"
      :fill="`url(#ard-${uid}-grid)`"
      opacity="0.5"
    />
    <rect
      x="62"
      y="38"
      width="356"
      height="238"
      rx="18"
      fill="none"
      stroke="var(--c-accent)"
      stroke-opacity="0.18"
      stroke-width="4"
      :filter="`url(#ard-${uid}-soft)`"
    />
    <FieldDots
      :x="96"
      :y="66"
      :dir="bIn ? 'in' : 'out'"
      :cols="7"
      :rows="5"
      :spacing="48"
      :size="4.2"
      :line-width="1.5"
      :opacity="0.72"
    />
    <g>
      <rect
        x="382"
        y="20"
        width="42"
        height="26"
        rx="13"
        fill="var(--c-surface-solid)"
        stroke="var(--c-accent)"
        stroke-opacity="0.55"
        stroke-width="1.2"
      />
      <text
        x="403"
        y="38"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="16"
        fill="var(--c-accent)"
      >
        B
      </text>
    </g>
    <template v-if="rails">
      <g opacity="0.35" :filter="`url(#ard-${uid}-soft)`">
        <line
          x1="66"
          y1="95"
          x2="414"
          y2="95"
          stroke="var(--c-accent-2)"
          stroke-width="7"
          stroke-linecap="round"
        />
        <line
          x1="66"
          y1="225"
          x2="414"
          y2="225"
          stroke="var(--c-accent-2)"
          stroke-width="7"
          stroke-linecap="round"
        />
      </g>
      <rect x="58" y="88" width="364" height="14" rx="7" fill="var(--c-bg)" opacity="0.9" />
      <rect x="60" y="89" width="360" height="12" rx="6" :fill="`url(#ard-${uid}-rail)`" />
      <rect x="60" y="218" width="360" height="12" rx="6" :fill="`url(#ard-${uid}-rail)`" />
      <line
        x1="72"
        y1="92"
        x2="408"
        y2="92"
        :stroke="`url(#ard-${uid}-glow-line)`"
        stroke-width="1.6"
      />
      <line
        x1="72"
        y1="221"
        x2="408"
        y2="221"
        :stroke="`url(#ard-${uid}-glow-line)`"
        stroke-width="1.6"
      />
      <rect x="54" y="86" width="14" height="18" rx="4" fill="var(--c-neutral-500)" />
      <rect x="54" y="216" width="14" height="18" rx="4" fill="var(--c-neutral-500)" />
      <rect x="412" y="86" width="14" height="18" rx="4" fill="var(--c-neutral-500)" />
      <rect x="412" y="216" width="14" height="18" rx="4" fill="var(--c-neutral-500)" />
    </template>
    <g>
      <ellipse
        cx="240"
        cy="160"
        rx="46"
        ry="76"
        fill="var(--c-accent)"
        opacity="0.10"
        :filter="`url(#ard-${uid}-soft)`"
      />
      <rect x="230" y="89" width="20" height="142" rx="10" fill="var(--c-bg)" opacity="0.9" />
      <rect x="232" y="91" width="16" height="138" rx="8" :fill="`url(#ard-${uid}-wire)`" />
      <line
        x1="237"
        y1="99"
        x2="237"
        y2="221"
        stroke="var(--c-accent-light)"
        stroke-opacity="0.65"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <circle cx="240" cy="160" r="5" fill="var(--c-text)" opacity="0.92" />
      <circle
        cx="240"
        cy="160"
        r="10"
        fill="none"
        stroke="var(--c-text)"
        stroke-opacity="0.35"
        stroke-width="1.4"
      />
    </g>
    <line
      class="ard-stream"
      :class="{ 'ard-stream-rev': !iUp }"
      :x1="flowFrom.x"
      :y1="flowFrom.y"
      :x2="flowTo.x"
      :y2="flowTo.y"
      stroke="var(--c-accent-2)"
      stroke-width="3"
      stroke-linecap="round"
      stroke-dasharray="2 15"
      opacity="0.95"
    />
    <g :filter="`url(#ard-${uid}-force-glow)`">
      <CourseArrow
        :from="currentFrom"
        :to="currentTo"
        stroke="var(--c-accent-2)"
        :stroke-width="3.6"
        label="I"
        :label-dx="16"
        :label-dy="-10"
      />
    </g>
    <g v-show="forceVisible" :filter="`url(#ard-${uid}-force-glow)`">
      <ellipse
        class="ard-pulse"
        :cx="forceFrom.x"
        :cy="forceFrom.y"
        rx="20"
        ry="20"
        fill="none"
        stroke="var(--c-danger)"
        stroke-width="1.6"
        opacity="0.5"
      />
      <CourseArrow
        :from="forceFrom"
        :to="forceTo"
        stroke="var(--c-danger)"
        :stroke-width="4"
        label="F"
        :label-dx="0"
        :label-dy="-13"
      />
    </g>
  </svg>
</template>

<style scoped>
.ard-stream {
  animation: ard-flow 1.25s linear infinite;
}

.ard-stream-rev {
  animation-direction: reverse;
}

.ard-pulse {
  transform-origin: center;
  transform-box: fill-box;
  animation: ard-pulse 1.8s ease-out infinite;
}

@keyframes ard-flow {
  from {
    stroke-dashoffset: 34;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@keyframes ard-pulse {
  0% {
    opacity: 0.65;
    transform: scale(0.55);
  }

  100% {
    opacity: 0;
    transform: scale(1.35);
  }
}
</style>
