<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const {
  play = false,
  showDisplacements = false,
  showHeat = false,
} = defineProps<{
  play?: boolean;
  showDisplacements?: boolean;
  showHeat?: boolean;
}>();

const MASS = 1;
const MU = 0.2;
const G = 10;
const BELT_SPEED = 2;
const FRICTION = MU * MASS * G;
const ACCEL = MU * G;
const MATCH_TIME = BELT_SPEED / ACCEL;
const END_TIME = 1.4;
const PIXELS_PER_METRE = 160;
const START_X = 120;
const BELT_X = 64;
const BELT_WIDTH = 600;
const BELT_Y = 100;
const BELT_HEIGHT = 34;
const BLOCK_WIDTH = 54;
const BLOCK_HEIGHT = 32;
const TICK_GAP = 30;
const TICK_COUNT = 18;

const root = ref<HTMLElement | null>(null);
const elapsed = ref(0);

const t = computed(() => Math.min(elapsed.value, END_TIME));
const sBlock = computed(() => {
  const slidingTime = Math.min(t.value, MATCH_TIME);
  const matchedTime = Math.max(0, t.value - MATCH_TIME);

  return 0.5 * ACCEL * slidingTime * slidingTime + BELT_SPEED * matchedTime;
});
const sBelt = computed(() => BELT_SPEED * t.value);
const relativeDisplacement = computed(() => sBelt.value - sBlock.value);
const heat = computed(() => FRICTION * relativeDisplacement.value);
const xBlock = computed(() => START_X + sBlock.value * PIXELS_PER_METRE);
const xMark = computed(() => START_X + sBelt.value * PIXELS_PER_METRE);
const blockDisplacementMid = computed(() => (START_X + xBlock.value) / 2);
const beltDisplacementMid = computed(() => (START_X + xMark.value) / 2);
const relativeMid = computed(() => (xBlock.value + xMark.value) / 2);
const beltShift = computed(() => (sBelt.value * PIXELS_PER_METRE) % TICK_GAP);
const beltTicks = computed(() =>
  Array.from(
    { length: TICK_COUNT },
    (_, index) => BELT_X + ((index * TICK_GAP + beltShift.value) % BELT_WIDTH),
  ),
);

let raf = 0;
let last = 0;
let resizeObserver: ResizeObserver | undefined,
  resumeTimer: ReturnType<typeof globalThis.setInterval> | undefined;

const isVisible = (): boolean => {
  const element = root.value;

  return Boolean(element && element.getClientRects().length > 0 && !document.hidden);
};

const tick = (now: number): void => {
  raf = 0;
  if (!isVisible()) return;
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  elapsed.value = Math.min(elapsed.value + dt, END_TIME);
  if (elapsed.value < END_TIME) raf = requestAnimationFrame(tick);
};

const ensureLoop = (): void => {
  if (raf || !play || elapsed.value >= END_TIME || !isVisible()) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
};

watch(
  () => play,
  (playing) => {
    cancelAnimationFrame(raf);
    raf = 0;
    elapsed.value = 0;
    if (playing) ensureLoop();
  },
);

onMounted(() => {
  const element = root.value;
  if (!element) return;
  resizeObserver = new ResizeObserver(ensureLoop);
  resizeObserver.observe(element);
  resumeTimer = globalThis.setInterval(ensureLoop, 400);
  document.addEventListener("visibilitychange", ensureLoop);
  if (play) ensureLoop();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  if (resumeTimer) clearInterval(resumeTimer);
  resizeObserver?.disconnect();
  document.removeEventListener("visibilitychange", ensureLoop);
});
</script>

<template>
  <div ref="root" class="belt-heat-lab">
    <svg
      viewBox="0 0 720 270"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="物块轻放在向右匀速运动的传送带上，物块先被摩擦力加速，共速后随带运动"
    >
      <rect
        x="64"
        y="100"
        width="600"
        height="34"
        rx="17"
        fill="var(--c-accent-2)"
        fill-opacity="0.1"
        stroke="var(--c-accent-2)"
        stroke-width="3"
      />
      <g stroke="var(--c-accent-2)" stroke-width="2" stroke-linecap="round" opacity="0.45">
        <line
          v-for="tickX in beltTicks"
          :key="tickX"
          :x1="tickX"
          y1="110"
          :x2="tickX + 12"
          y2="124"
        />
      </g>
      <text
        x="492"
        y="50"
        text-anchor="end"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        u
      </text>
      <text x="500" y="50" font-size="19" font-family="KaTeX_Main" fill="var(--c-text-dim)">
        = 2 m/s
      </text>
      <CourseArrow
        :from="{ x: 592, y: 42 }"
        :to="{ x: 650, y: 42 }"
        stroke="var(--c-accent-2)"
        :stroke-width="3"
      />
      <text
        x="603"
        y="94"
        text-anchor="middle"
        font-size="20"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text-dim)"
      >
        μ
      </text>
      <text x="615" y="94" font-size="18" font-family="KaTeX_Main" fill="var(--c-text-dim)">
        = 0.20
      </text>
      <circle :cx="xMark" :cy="BELT_Y + BELT_HEIGHT / 2" r="5" fill="var(--c-accent-2)" />
      <rect
        :x="xBlock"
        :y="BELT_Y - BLOCK_HEIGHT"
        :width="BLOCK_WIDTH"
        :height="BLOCK_HEIGHT"
        rx="8"
        fill="var(--c-accent)"
        fill-opacity="0.24"
        stroke="var(--c-accent)"
        stroke-width="3"
      />
      <text
        :x="xBlock + BLOCK_WIDTH / 2"
        :y="BELT_Y - 9"
        text-anchor="middle"
        font-size="21"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-accent)"
      >
        m
      </text>
      <g v-if="showDisplacements" fill="none" stroke-width="2.5">
        <line :x1="START_X" y1="154" :x2="xBlock" y2="154" stroke="var(--c-accent)" />
        <line :x1="START_X" y1="150" :x2="START_X" y2="158" stroke="var(--c-accent)" />
        <line :x1="xBlock" y1="150" :x2="xBlock" y2="158" stroke="var(--c-accent)" />
        <text
          :x="blockDisplacementMid"
          y="180"
          text-anchor="middle"
          font-size="19"
          font-family="KaTeX_Main"
          fill="var(--c-accent)"
        >
          <tspan font-family="KaTeX_Math" font-style="italic">s</tspan>
          <tspan font-size="13" dy="3">物块</tspan>
          <tspan dy="-3"> = {{ sBlock.toFixed(2) }} m</tspan>
        </text>
        <line :x1="START_X" y1="193" :x2="xMark" y2="193" stroke="var(--c-accent-2)" />
        <line :x1="START_X" y1="189" :x2="START_X" y2="197" stroke="var(--c-accent-2)" />
        <line :x1="xMark" y1="189" :x2="xMark" y2="197" stroke="var(--c-accent-2)" />
        <text
          :x="beltDisplacementMid"
          y="219"
          text-anchor="middle"
          font-size="19"
          font-family="KaTeX_Main"
          fill="var(--c-accent-2)"
        >
          <tspan font-family="KaTeX_Math" font-style="italic">s</tspan>
          <tspan font-size="13" dy="3">带</tspan>
          <tspan dy="-3"> = {{ sBelt.toFixed(2) }} m</tspan>
        </text>
      </g>
      <g v-if="showDisplacements">
        <line :x1="xBlock" y1="241" :x2="xMark" y2="241" stroke="var(--c-ok)" stroke-width="2.5" />
        <line :x1="xBlock" y1="236" :x2="xBlock" y2="246" stroke="var(--c-ok)" stroke-width="2.5" />
        <line :x1="xMark" y1="236" :x2="xMark" y2="246" stroke="var(--c-ok)" stroke-width="2.5" />
        <text
          :x="relativeMid"
          y="257"
          text-anchor="middle"
          font-size="18"
          font-family="KaTeX_Main"
          fill="var(--c-ok)"
        >
          <tspan font-family="KaTeX_Math" font-style="italic">Δs</tspan>
          <tspan> = {{ relativeDisplacement.toFixed(2) }} m</tspan>
        </text>
      </g>
      <g v-if="showHeat">
        <text
          x="360"
          y="42"
          text-anchor="middle"
          font-size="20"
          font-family="KaTeX_Math"
          font-style="italic"
          fill="var(--c-warn)"
        >
          <tspan font-family="KaTeX_Math" font-style="italic">Q</tspan>
          <tspan> = f</tspan>
          <tspan font-family="KaTeX_Math" font-style="italic">Δs</tspan>
          <tspan> = {{ heat.toFixed(2) }} J</tspan>
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.belt-heat-lab {
  width: 100%;
  min-width: 0;
}

.belt-heat-lab svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
