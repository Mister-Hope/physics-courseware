<!-- 第 2 页（引入）与第 11 页（回扣）：艺术体操彩带的一个“波浪”瞬间。
     半透明的带面用两条错开的正弦边界围成；蓝点是带上的标记点，step=1 时画出它们只在原处竖直振动的双箭头。
     图不预设结论：波传播方向用上方箭头标出，“点是否向前”由老师提问、学生判断。 -->
<template>
  <svg ref="root" viewBox="0 0 820 250" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="ribbon-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.78" />
        <stop offset="0.55" stop-color="#f2c879" stop-opacity="0.5" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.16" />
      </linearGradient>
    </defs>

    <!-- 一条半透明的带面（上下边界围成的区域） -->
    <path :d="ribbonPath" fill="url(#ribbon-grad)" stroke="none" />
    <path :d="topEdge" fill="none" stroke="var(--c-accent-light)" stroke-width="2.4" stroke-linecap="round" opacity="0.9" />
    <path :d="waveLine" fill="none" stroke="var(--c-accent)" stroke-width="1.6" stroke-dasharray="7 7" opacity="0.65" />

    <!-- 带上的两个标记点：x 永远不变 -->
    <line v-show="step >= 1" :x1="markA.x" y1="52" :x2="markA.x" y2="204" stroke="var(--c-physics)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.5" />
    <line v-show="step >= 1" :x1="markB.x" y1="52" :x2="markB.x" y2="204" stroke="var(--c-physics)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.5" />
    <circle :cx="markA.x" :cy="markA.y" r="8" fill="var(--c-physics)" stroke="#0f1425" stroke-width="2" />
    <circle :cx="markB.x" :cy="markB.y" r="8" fill="var(--c-physics)" stroke="#0f1425" stroke-width="2" />
    <text :x="markA.x" y="228" text-anchor="middle" font-family="Nunito Sans, system-ui, sans-serif" font-size="19" fill="var(--c-physics)" font-weight="600">
      A
    </text>
    <text :x="markB.x" y="228" text-anchor="middle" font-family="Nunito Sans, system-ui, sans-serif" font-size="19" fill="var(--c-physics)" font-weight="600">
      B
    </text>

    <!-- step=1：只在原处竖直振动 -->
    <g v-show="step >= 1">
      <CourseArrow
        :from="{ x: markA.x + 26, y: markA.y }"
        :to="{ x: markA.x + 26, y: markA.y - 46 }"
        stroke="var(--c-physics)"
        :stroke-width="2.4"
        :head-size="10"
      />
      <CourseArrow
        :from="{ x: markA.x + 26, y: markA.y }"
        :to="{ x: markA.x + 26, y: markA.y + 46 }"
        stroke="var(--c-physics)"
        :stroke-width="2.4"
        :head-size="10"
      />
    </g>

    <!-- 波传播方向 -->
    <CourseArrow :from="{ x: 600, y: 38 }" :to="{ x: 782, y: 38 }" stroke="var(--c-velocity)" :stroke-width="2.6" :dasharray="'9 6'" :head-size="12" />
    <text x="600" y="26" font-family="Nunito Sans, system-ui, sans-serif" font-size="20" fill="var(--c-velocity)" font-weight="600">波浪传播方向</text>
  </svg>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";

const { step = 0, animated = false } = defineProps<{ step?: number; animated?: boolean }>();

const xA = 60;
const xB = 770;
const axisY = 128;
const amp = 44;
const lambda = 236;
/** 一个周期约 3.2 s，足够慢，学生能盯住带上的点看清“只上下、不前进” */
const periodSec = 3.2;

/** 归一化时间（0..1 循环）；一个周期后波形回到原位，动画无缝 */
const clock = ref(0);
const root = ref<SVGSVGElement | null>(null);
let raf = 0;
let startAt = 0;
let mounted = false;

const tick = (now: number): void => {
  if (!startAt) startAt = now;
  if (root.value && root.value.getClientRects().length > 0 && !document.hidden) clock.value = ((now - startAt) / 1000 / periodSec) % 1;
  raf = requestAnimationFrame(tick);
};

const start = (): void => {
  if (raf) return;
  startAt = 0;
  raf = requestAnimationFrame(tick);
};

const stop = (): void => {
  cancelAnimationFrame(raf);
  raf = 0;
  startAt = 0;
};

onMounted(() => {
  mounted = true;
  if (animated) start();
});
watch(
  () => animated,
  (on) => {
    if (!mounted) return;
    if (on) {
      start();
      return;
    }
    stop();
    clock.value = 0;
  },
);
onBeforeUnmount(stop);

/** 波向右传播：相位取 x - v t（用归一化时间表示，v = λ/T） */
const waveY = (x: number): number => axisY - amp * Math.sin((2 * Math.PI * (x - 40)) / lambda - 2 * Math.PI * clock.value);

/** 带面宽度随位置变化，像一条翻卷的彩带 */
const halfWidth = (x: number): number => 15 + 4 * Math.sin((2 * Math.PI * x) / (lambda / 2));

const samples = 240;

const waveLine = computed(() =>
  Array.from({ length: samples + 1 }, (_, i) => {
    const x = xA + ((xB - xA) * i) / samples;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${waveY(x).toFixed(2)}`;
  }).join(" "),
);

const topEdge = computed(() =>
  Array.from({ length: samples + 1 }, (_, i) => {
    const x = xA + ((xB - xA) * i) / samples;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${(waveY(x) - halfWidth(x)).toFixed(2)}`;
  }).join(" "),
);

const ribbonPath = computed(() => {
  const top = Array.from({ length: samples + 1 }, (_, i) => {
    const x = xA + ((xB - xA) * i) / samples;
    return { x, y: waveY(x) - halfWidth(x) };
  });
  const bottom = Array.from({ length: samples + 1 }, (_, i) => {
    const x = xB - ((xB - xA) * i) / samples;
    return { x, y: waveY(x) + halfWidth(x) };
  });
  return [
    ...top.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(2)}`),
    ...bottom.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(2)}`),
    "Z",
  ].join(" ");
});

const markA = computed(() => ({ x: 300, y: waveY(300) }));
const markB = computed(() => ({ x: 520, y: waveY(520) }));
</script>
