<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId } from "vue";

const uid = useId();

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
    <defs>
      <radialGradient :id="`ps24-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`ps24-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.3" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <path
      d="M60 30 H300 M68 30 L60 22 M88 30 L80 22 M108 30 L100 22 M128 30 L120 22 M148 30 L140 22 M168 30 L160 22 M188 30 L180 22 M208 30 L200 22 M228 30 L220 22 M248 30 L240 22 M268 30 L260 22 M288 30 L280 22"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-opacity=".4"
    />
    <line x1="60" y1="30" x2="300" y2="30" stroke="#94a3b8" stroke-width="4.2" stroke-linecap="round" />
    <line x1="70" y1="28" x2="290" y2="28" stroke="#e2e8f0" stroke-width="1" stroke-linecap="round" opacity="0.55" />
    <path d="M112.5 265.5 A245 245 0 0 0 247.5 265.5" fill="none" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="6 7" stroke-opacity=".45" />
    <line x1="180" y1="30" x2="180" y2="275" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 7" stroke-opacity=".45" />
    <circle :cx="bob.x" :cy="bob.y" r="48" :fill="`url(#ps24-${uid}-glow)`" />
    <line :x1="PIVOT_X" :y1="PIVOT_Y" :x2="bob.x" :y2="bob.y" stroke="#b97b26" stroke-width="3.6" stroke-linecap="round" />
    <line :x1="PIVOT_X" :y1="PIVOT_Y" :x2="bob.x" :y2="bob.y" stroke="#fde68a" stroke-width="1.2" stroke-linecap="round" opacity="0.75" />
    <ellipse :cx="bob.x" :cy="bob.y + 22" rx="14" ry="4" fill="#000" opacity="0.38" />
    <circle :cx="bob.x" :cy="bob.y" r="18" :fill="`url(#ps24-${uid}-ball)`" stroke="#fde68a" stroke-width="2" />
    <ellipse :cx="bob.x - 6" :cy="bob.y - 7" rx="5.2" ry="3" :transform="`rotate(-24 ${bob.x} ${bob.y})`" fill="#fff" opacity="0.5" />
    <circle cx="180" cy="30" r="7" fill="#475569" stroke="#cbd5e1" stroke-width="2" />
    <circle cx="178.5" cy="28.5" r="2" fill="#fff" opacity="0.65" />
    <text x="192" y="296" font-size="20" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic">O</text>
  </svg>
</template>
