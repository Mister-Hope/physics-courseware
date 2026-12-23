<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 3.2 波的描述 · 第 2 页「给一列波拍张照片」： 未点击时，绳波 y = sin π(x − t) 一直向右传播（λ=2 m，v=1 m/s，T=2 s）；
 * 第一次点击后冻结当前相位，停在“这一时刻”的波形上，正好作为波的图像。
 */
const { step = 0 } = defineProps<{ step?: number }>();

const root = ref<HTMLElement | null>(null);
const t = ref(0);
let raf = 0;
let last = 0;

const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  // Slidev 会把所有页留在 DOM 中：隐藏页只续订 rAF，不更新相位、不重算路径
  if (root.value && root.value.getClientRects().length > 0 && step < 1)
    t.value = (t.value + dt) % 4;
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const waveFormula = (x: number): number => Math.sin(Math.PI * (x - t.value));
const curves = computed(() => [
  { formula: waveFormula, samples: 360, color: "var(--c-accent)", width: 10, opacity: 0.08 },
  { formula: waveFormula, samples: 360, color: "var(--c-accent)", width: 5.5, opacity: 0.14 },
  { formula: waveFormula, samples: 360, color: "url(#w32-snapshot-wave)", width: 3.4 },
]);
</script>

<template>
  <div ref="root" class="w32-snapshot">
    <CoordAxes
      class="wave-figure"
      :x-range="[0, 4.4]"
      :y-range="[-1.35, 1.35]"
      :x-axis="{ quantity: 'x', unit: 'm' }"
      :y-axis="{ quantity: 'y', unit: 'cm' }"
      :curves="curves"
      :ticks="{ x: [1, 2, 3, 4], y: [-1, 1] }"
      :view="{ width: 900, height: 300 }"
      :font-scale="1.1"
    >
      <template #overlay>
        <defs>
          <linearGradient id="w32-snapshot-wave" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffe8a3" />
            <stop offset="0.5" stop-color="#e2a846" />
            <stop offset="1" stop-color="#b07a1e" />
          </linearGradient>
        </defs>
      </template>
    </CoordAxes>
  </div>
</template>
