<!--
  第 7、8 页：交流发电机的结构和工作过程。
  采用清晰的剖面示意：磁极上下放置，磁场竖直向下；线圈绕水平轴转动；
  滑环 K、L 在右侧，电刷 E、F 把电流引到外电路 R。
-->
<template>
  <svg
    viewBox="0 0 900 430"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="交流发电机：磁极、线圈、滑环、电刷和外电路"
  >
    <defs>
      <linearGradient :id="`gen-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#162746" />
        <stop offset="50%" stop-color="#0c1428" />
        <stop offset="100%" stop-color="#070c18" />
      </linearGradient>
      <radialGradient :id="`gen-${uid}-warm`" cx="48%" cy="48%" r="55%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.14" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="`gen-${uid}-pole-n`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fca5a5" />
        <stop offset="25%" stop-color="#dc4c4c" />
        <stop offset="100%" stop-color="#7f1d1d" />
      </linearGradient>
      <linearGradient :id="`gen-${uid}-pole-s`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1e3a8a" />
        <stop offset="55%" stop-color="#3b82f6" />
        <stop offset="100%" stop-color="#93c5fd" />
      </linearGradient>
      <linearGradient :id="`gen-${uid}-copper`" x1="0" y1="0" x2="1" y2="0.2">
        <stop offset="0%" stop-color="#b45309" />
        <stop offset="25%" stop-color="#fbbf24" />
        <stop offset="50%" stop-color="#fde68a" />
        <stop offset="75%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#92400e" />
      </linearGradient>
      <linearGradient
        :id="`gen-${uid}-wire`"
        gradientUnits="userSpaceOnUse"
        x1="20"
        y1="10"
        x2="880"
        y2="410"
      >
        <stop offset="0%" stop-color="#f1f5f9" />
        <stop offset="55%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
      <radialGradient :id="`gen-${uid}-slip`" cx="38%" cy="35%" r="75%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#d29a3a" />
        <stop offset="100%" stop-color="#7c4a0a" />
      </radialGradient>
      <linearGradient :id="`gen-${uid}-res`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#334155" />
        <stop offset="50%" stop-color="#64748b" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
      <filter
        :id="`gen-${uid}-gold-glow`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="900"
        height="430"
      >
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="2.6"
          flood-color="var(--c-accent)"
          flood-opacity="0.75"
        />
      </filter>
      <filter
        :id="`gen-${uid}-blue-glow`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="900"
        height="430"
      >
        <feDropShadow dx="0" dy="0" stdDeviation="1.8" flood-color="#60a5fa" flood-opacity="0.55" />
      </filter>
      <filter
        :id="`gen-${uid}-shadow`"
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="900"
        height="430"
      >
        <feDropShadow
          dx="0"
          dy="1.6"
          stdDeviation="1.5"
          flood-color="#020617"
          flood-opacity="0.7"
        />
      </filter>
    </defs>
    <rect
      x="16"
      y="10"
      width="868"
      height="410"
      rx="22"
      :fill="`url(#gen-${uid}-bg)`"
      stroke="var(--c-border)"
      stroke-width="1.2"
    />
    <rect x="16" y="10" width="868" height="410" rx="22" :fill="`url(#gen-${uid}-warm)`" />
    <polygon
      points="140,38 700,38 680,82 160,82"
      :fill="`url(#gen-${uid}-pole-n)`"
      fill-opacity="0.88"
      stroke="var(--c-danger)"
      stroke-width="1.4"
    />
    <line x1="180" y1="48" x2="690" y2="48" stroke="#fecaca" stroke-width="1.6" opacity="0.55" />
    <polygon
      points="160,348 680,348 700,392 140,392"
      :fill="`url(#gen-${uid}-pole-s)`"
      fill-opacity="0.9"
      stroke="var(--c-accent-2)"
      stroke-width="1.4"
    />
    <line x1="170" y1="386" x2="676" y2="386" stroke="#bfdbfe" stroke-width="1.3" opacity="0.45" />
    <text
      x="450"
      y="68"
      fill="#fecaca"
      font-family="KaTeX_Main"
      font-size="28"
      text-anchor="middle"
    >
      N
    </text>
    <text
      x="450"
      y="378"
      fill="#bfdbfe"
      font-family="KaTeX_Main"
      font-size="28"
      text-anchor="middle"
    >
      S
    </text>

    <g :filter="`url(#gen-${uid}-blue-glow)`" opacity="0.55">
      <CourseArrow
        v-for="x in fieldXs"
        :key="`glow-${x}`"
        :from="{ x, y: 94 }"
        :to="{ x, y: 336 }"
        stroke="#60a5fa"
        :stroke-width="4.5"
        stroke-dasharray="7 6"
        :arrow-size="7"
        opacity="0.3"
      />
    </g>
    <g :filter="`url(#gen-${uid}-shadow)`">
      <CourseArrow
        v-for="x in fieldXs"
        :key="x"
        :from="{ x, y: 94 }"
        :to="{ x, y: 336 }"
        stroke="#cbd5e1"
        :stroke-width="1.7"
        stroke-dasharray="7 6"
        :arrow-size="7"
      />
    </g>
    <text
      x="238"
      y="116"
      fill="var(--c-text-dim)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
    >
      B
    </text>

    <line
      x1="266"
      y1="215"
      x2="782"
      y2="215"
      stroke="var(--c-text-dim)"
      stroke-width="1.3"
      stroke-dasharray="7 5"
      opacity="0.75"
    />
    <text x="272" y="203" fill="var(--c-text-dim)" font-family="KaTeX_Main" font-size="16">O</text>

    <g :filter="`url(#gen-${uid}-gold-glow)`" opacity="0.42">
      <polyline
        :points="coilPath1"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="16"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <polyline
        :points="coilPath2"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="16"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <g :filter="`url(#gen-${uid}-shadow)`">
      <polyline
        :points="coilPath1"
        fill="none"
        stroke="#1f2937"
        stroke-width="8.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <polyline
        :points="coilPath2"
        fill="none"
        stroke="#1f2937"
        stroke-width="8.4"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <g :filter="`url(#gen-${uid}-gold-glow)`">
      <polyline
        :points="coilPath1"
        fill="none"
        :stroke="`url(#gen-${uid}-copper)`"
        stroke-width="4.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <polyline
        :points="coilPath2"
        fill="none"
        :stroke="`url(#gen-${uid}-copper)`"
        stroke-width="4.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>

    <line
      :x1="coil.b.x"
      :y1="coil.b.y"
      x2="690"
      :y2="coil.b.y"
      :stroke="`url(#gen-${uid}-wire)`"
      stroke-width="2.5"
      :filter="`url(#gen-${uid}-shadow)`"
    />
    <line
      :x1="coil.c.x"
      :y1="coil.c.y"
      x2="690"
      :y2="coil.c.y"
      :stroke="`url(#gen-${uid}-wire)`"
      stroke-width="2.5"
      :filter="`url(#gen-${uid}-shadow)`"
    />

    <g :filter="`url(#gen-${uid}-gold-glow)`">
      <ellipse
        cx="700"
        cy="215"
        rx="7"
        ry="34"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="11"
        opacity="0.3"
      />
      <ellipse
        cx="735"
        cy="215"
        rx="7"
        ry="34"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="11"
        opacity="0.22"
      />
    </g>
    <g :filter="`url(#gen-${uid}-gold-glow)`">
      <ellipse
        cx="700"
        cy="215"
        rx="7"
        ry="34"
        fill="none"
        :stroke="`url(#gen-${uid}-slip)`"
        stroke-width="4.2"
      />
      <ellipse
        cx="701.5"
        cy="215"
        rx="7"
        ry="34"
        fill="none"
        stroke="#fff7d6"
        stroke-width="1"
        opacity="0.6"
      />
      <ellipse
        cx="735"
        cy="215"
        rx="7"
        ry="34"
        fill="none"
        :stroke="`url(#gen-${uid}-slip)`"
        stroke-width="4.2"
        opacity="0.85"
      />
      <ellipse
        cx="736.5"
        cy="215"
        rx="7"
        ry="34"
        fill="none"
        stroke="#fff7d6"
        stroke-width="1"
        opacity="0.45"
      />
    </g>
    <text
      x="692"
      y="158"
      fill="var(--c-accent)"
      font-family="KaTeX_Main"
      font-size="20"
      text-anchor="middle"
    >
      K
    </text>
    <text
      x="743"
      y="158"
      fill="var(--c-accent)"
      font-family="KaTeX_Main"
      font-size="20"
      text-anchor="middle"
    >
      L
    </text>

    <rect
      x="694"
      y="252"
      width="12"
      height="8"
      rx="2"
      fill="#334155"
      stroke="#e2e8f0"
      stroke-width="1.4"
      :filter="`url(#gen-${uid}-shadow)`"
    />
    <rect
      x="729"
      y="174"
      width="12"
      height="8"
      rx="2"
      fill="#334155"
      stroke="#e2e8f0"
      stroke-width="1.4"
      :filter="`url(#gen-${uid}-shadow)`"
    />
    <text
      x="670"
      y="266"
      fill="var(--c-text)"
      font-family="KaTeX_Main"
      font-size="18"
      text-anchor="end"
    >
      E
    </text>
    <text x="760" y="176" fill="var(--c-text)" font-family="KaTeX_Main" font-size="18">F</text>

    <polyline
      points="700,252 760,252 760,300 790,300"
      fill="none"
      :stroke="`url(#gen-${uid}-wire)`"
      stroke-width="2.4"
      stroke-linejoin="round"
      :filter="`url(#gen-${uid}-shadow)`"
    />
    <polyline
      points="735,174 760,174 760,342 790,342"
      fill="none"
      :stroke="`url(#gen-${uid}-wire)`"
      stroke-width="2.4"
      stroke-linejoin="round"
      :filter="`url(#gen-${uid}-shadow)`"
    />
    <rect
      x="790"
      y="300"
      width="16"
      height="42"
      rx="3"
      :fill="`url(#gen-${uid}-res)`"
      stroke="var(--c-accent)"
      stroke-width="1.5"
      :filter="`url(#gen-${uid}-shadow)`"
    />
    <text x="816" y="327" fill="var(--c-text)" font-family="KaTeX_Main" font-size="18">R</text>

    <g v-if="showLabels">
      <text
        :x="coil.a.x - 16"
        :y="coil.a.y - 12"
        fill="var(--c-text)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="21"
        text-anchor="end"
      >
        A
      </text>
      <text
        :x="coil.b.x + 12"
        :y="coil.b.y - 12"
        fill="var(--c-text)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="21"
      >
        B
      </text>
      <text
        :x="coil.c.x + 12"
        :y="coil.c.y + 22"
        fill="var(--c-text)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="21"
      >
        C
      </text>
      <text
        :x="coil.d.x - 16"
        :y="coil.d.y + 22"
        fill="var(--c-text)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="21"
        text-anchor="end"
      >
        D
      </text>
    </g>

    <g v-if="showCurrent">
      <CourseArrow
        :from="currentArrow.from"
        :to="currentArrow.to"
        stroke="var(--c-danger)"
        :stroke-width="3"
        label="i"
        :label-dx="14"
        :label-dy="0"
        :opacity="currentOpacity"
      />
    </g>
  </svg>
</template>

<script setup lang="ts">
import { computed, useId, onBeforeUnmount, onMounted, ref } from "vue";

const {
  animated = false,
  angle: initialAngle = 34,
  showLabels = true,
  showCurrent = false,
} = defineProps<{
  animated?: boolean;
  angle?: number;
  showLabels?: boolean;
  showCurrent?: boolean;
}>();

const uid = useId();
const fieldXs = [260, 450, 640];
const cx = 450;
const cy = 215;
const halfW = 110;
const angle = ref((initialAngle * Math.PI) / 180);
let raf = 0;
let last = 0;

const coil = computed(() => {
  const h = Math.max(3, 48 * Math.abs(Math.cos(angle.value)));
  return {
    a: { x: cx - halfW, y: cy - h - 6 },
    b: { x: cx + halfW, y: cy - h + 2 },
    c: { x: cx + halfW, y: cy + h + 2 },
    d: { x: cx - halfW, y: cy + h - 6 },
  };
});

const coilPath1 = computed(
  () => `${coil.value.a.x},${coil.value.a.y} ${coil.value.b.x},${coil.value.b.y}`,
);
const coilPath2 = computed(
  () =>
    `${coil.value.c.x},${coil.value.c.y} ${coil.value.d.x},${coil.value.d.y} ${coil.value.a.x},${coil.value.a.y}`,
);

const currentOpacity = computed(() => Math.min(0.95, Math.abs(Math.cos(angle.value)) * 1.5));
const currentArrow = computed(() => {
  const sign = Math.cos(angle.value) >= 0 ? 1 : -1;
  return {
    from: { x: 760, y: 320 - 20 * sign },
    to: { x: 760, y: 320 + 20 * sign },
  };
});

const tick = (time: number): void => {
  if (!animated) return;
  if (!last) last = time;
  const delta = Math.min(0.05, (time - last) / 1000);
  last = time;
  angle.value = (angle.value + delta * 0.9) % (Math.PI * 2);
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  const reduced = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (animated && !reduced) raf = requestAnimationFrame(tick);
});

onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>
