<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const { play = false, reveal = false } = defineProps<{
  play?: boolean;
  reveal?: boolean;
}>();

const MASS_A = 2;
const MASS_B = 1;
const G = 10;
const H = 0.2;
const ACCEL = ((MASS_A - MASS_B) * G) / (MASS_A + MASS_B);
const T_END = Math.sqrt((2 * H) / ACCEL);
const DISPLAY_TIME = 3;
const BLOCK_TOP = 130;
const PIXELS_PER_METRE = 240;

const root = ref<HTMLElement | null>(null);
const elapsed = ref(0);

const progress = computed(() => Math.min(elapsed.value / DISPLAY_TIME, 1));
const currentH = computed(() => H * progress.value);
const aTop = computed(() => BLOCK_TOP + currentH.value * PIXELS_PER_METRE);
const bTop = computed(() => BLOCK_TOP - currentH.value * PIXELS_PER_METRE);

const finalSpeed = ACCEL * T_END;
const finalEA = 0.5 * MASS_A * finalSpeed ** 2 - MASS_A * G * H;
const finalEB = 0.5 * MASS_B * finalSpeed ** 2 + MASS_B * G * H;

const signed = (value: number): string => {
  const rounded = value.toFixed(2);

  return value > 0 ? `+${rounded}` : rounded;
};

const hTex = computed(() => `h=${H.toFixed(2)}\\ \\text{m}`);
const vTex = computed(() => `v\\approx${finalSpeed.toFixed(2)}\\ \\text{m/s}`);
const eaTex = computed(() => `\\Delta E_A=${signed(finalEA)}\\ \\text{J}`);
const ebTex = computed(() => `\\Delta E_B=${signed(finalEB)}\\ \\text{J}`);
const esysTex = computed(() => `\\Delta E_{\\text{系统}}=0.00\\ \\text{J}`);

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
  elapsed.value = Math.min(elapsed.value + dt, DISPLAY_TIME);
  if (elapsed.value < DISPLAY_TIME) raf = requestAnimationFrame(tick);
};

const ensureLoop = (): void => {
  if (raf || !play || elapsed.value >= DISPLAY_TIME || !isVisible()) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
};

const restart = (): void => {
  cancelAnimationFrame(raf);
  raf = 0;
  elapsed.value = 0;
  ensureLoop();
};

watch(
  () => play,
  (playing) => {
    if (playing) {
      restart();
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
      elapsed.value = 0;
    }
  },
);

onMounted(() => {
  const element = root.value;
  if (!element) return;
  resizeObserver = new ResizeObserver(ensureLoop);
  resizeObserver.observe(element);
  resumeTimer = globalThis.setInterval(ensureLoop, 400);
  document.addEventListener("visibilitychange", ensureLoop);
  if (play) restart();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  if (resumeTimer) clearInterval(resumeTimer);
  resizeObserver?.disconnect();
  document.removeEventListener("visibilitychange", ensureLoop);
});
</script>

<template>
  <div ref="root" class="ce-lab">
    <div class="ce-stage">
      <svg
        viewBox="0 0 420 280"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="A、B 通过光滑定滑轮相连，A 下降、B 上升的机械能守恒演示"
      >
        <line
          x1="70"
          y1="26"
          x2="350"
          y2="26"
          stroke="var(--c-neutral-300)"
          stroke-width="3"
          stroke-linecap="round"
        />
        <SurfaceHatch
          :from="{ x: 70, y: 26 }"
          :to="{ x: 350, y: 26 }"
          side="above"
          :thickness="12"
          :gap="22"
          :line-width="1.8"
        />
        <line x1="210" y1="26" x2="210" y2="70" stroke="var(--c-neutral-300)" stroke-width="3" />
        <circle
          cx="210"
          cy="70"
          r="42"
          fill="var(--c-neutral-900)"
          stroke="var(--c-neutral-200)"
          stroke-width="4"
        />
        <circle cx="210" cy="70" r="4.5" fill="var(--c-neutral-200)" />
        <path
          :d="`M 168 ${aTop} L 168 70 A 42 42 0 0 1 252 70 L 252 ${bTop}`"
          fill="none"
          stroke="var(--c-accent)"
          stroke-width="3.2"
          stroke-linecap="round"
        />
        <rect
          x="139"
          :y="aTop"
          width="58"
          height="46"
          rx="8"
          fill="var(--c-accent)"
          fill-opacity="0.2"
          stroke="var(--c-accent)"
          stroke-width="3"
        />
        <rect
          x="223"
          :y="bTop"
          width="58"
          height="46"
          rx="8"
          fill="var(--c-accent-2)"
          fill-opacity="0.18"
          stroke="var(--c-accent-2)"
          stroke-width="3"
        />
        <text
          x="168"
          :y="aTop + 31"
          text-anchor="middle"
          font-size="23"
          font-family="KaTeX_Main"
          fill="var(--c-accent)"
        >
          A
        </text>
        <text
          x="252"
          :y="bTop + 31"
          text-anchor="middle"
          font-size="23"
          font-family="KaTeX_Main"
          fill="var(--c-accent-2)"
        >
          B
        </text>
      </svg>
    </div>
    <div class="ce-readout" :class="{ 'ce-readout--hidden': !reveal }" :aria-hidden="!reveal">
      <div class="ce-stat ce-a"><Latex :tex="hTex" /></div>
      <div class="ce-stat ce-b"><Latex :tex="vTex" /></div>
      <div class="ce-stat ce-a"><Latex :tex="eaTex" /></div>
      <div class="ce-stat ce-b"><Latex :tex="ebTex" /></div>
      <div class="ce-stat ce-total"><Latex :tex="esysTex" /></div>
      <button type="button" class="ce-replay" @click.stop="restart">重播</button>
    </div>
  </div>
</template>

<style scoped>
.ce-lab {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  align-items: center;

  width: 100%;
  min-width: 0;
}

.ce-stage {
  width: 100%;
  max-width: 300px;
}

.ce-stage svg {
  display: block;
  width: 100%;
  height: auto;
}

.ce-readout {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.12rem 0.7rem;
  align-items: center;

  width: 100%;
  max-width: 300px;
}

.ce-readout--hidden {
  visibility: hidden;
}

.ce-stat {
  min-width: 0;
  font-size: 0.86rem;
  line-height: 1.5;
}

.ce-stat .katex {
  font-size: 1em;
}

.ce-a {
  color: var(--c-accent);
}

.ce-b {
  color: var(--c-accent-2);
}

.ce-total {
  grid-column: 1 / -1;
  color: var(--c-ok);
  text-align: center;
}

.ce-replay {
  grid-column: 1 / -1;
  justify-self: center;

  padding: 0.1rem 0.6rem;
  border: 1px solid var(--c-border);
  border-radius: 999px;

  background: transparent;
  color: var(--c-text-dim);

  font-size: 0.7rem;
  line-height: 1.4;

  cursor: pointer;
}
</style>
