<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/** 3.3 P7 生活中的衍射：同一尺寸的窗口，声波（λ≈36 示意）绕到窗后各个方向， 光波（波长悬殊，示意为很密的波前）几乎只沿直线通过窗口。 */
const W = 780;
const H = 324;
const XB = 250;
const ROW1_CY = 81;
const ROW2_CY = 239;
const HALF_GAP = 24;
const SOUND_LAMBDA = 36;
const SOUND_SPEED = 34;
const LIGHT_LAMBDA = 8;
const LIGHT_SPEED = 38;

const root = ref<HTMLElement | null>(null);
const elapsed = ref(0);
let raf = 0;
let last = 0;

const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (root.value && root.value.getClientRects().length > 0) elapsed.value = (elapsed.value + dt) % 1000;
  raf = requestAnimationFrame(tick);
};
onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const soundOffset = computed(() => (elapsed.value * SOUND_SPEED) % SOUND_LAMBDA);
const soundLeftLines = computed(() => {
  const lines: number[] = [];
  for (let k = 0; k < 12; k += 1) {
    const x = XB + soundOffset.value - k * SOUND_LAMBDA;
    if (x >= 36 && x <= XB - 6) lines.push(x);
  }
  return lines;
});
const soundArcs = computed(() => {
  const arcs: { r: number; opacity: number }[] = [];
  for (let k = 0; k < 18; k += 1) {
    const r = soundOffset.value + k * SOUND_LAMBDA;
    if (r > 2 && r < 640) arcs.push({ r, opacity: Math.max(0.18, 0.8 * (1 - r / 700)) });
  }
  return arcs;
});
const lightOffset = computed(() => (elapsed.value * LIGHT_SPEED) % LIGHT_LAMBDA);
const lightLines = computed(() => {
  const lines: number[] = [];
  const start = 38 + lightOffset.value;
  for (let x = start; x <= W - 28; x += LIGHT_LAMBDA) lines.push(x);
  return lines;
});
</script>

<template>
  <div ref="root" class="sl-figure">
    <svg :viewBox="`0 0 ${W} ${H}`" class="sl-svg" role="img" aria-label="声波绕过窗口向各个方向传播、光波沿直线通过窗口的动态对比图">
      <defs>
        <clipPath id="sl-sound-right">
          <rect :x="XB + 5" y="10" :width="W - XB - 26" height="142" />
        </clipPath>
        <clipPath id="sl-sound-left">
          <rect x="34" y="42" :width="XB - 42" height="108" />
        </clipPath>
        <clipPath id="sl-light-band">
          <rect x="34" :y="ROW2_CY - 21" :width="W - 62" height="42" rx="8" />
        </clipPath>
      </defs>

      <!-- 声波 -->
      <rect x="18" y="10" :width="W - 36" height="142" rx="18" fill="rgb(59 130 246 / 8%)" />
      <g clip-path="url(#sl-sound-left)" stroke="#7dd3fc" stroke-width="2.3" opacity="0.55">
        <line v-for="(x, i) in soundLeftLines" :key="`sl-${i}`" :x1="x" y1="42" :x2="x" y2="150" />
      </g>
      <g clip-path="url(#sl-sound-right)">
        <circle
          v-for="arc in soundArcs"
          :key="`sa-${arc.r.toFixed(1)}`"
          :cx="XB"
          :cy="ROW1_CY"
          :r="arc.r"
          fill="none"
          stroke="#7dd3fc"
          stroke-width="2.3"
          :opacity="arc.opacity"
        />
      </g>
      <rect :x="XB - 4" y="16" width="8" :height="ROW1_CY - HALF_GAP - 16" rx="2" fill="#95a9c3" />
      <rect :x="XB - 4" :y="ROW1_CY + HALF_GAP" width="8" :height="152 - (ROW1_CY + HALF_GAP)" rx="2" fill="#95a9c3" />
      <text x="36" y="36" fill="#93c5fd" font-size="19" font-family="system-ui, sans-serif">声波</text>

      <!-- 光波 -->
      <rect x="18" y="168" :width="W - 36" height="142" rx="18" fill="rgb(245 158 11 / 7%)" />
      <rect x="34" :y="ROW2_CY - 22" :width="W - 62" height="44" rx="10" fill="rgb(251 191 36 / 11%)" />
      <g clip-path="url(#sl-light-band)" stroke="#fbbf24" stroke-width="1.5" opacity="0.5">
        <line v-for="(x, i) in lightLines" :key="`ll-${i}`" :x1="x" :y1="ROW2_CY - 21" :x2="x" :y2="ROW2_CY + 21" />
      </g>
      <rect :x="XB - 4" y="174" width="8" :height="ROW2_CY - HALF_GAP - 174" rx="2" fill="#95a9c3" />
      <rect :x="XB - 4" :y="ROW2_CY + HALF_GAP" width="8" :height="310 - (ROW2_CY + HALF_GAP)" rx="2" fill="#95a9c3" />
      <text x="36" y="195" fill="#fbbf24" font-size="19" font-family="system-ui, sans-serif">光波</text>
    </svg>
  </div>
</template>
