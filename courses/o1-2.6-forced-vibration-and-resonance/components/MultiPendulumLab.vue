<script setup lang="ts">
/** 第 7 页：七只摆受 D 摆驱动。摆长按真实比例画出，f0=1/(2π)√(g/L)； 稳态响应振幅 ∝ 1/sqrt((1-r^2)^2+(2ζr)^2)，各摆同频、不同振幅与相位。 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const { started = false, showAnswer = false } = defineProps<{
  started?: boolean;
  showAnswer?: boolean;
}>();

const G = 9.8;
const ZETA = 0.09;
const LENGTHS = [0.4, 0.28, 0.15, 0.4, 0.7, 0.55, 0.4];
const LETTERS = ["A", "B", "C", "D", "E", "F", "G"];
const XS = LETTERS.map((_, i) => 90 + i * 116);
const TOP = 30;
const SCALE = 250;
const DRIVER = 3;

const naturalFreq = LENGTHS.map((l) => Math.sqrt(G / l) / (2 * Math.PI));
const driveFreq = naturalFreq[DRIVER];
const ratios = naturalFreq.map((f) => driveFreq / f);
const responses = ratios.map((r) => 1 / Math.hypot(1 - r * r, 2 * ZETA * r));
const maxResponse = Math.max(...responses);
const relAmp = responses.map((a) => a / maxResponse);
const phases = ratios.map((r) => Math.atan2(2 * ZETA * r, 1 - r * r));
const driverPhase = phases[DRIVER];
const MAX_ANGLE = 13;

const clock = ref(0);
let raf = 0;
let start = 0;
const tick = (now: number): void => {
  if (!start) start = now;
  clock.value = (now - start) / 1000;
  raf = requestAnimationFrame(tick);
};
const stop = (): void => {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
};
const startLoop = (): void => {
  if (raf) return;
  start = 0;
  raf = requestAnimationFrame(tick);
};
onMounted(() => {
  if (started) startLoop();
});
watch(
  () => started,
  (on) => {
    if (on) {
      startLoop();
    } else {
      stop();
      clock.value = 0;
    }
  },
);
onBeforeUnmount(stop);

const angles = computed(() =>
  LETTERS.map((_, i) => {
    if (!started) return 0;
    const omega = 2 * Math.PI * driveFreq;
    const phase = omega * clock.value - phases[i] + driverPhase;
    return MAX_ANGLE * relAmp[i] * Math.cos(phase);
  }),
);
const driverFreqTex = `f_D=${driveFreq.toFixed(2)}\\ \\text{Hz}`;
</script>

<template>
  <div class="o126-pend">
    <div class="o126-pend-head">
      <span>驱动摆 D：</span><Latex :tex="driverFreqTex" /><span class="o126-pend-tip"
        >7 只摆的摆长不同</span
      >
    </div>
    <div class="figure o126-pend-figure">
      <svg viewBox="0 0 860 270" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect
          x="34"
          y="16"
          width="792"
          height="14"
          rx="7"
          fill="var(--c-surface-solid)"
          stroke="var(--c-text-dim)"
          stroke-width="1.8"
          opacity="0.9"
        />
        <line
          x1="42"
          y1="30"
          x2="818"
          y2="30"
          stroke="var(--c-text-dim)"
          stroke-width="2.4"
          opacity="0.45"
        />
        <template v-for="(letter, i) in LETTERS" :key="letter">
          <g :transform="`rotate(${angles[i].toFixed(2)} ${XS[i]} ${TOP})`">
            <line
              :x1="XS[i]"
              :y1="TOP"
              :x2="XS[i]"
              :y2="TOP + LENGTHS[i] * SCALE"
              stroke="var(--c-text-dim)"
              stroke-width="2.4"
              opacity="0.8"
            />
            <circle
              :cx="XS[i]"
              :cy="TOP + LENGTHS[i] * SCALE"
              :r="i === DRIVER ? 18 : 14"
              :fill="
                i === DRIVER
                  ? 'var(--c-accent-2)'
                  : showAnswer && (i === 0 || i === 6)
                    ? 'var(--c-accent)'
                    : 'var(--c-text-dim)'
              "
              :opacity="showAnswer || i === DRIVER ? 1 : 0.72"
            />
            <line
              :x1="XS[i]"
              :y1="TOP + LENGTHS[i] * SCALE"
              :x2="XS[i]"
              :y2="TOP + LENGTHS[i] * SCALE - 15"
              :stroke="i === DRIVER ? '#0c1122' : 'var(--c-text)'"
              :stroke-width="2"
              opacity="0.35"
            />
          </g>
          <text
            :x="XS[i]"
            :y="TOP + LENGTHS[i] * SCALE + 39"
            text-anchor="middle"
            font-size="25"
            :fill="
              i === DRIVER
                ? 'var(--c-accent-2)'
                : showAnswer && (i === 0 || i === 6)
                  ? 'var(--c-accent)'
                  : 'var(--c-text-dim)'
            "
          >
            {{ letter }}
          </text>
        </template>
      </svg>
    </div>
  </div>
</template>
