<!-- 1.4 第 7 页：拖动分子间距 r，看分子力方向与分子势能同步变化（Lennard-Jones 型定性势能，F = −dE/dr） -->
<script setup lang="ts">
import { computed, ref } from "vue";

/** R 以 r0 为单位；u=1 是平衡距离 */
const u = ref(2.4);

/** 归一化势能（只用它的形态与导数，不给学生数值） */
const potentialAt = (value: number): number => value ** -12 - 2 * value ** -6;
/** F = −dU/du：正表示斥力，负表示引力 */
const forceAt = (value: number): number => 12 * value ** -13 - 12 * value ** -7;

const energy = computed(() => potentialAt(u.value));
const force = computed(() => forceAt(u.value));
const isZero = computed(() => Math.abs(force.value) < 1e-9);
const isRepulsion = computed(() => force.value > 0);
const forceLabel = computed(() =>
  isZero.value ? "分子力为零" : isRepulsion.value ? "斥力" : "引力",
);

/** 绘制用的箭头长度（定性，按力的大小缩放后封顶） */
const arrowLength = computed(() =>
  isZero.value ? 0 : Math.min(46, 22 + 14 * Math.log10(1 + 10 * Math.abs(force.value))),
);

const aX = 76;
const bX = computed(() => aX + 58 * u.value);
const viewWidth = 380;
const centerX = computed(() => (aX + bX.value) / 2);

const arrows = computed(() => {
  if (isZero.value) return [];
  const len = arrowLength.value;
  const rep = isRepulsion.value;
  const edge = 19;
  const aStart = aX + (rep ? -edge : edge);
  const bStart = bX.value + (rep ? edge : -edge);
  const aEnd = aX + (rep ? -(edge + len) : edge + len);
  const bEnd = bX.value + (rep ? edge + len : -(edge + len));
  return [
    { key: "a", from: { x: aStart, y: 56 }, to: { x: aEnd, y: 56 } },
    { key: "b", from: { x: bStart, y: 56 }, to: { x: bEnd, y: 56 } },
  ];
});

const curvePoints = computed(() => {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= 160; i++) {
    const value = 0.86 + ((4 - 0.86) * i) / 160;
    pts.push({ x: value, y: potentialAt(value) });
  }
  return [
    { points: pts, color: "var(--c-accent)", width: 2.6 },
    {
      points: [
        { x: 1, y: -1 },
        { x: 1, y: 0 },
      ],
      color: "var(--c-text-dim)",
      width: 1,
      dashed: true,
    },
  ];
});

const labels = computed(() => [
  {
    x: u.value,
    y: energy.value,
    dot: 6,
    dotColor: isZero.value
      ? "var(--c-accent)"
      : isRepulsion.value
        ? "var(--c-danger)"
        : "var(--c-physics)",
  },
  { x: 1, y: 0.06, tex: "r_0", anchor: "top" as const, size: 15 },
]);
</script>

<template>
  <div class="apl">
    <div class="apl-molecules">
      <svg
        :viewBox="`0 0 ${viewWidth} 118`"
        width="100%"
        height="auto"
        role="img"
        aria-label="两个分子间的距离、作用力与势能"
      >
        <defs>
          <radialGradient id="apl-a" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#ccfbf1" />
            <stop offset="55%" stop-color="#2dd4bf" />
            <stop offset="100%" stop-color="#0f766e" />
          </radialGradient>
          <radialGradient id="apl-b" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#fde68a" />
            <stop offset="55%" stop-color="#e2a846" />
            <stop offset="100%" stop-color="#b87516" />
          </radialGradient>
        </defs>
        <line
          x1="24"
          y1="56"
          x2="356"
          y2="56"
          stroke="var(--c-border)"
          stroke-width="1.2"
          stroke-dasharray="4 5"
        />
        <circle :cx="aX" cy="56" r="32" fill="var(--c-physics)" opacity="0.08" />
        <circle :cx="bX" cy="56" r="32" fill="var(--c-accent)" opacity="0.08" />
        <circle
          :cx="aX"
          cy="56"
          r="18"
          fill="url(#apl-a)"
          stroke="var(--c-physics)"
          stroke-width="1.6"
        />
        <text
          :x="aX"
          y="56"
          text-anchor="middle"
          dominant-baseline="central"
          fill="#062a26"
          font-size="15"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          A
        </text>
        <ellipse
          :cx="aX - 6"
          cy="49"
          rx="5"
          ry="2.8"
          fill="#ffffff"
          opacity="0.45"
          :transform="`rotate(-25 ${aX - 6} 49)`"
        />
        <circle
          :cx="bX"
          cy="56"
          r="18"
          fill="url(#apl-b)"
          stroke="var(--c-accent)"
          stroke-width="1.6"
        />
        <text
          :x="bX"
          y="56"
          text-anchor="middle"
          dominant-baseline="central"
          fill="#3a2404"
          font-size="15"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          B
        </text>
        <ellipse
          :cx="bX - 6"
          cy="49"
          rx="5"
          ry="2.8"
          fill="#ffffff"
          opacity="0.45"
          :transform="`rotate(-25 ${bX - 6} 49)`"
        />
        <CourseArrow
          v-for="arrow in arrows"
          :key="arrow.key"
          :from="arrow.from"
          :to="arrow.to"
          :stroke="isRepulsion ? 'var(--c-danger)' : 'var(--c-physics)'"
          :stroke-width="2.4"
          :head-size="8"
        />
        <text
          :x="centerX"
          y="16"
          text-anchor="middle"
          :fill="
            isZero ? 'var(--c-text-dim)' : isRepulsion ? 'var(--c-danger)' : 'var(--c-physics)'
          "
          font-size="15"
          font-family="sans-serif"
        >
          {{ forceLabel }}
        </text>
        <g>
          <line
            :x1="aX"
            y1="88"
            :x2="bX"
            y2="88"
            stroke="var(--c-text-mute)"
            stroke-width="1"
            stroke-dasharray="3 4"
          />
          <line :x1="aX" y1="83" :x2="aX" y2="93" stroke="var(--c-text-mute)" stroke-width="1" />
          <line :x1="bX" y1="83" :x2="bX" y2="93" stroke="var(--c-text-mute)" stroke-width="1" />
          <text
            :x="centerX"
            y="109"
            text-anchor="middle"
            fill="var(--c-text-dim)"
            font-size="16"
            font-family="KaTeX_Math"
            font-style="italic"
          >
            r
          </text>
        </g>
      </svg>
    </div>

    <CourseSlider
      v-model="u"
      :min="0.86"
      :max="3.6"
      :step="0.02"
      label="距离比"
      label-tex="\dfrac{r}{r_0}"
      label-width="6rem"
      layout="tight"
    >
      <template #value>{{ u.toFixed(2) }}</template>
    </CourseSlider>

    <div class="apl-plot">
      <CoordAxes
        :x-range="[0, 4.2]"
        :y-range="[-1.32, 1.5]"
        :x-axis="{ quantity: 'r', side: 'below' }"
        :y-axis="{ quantity: 'E', sub: 'p', side: 'left' }"
        :curves="curvePoints"
        :labels="labels"
        :ticks="{ x: [], y: [], origin: false }"
        :view="{ width: 420, height: 150 }"
        :font-scale="0.7"
      />
    </div>
  </div>
</template>

<style scoped>
.apl {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  width: 100%;
  min-width: 0;
}

.apl-molecules {
  width: 100%;
  min-width: 0;
}

.apl-molecules svg {
  display: block;
  width: 100%;
  height: auto;
}

.apl-plot {
  position: relative;
  width: 100%;
  min-width: 0;
}

.apl-plot :deep(svg) {
  width: 100%;
  height: auto;
}
</style>
