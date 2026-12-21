<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

// 第 2 页：引入页的大摆，按 T = 2π√(l/g) 的真实周期摆动（l = 1 m，g = 9.8 m/s²）
const PIVOT_X = 180;
const PIVOT_Y = 30;
const LENGTH = 245;
const THETA0 = (16 * Math.PI) / 180;
const PERIOD = 2 * Math.PI * Math.sqrt(1 / 9.8);

const angle = ref(THETA0);
const root = ref<SVGSVGElement | null>(null);
let raf = 0;
let start = 0;

const tick = (now: number): void => {
  if (!start) start = now;
  if (root.value && root.value.getClientRects().length > 0 && !document.hidden) angle.value = THETA0 * Math.cos((2 * Math.PI * (now - start)) / 1000 / PERIOD);
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const bob = computed(() => ({
  x: PIVOT_X + LENGTH * Math.sin(angle.value),
  y: PIVOT_Y + LENGTH * Math.cos(angle.value),
}));
</script>

<template>
  <!-- 第 2 页：来回摆动的单摆（rAF 驱动，θ = θ0 cos(2πt/T)） -->
  <svg ref="root" viewBox="0 0 360 330" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="摆动的单摆">
    <path
      d="M60 30 H300 M68 30 L60 22 M88 30 L80 22 M108 30 L100 22 M128 30 L120 22 M148 30 L140 22 M168 30 L160 22 M188 30 L180 22 M208 30 L200 22 M228 30 L220 22 M248 30 L240 22 M268 30 L260 22 M288 30 L280 22"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity=".4"
    />
    <line x1="60" y1="30" x2="300" y2="30" stroke="var(--c-text-dim)" stroke-width="3" stroke-linecap="round" />
    <path d="M112.5 265.5 A245 245 0 0 0 247.5 265.5" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 7" stroke-opacity=".45" />
    <line x1="180" y1="30" x2="180" y2="275" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 7" stroke-opacity=".45" />
    <line :x1="PIVOT_X" :y1="PIVOT_Y" :x2="bob.x" :y2="bob.y" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
    <circle :cx="bob.x" :cy="bob.y" r="18" fill="var(--c-accent)" fill-opacity=".26" stroke="var(--c-accent)" stroke-width="2.4" />
    <circle cx="180" cy="30" r="5" fill="var(--c-text-dim)" />
    <text x="192" y="296" font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">O</text>
  </svg>
</template>
