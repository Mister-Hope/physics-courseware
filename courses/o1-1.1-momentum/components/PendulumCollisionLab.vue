<!-- 第 2 页：双摆碰撞探究。质量比 r=m_C/m_B 可调（1–3），按弹性碰撞后的速度由机械能守恒换算摆角；
     碰后速度仅作模型计算，屏上只给现象结论。step=0 停释放瞬间，step>=1 播放一次并停在最高点。 -->
<script setup>
import { computed, ref, watch } from "vue";

const { step = 0 } = defineProps({
  step: { type: Number, default: 0 },
});

const ratio = ref(1);
const animKey = ref(1); // 避开与 v-if 分支自动 key(0) 撞车，否则 Vue 复用旧 <g>、静态 class 不更新
watch(ratio, () => {
  animKey.value += 1;
});

const THETA0 = 42; // 释放角（度）
const L = 185;
const R = 20;
const PIVOT_Y = 30;
const PIVOT_A = 350;
const PIVOT_B = 390;
const DEG = Math.PI / 180;

const heavy = computed(() => ratio.value > 1.001);
const labelA = computed(() => (heavy.value ? "C" : "A"));

// 等质量弹性碰撞交换速度；一般情形 v_B' = 2r/(1+r)·v0，v_A' = (r−1)/(r+1)·v0
const afterV = (r) => {
  const e0 = 1 - Math.cos(THETA0 * DEG);
  const hB = ((2 * r) / (1 + r)) ** 2 * e0;
  const hA = ((r - 1) / (1 + r)) ** 2 * e0;
  const ang = (h) => Math.acos(Math.min(1, Math.max(-0.98, 1 - h))) / DEG;
  return { a: ang(hA), b: ang(hB) };
};
const angles = computed(() => afterV(ratio.value));

const caption = computed(() => {
  if (ratio.value <= 1.02) return "A 停下，B 摆到释放高度";
  return "C 仍向右，B 摆过释放高度";
});

const releaseY = computed(() => PIVOT_Y + L * Math.cos(THETA0 * DEG));
const yOf = (deg) => PIVOT_Y + L * Math.cos(deg * DEG);

// 摆角以“向右偏”为正方向；SVG 正 rotate 是顺时针（把向下悬线摆向左侧），故动画用负角。
// 初始 A 在左侧 → rotate(+THETA0)；碰后 A、B 都向右 → rotate(-end)。
const rootStyle = computed(() => ({
  "--a-start": `${THETA0}deg`,
  "--a-end": `${-angles.value.a}deg`,
  "--b-end": `${-angles.value.b}deg`,
}));

/** 悬线向右偏 deg 度后球的圆心坐标 */
const ballAt = (pivot, deg) => ({
  x: pivot + L * Math.sin(deg * DEG),
  y: PIVOT_Y + L * Math.cos(deg * DEG),
});
const aInit = ballAt(PIVOT_A, -THETA0);
const bInit = ballAt(PIVOT_B, 0);
const aEnd = computed(() => ballAt(PIVOT_A, angles.value.a));
const bEnd = computed(() => ballAt(PIVOT_B, angles.value.b));
</script>

<template>
  <div class="pc-lab" :style="rootStyle">
    <svg
      viewBox="0 0 720 300"
      class="pc-svg"
      role="img"
      aria-label="两个悬挂钢球碰撞并摆起的演示：可改变 C 与 B 的质量比"
    >
      <line
        x1="270"
        y1="24"
        x2="470"
        y2="24"
        stroke="var(--c-text-dim)"
        stroke-width="4"
        stroke-linecap="round"
      />
      <line x1="270" y1="14" x2="270" y2="34" stroke="var(--c-text-dim)" stroke-width="2" />
      <line x1="470" y1="14" x2="470" y2="34" stroke="var(--c-text-dim)" stroke-width="2" />
      <circle :cx="PIVOT_A" :cy="PIVOT_Y" r="4.5" fill="var(--c-text-dim)" />
      <circle :cx="PIVOT_B" :cy="PIVOT_Y" r="4.5" fill="var(--c-text-dim)" />

      <g v-show="step >= 1">
        <line
          x1="170"
          :y1="releaseY"
          x2="612"
          :y2="releaseY"
          stroke="var(--c-text-dim)"
          stroke-width="1.4"
          stroke-dasharray="6 6"
          opacity="0.75"
        />
        <text x="164" :y="releaseY + 5" fill="var(--c-text-dim)" font-size="15" text-anchor="end">
          释放高度
        </text>
        <line
          x1="392"
          :y1="yOf(angles.b)"
          x2="612"
          :y2="yOf(angles.b)"
          stroke="var(--c-sky)"
          stroke-width="1.6"
          stroke-dasharray="5 5"
          opacity="0.9"
        />
        <text x="618" :y="yOf(angles.b) + 5" fill="var(--c-sky)" font-size="15">最高点</text>
      </g>

      <g v-if="step < 1">
        <g :transform="`rotate(${THETA0} ${PIVOT_A} ${PIVOT_Y})`">
          <line
            :x1="PIVOT_A"
            :y1="PIVOT_Y"
            :x2="PIVOT_A"
            :y2="PIVOT_Y + L"
            stroke="var(--c-text-dim)"
            stroke-width="2"
          />
          <circle :cx="PIVOT_A" :cy="PIVOT_Y + L" :r="R" fill="var(--c-accent)" />
        </g>
        <g>
          <line
            :x1="PIVOT_B"
            :y1="PIVOT_Y"
            :x2="PIVOT_B"
            :y2="PIVOT_Y + L"
            stroke="var(--c-text-dim)"
            stroke-width="2"
          />
          <circle :cx="PIVOT_B" :cy="PIVOT_Y + L" :r="R" fill="var(--c-sky)" />
        </g>
        <text
          :x="aInit.x - 28"
          :y="aInit.y + 6"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="20"
          text-anchor="end"
        >
          {{ labelA }}
        </text>
        <text
          :x="bInit.x + 28"
          :y="bInit.y + 6"
          fill="var(--c-sky)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="20"
          text-anchor="start"
        >
          B
        </text>
      </g>

      <g v-else :key="animKey">
        <g class="pc-arm pc-arm-a" :style="{ transformOrigin: `${PIVOT_A}px ${PIVOT_Y}px` }">
          <line
            :x1="PIVOT_A"
            :y1="PIVOT_Y"
            :x2="PIVOT_A"
            :y2="PIVOT_Y + L"
            stroke="var(--c-text-dim)"
            stroke-width="2"
          />
          <circle :cx="PIVOT_A" :cy="PIVOT_Y + L" :r="R" fill="var(--c-accent)" />
        </g>
        <g class="pc-arm pc-arm-b" :style="{ transformOrigin: `${PIVOT_B}px ${PIVOT_Y}px` }">
          <line
            :x1="PIVOT_B"
            :y1="PIVOT_Y"
            :x2="PIVOT_B"
            :y2="PIVOT_Y + L"
            stroke="var(--c-text-dim)"
            stroke-width="2"
          />
          <circle :cx="PIVOT_B" :cy="PIVOT_Y + L" :r="R" fill="var(--c-sky)" />
        </g>
        <text
          :x="aEnd.x + 27"
          :y="aEnd.y + 7"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="20"
          text-anchor="start"
        >
          {{ labelA }}
        </text>
        <text
          :x="bEnd.x + 27"
          :y="bEnd.y + 7"
          fill="var(--c-sky)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="20"
          text-anchor="start"
        >
          B
        </text>
        <g class="pc-burst" stroke="var(--c-accent-light)" stroke-width="2" stroke-linecap="round">
          <line x1="370" y1="215" x2="370" y2="198" />
          <line x1="370" y1="215" x2="355" y2="204" />
          <line x1="370" y1="215" x2="385" y2="204" />
          <line x1="370" y1="215" x2="348" y2="216" />
          <line x1="370" y1="215" x2="392" y2="216" />
        </g>
      </g>
    </svg>

    <div class="pc-controls">
      <CourseSlider
        v-model="ratio"
        label="质量比"
        label-tex="m_C/m_B"
        :min="1"
        :max="3"
        :step="0.1"
        accent="gold"
        label-width="10.5rem"
        aria-label="C 与 B 的质量比"
      />
      <div class="pc-caption" :class="{ 'pc-hidden': step < 1 }">{{ caption }}</div>
    </div>
  </div>
</template>

<style scoped>
.pc-lab {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  width: 100%;
  min-width: 0;
}

.pc-svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 272px;
}

.pc-controls {
  display: flex;
  gap: 1.4rem;
  align-items: center;
  padding: 0 1.6rem 0 0.6rem;
}

.pc-controls :deep(.cs-row) {
  flex: 1 1 auto;
}

.pc-caption {
  flex: 0 0 13.5rem;

  width: 13.5rem;
  padding: 0.28rem 0.6rem;
  border: 1px solid var(--c-border);
  border-radius: 0.6rem;

  background: var(--c-surface);
  color: var(--c-text-dim);

  font-size: 0.86rem;
  text-align: center;
  white-space: nowrap;
}

.pc-hidden {
  visibility: hidden;
}

.pc-arm {
  transform-box: view-box;
}

.pc-arm-a {
  animation: pc-swing-a 1.7s both;
}

.pc-arm-b {
  animation: pc-swing-b 1.7s both;
}

.pc-burst {
  opacity: 0;
  animation: pc-flash 1.7s both;
}

@keyframes pc-swing-a {
  0% {
    transform: rotate(var(--a-start));
    animation-timing-function: cubic-bezier(0.45, 0, 0.85, 0.55);
  }

  45% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.15, 0.55, 0.45, 1);
  }

  100% {
    transform: rotate(var(--a-end));
  }
}

@keyframes pc-swing-b {
  0%,
  45% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.15, 0.55, 0.45, 1);
  }

  100% {
    transform: rotate(var(--b-end));
  }
}

@keyframes pc-flash {
  0%,
  42% {
    opacity: 0;
  }

  47% {
    opacity: 1;
  }

  60%,
  100% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pc-arm-a,
  .pc-arm-b,
  .pc-burst {
    animation: none;
  }

  .pc-arm-a {
    transform: rotate(var(--a-end));
  }

  .pc-arm-b {
    transform: rotate(var(--b-end));
  }
}
</style>
