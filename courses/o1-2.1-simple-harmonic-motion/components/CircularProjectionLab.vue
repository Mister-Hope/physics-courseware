<!--
  2.1 匀速圆周运动的投影演示（投影点做简谐运动）：
  左侧参考圆：P 点从最高点出发顺时针匀速转动（角速度 ω），它在水平直径上的投影点为 Q；
  右侧 x-t 图：Q 的位移随时间的正弦曲线（随 P 的转动同步滚动，金色/青色一一对应）；
  可播放/暂停，并可调节角速度 ω 与半径 A（半径 A 就是振幅）。
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";

const TAU = Math.PI * 2;
const CX = 128;
const CY = 146;
const MAX_R = 88;
const CURSOR_X = 6;
const T_RANGE = 6.6;
const Y_RANGE = 1.15;

const omega = ref(2);
const amplitude = ref(0.8);
const theta = ref(0);
const playing = ref(false);

let raf = 0;
let lastTime = 0;

const tick = (now: number): void => {
  raf = 0;
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;
  theta.value = (theta.value + omega.value * dt) % TAU;
  if (playing.value) raf = requestAnimationFrame(tick);
};

const ensureLoop = (): void => {
  if (raf) return;
  lastTime = performance.now();
  raf = requestAnimationFrame(tick);
};

const togglePlay = (): void => {
  playing.value = !playing.value;
  if (playing.value) ensureLoop();
};

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
});

const radius = computed(() => amplitude.value * MAX_R);
const currentX = computed(() => amplitude.value * Math.sin(theta.value));

const arcPath = computed(() => {
  const arcR = Math.max(20, radius.value * 0.34);
  const th = ((theta.value % TAU) + TAU) % TAU;
  const ex = CX + arcR * Math.sin(th);
  const ey = CY + arcR * Math.cos(th);
  const largeArc = th > Math.PI ? 1 : 0;
  return `M ${CX} ${CY + arcR} A ${arcR} ${arcR} 0 ${largeArc} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
});

const geometry = computed(() => {
  const R = radius.value;
  const th = ((theta.value % TAU) + TAU) % TAU;
  const sin = Math.sin(th);
  const cos = Math.cos(th);
  const px = CX + R * sin;
  const py = CY + R * cos;
  const arcR = Math.max(20, R * 0.34);
  const labelR = arcR + 9;
  const labelAngle = th - 0.35;
  const midX = CX + (px - CX) * 0.72;
  return {
    px,
    py,
    qx: px,
    aLabelX: CX + (px - CX) * 0.68 + cos * 13,
    aLabelY: CY + (py - CY) * 0.68 - sin * 13 + 5,
    pLabelX: px + sin * 19,
    pLabelY: py + cos * 19 + 5,
    angleLabelX: CX + labelR * Math.sin(labelAngle),
    angleLabelY: CY + labelR * Math.cos(labelAngle) + 5,
    midX,
    showXLabel: Math.abs(currentX.value) > amplitude.value * 0.14,
  };
});

const curves = computed(() => [
  {
    formula: (u: number): number =>
      amplitude.value * Math.sin(theta.value + omega.value * (u - CURSOR_X)),
    samples: 260,
    color: "var(--c-physics)",
    width: 2.6,
  },
]);
</script>

<template>
  <div class="cp-lab">
    <div class="cp-stage">
      <svg
        class="cp-circle"
        viewBox="0 0 322 292"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle :cx="CX" :cy="CY" :r="radius" fill="var(--c-accent)" opacity="0.05" />
        <circle
          :cx="CX"
          :cy="CY"
          :r="radius"
          fill="none"
          stroke="var(--c-text-dim)"
          stroke-width="1.7"
          opacity="0.65"
        />
        <CourseArrow
          :from="{ x: 18, y: CY }"
          :to="{ x: 292, y: CY }"
          stroke="var(--c-text-dim)"
          stroke-width="1.5"
        />
        <text
          x="299"
          :y="CY + 6"
          fill="var(--c-text-dim)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="18"
        >
          x
        </text>
        <line
          :x1="CX"
          :y1="CY"
          :x2="CX"
          :y2="CY + radius"
          stroke="var(--c-text-dim)"
          stroke-width="1.3"
          stroke-dasharray="5 5"
          opacity="0.6"
        />
        <path :d="arcPath" fill="none" stroke="var(--c-accent)" stroke-width="1.8" />
        <text
          :x="geometry.angleLabelX"
          :y="geometry.angleLabelY"
          text-anchor="middle"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="15"
        >
          ωt
        </text>
        <line
          :x1="CX"
          :y1="CY"
          :x2="geometry.px"
          :y2="geometry.py"
          stroke="var(--c-accent)"
          stroke-width="2.3"
        />
        <text
          :x="geometry.aLabelX"
          :y="geometry.aLabelY"
          text-anchor="middle"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="16"
        >
          A
        </text>
        <line
          :x1="geometry.px"
          :y1="geometry.py"
          :x2="geometry.qx"
          :y2="CY"
          stroke="var(--c-physics)"
          stroke-width="1.7"
          stroke-dasharray="6 5"
          opacity="0.9"
        />
        <line
          :x1="CX"
          :y1="CY"
          :x2="geometry.qx"
          :y2="CY"
          stroke="var(--c-physics)"
          stroke-width="3"
        />
        <circle :cx="geometry.qx" :cy="CY" r="11" fill="var(--c-physics)" opacity="0.16" />
        <circle :cx="geometry.qx" :cy="CY" r="6" fill="var(--c-physics)" />
        <text
          v-if="geometry.showXLabel"
          :x="geometry.midX"
          :y="CY + 23"
          text-anchor="middle"
          fill="var(--c-physics)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="16"
        >
          x
        </text>
        <circle :cx="geometry.px" :cy="geometry.py" r="9" fill="var(--c-accent)" opacity="0.2" />
        <circle :cx="geometry.px" :cy="geometry.py" r="5.5" fill="var(--c-accent)" />
        <text
          :x="geometry.pLabelX"
          :y="geometry.pLabelY"
          text-anchor="middle"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="17"
          stroke="var(--c-bg)"
          stroke-width="3"
          paint-order="stroke"
        >
          P
        </text>
        <circle :cx="CX" :cy="CY" r="2.6" fill="var(--c-text-dim)" />
        <text
          :x="CX - 12"
          :y="CY + 19"
          text-anchor="middle"
          fill="var(--c-text-dim)"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="16"
        >
          O
        </text>
      </svg>
      <div class="cp-graph">
        <CoordAxes
          :x-range="[0, T_RANGE]"
          :y-range="[-Y_RANGE, Y_RANGE]"
          :x-axis="{ quantity: 't', unit: 's', side: 'below' }"
          :y-axis="{ quantity: 'x', unit: 'm' }"
          :curves="curves"
          :ticks="{ x: [], y: [], labels: false }"
          :view="{ width: 460, height: 300 }"
        >
          <template #overlay="{ x, y }">
            <line
              :x1="x(CURSOR_X)"
              :y1="y(0)"
              :x2="x(CURSOR_X)"
              :y2="y(currentX)"
              stroke="var(--c-physics)"
              stroke-width="1.3"
              stroke-dasharray="4 4"
              opacity="0.55"
            />
            <circle
              :cx="x(CURSOR_X)"
              :cy="y(currentX)"
              r="9"
              fill="var(--c-physics)"
              opacity="0.2"
            />
            <circle :cx="x(CURSOR_X)" :cy="y(currentX)" r="5" fill="var(--c-physics)" />
          </template>
        </CoordAxes>
      </div>
      <div class="cp-controls">
        <button
          class="cp-play"
          type="button"
          :aria-label="playing ? '暂停' : '播放'"
          @click="togglePlay"
        >
          <mdi-pause v-if="playing" class="cp-play-icon" />
          <mdi-play v-else class="cp-play-icon" />
          <span>{{ playing ? "暂停" : "播放" }}</span>
        </button>
        <div class="cp-control">
          <div class="cp-control-head">
            <span>角速度 <Latex tex="\omega" /></span>
            <span class="cp-control-val">{{ omega.toFixed(1) }}<Latex tex="\ \text{rad/s}" /></span>
          </div>
          <CourseSlider
            v-model="omega"
            :min="1"
            :max="3"
            :step="0.1"
            layout="bare"
            accent="gold"
            aria-label="角速度"
          />
        </div>
        <div class="cp-control">
          <div class="cp-control-head">
            <span>半径 <Latex tex="A" /></span>
            <span class="cp-control-val">{{ amplitude.toFixed(2) }}<Latex tex="\ \text{m}" /></span>
          </div>
          <CourseSlider
            v-model="amplitude"
            :min="0.7"
            :max="1"
            :step="0.05"
            layout="bare"
            accent="blue"
            aria-label="半径"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cp-lab {
  width: 100%;
  min-width: 0;
}

.cp-stage {
  display: grid;
  grid-template-columns: minmax(0, 0.98fr) minmax(0, 1.28fr) 9.4rem;
  gap: 0.85rem;
  align-items: center;

  width: 100%;
  min-width: 0;
}

.cp-circle {
  display: block;
  width: 100%;
  height: auto;
}

.cp-graph {
  width: 100%;
  min-width: 0;
}

.cp-controls {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
}

.cp-play {
  display: flex;
  gap: 0.3rem;
  align-items: center;
  justify-content: center;

  padding: 0.18rem 0.7rem;
  border: 1px solid var(--c-accent);
  border-radius: 999px;

  background: var(--c-accent-soft);
  color: var(--c-accent);

  font-weight: 700;
  font-size: 0.9rem;
  white-space: nowrap;

  cursor: pointer;
}

.cp-play-icon {
  font-size: 1.15rem;
}

.cp-control {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
  min-width: 0;
}

.cp-control-head {
  display: flex;
  gap: 0.3rem;
  align-items: baseline;
  justify-content: space-between;

  color: var(--c-text-dim);

  font-size: 0.78rem;
  white-space: nowrap;
}

.cp-control-val {
  color: var(--c-text);
  font-weight: 600;
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
}
</style>
