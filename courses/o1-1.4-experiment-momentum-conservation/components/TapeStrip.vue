<script setup lang="ts">
// 第 11 页：教材图 1.4-6 的纸带数据；step 1 = 选 BC，2 = CD 碰撞段，3 = 选 DE
const { step = 0 } = defineProps<{ step?: number }>();
const pxPerCm = 13;
const x = [
  60,
  60 + 11 * pxPerCm,
  60 + (11 + 17.12) * pxPerCm,
  60 + (11 + 17.12 + 13.75) * pxPerCm,
  60 + (11 + 17.12 + 13.75 + 11.4) * pxPerCm,
];
const d = ["11.00 cm", "17.12 cm", "13.75 cm", "11.40 cm"];
const centers = x.slice(0, 4).map((v, i) => (v + x[i + 1]) / 2);
</script>

<template>
  <svg viewBox="0 0 900 218" role="img" aria-label="打点计时器纸带及各计数点之间的距离">
    <defs>
      <linearGradient id="ts-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3b4a5e" />
        <stop offset="0.5" stop-color="#26323f" />
        <stop offset="1" stop-color="#121b27" />
      </linearGradient>
      <linearGradient id="ts-ink" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
    </defs>
    <rect x="44" y="113" width="814" height="6" rx="3" fill="#000" opacity="0.28" />
    <rect
      x="36"
      y="66"
      width="830"
      height="50"
      rx="7"
      fill="url(#ts-paper)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect x="42" y="68" width="818" height="1.5" fill="#fff" opacity="0.16" />
    <g v-for="(v, i) in x" :key="i">
      <circle :cx="v" cy="91" r="8.5" fill="#fff" opacity="0.08" />
      <circle :cx="v" cy="91" r="5" fill="url(#ts-ink)" />
      <circle :cx="v - 1.5" cy="89.4" r="1.5" fill="#fff" opacity="0.5" />
    </g>
    <g
      font-size="25"
      font-family="KaTeX_Math"
      font-style="italic"
      fill="var(--c-text-dim)"
      text-anchor="middle"
    >
      <text v-for="(l, i) in ['A', 'B', 'C', 'D', 'E']" :key="i" :x="x[i]" y="52">{{ l }}</text>
    </g>
    <g stroke="var(--c-text-mute)" stroke-width="1.2">
      <path v-for="(v, i) in x" :key="i" :d="`M ${v} 119 V 134`" />
      <line v-for="(v, i) in x.slice(0, 4)" :key="i" :x1="v" y1="131" :x2="x[i + 1]" y2="131" />
    </g>
    <g font-size="25" font-family="KaTeX_Main" fill="var(--c-text-dim)" text-anchor="middle">
      <text v-for="(l, i) in d" :key="i" :x="centers[i]" y="164">{{ l }}</text>
    </g>
    <g v-if="step >= 1" class="ts-appear">
      <rect
        :x="x[1] - 2"
        y="115"
        :width="x[2] - x[1] + 4"
        height="64"
        rx="8"
        fill="var(--c-accent-2)"
        opacity="0.08"
      />
      <rect
        :x="x[1] - 2"
        y="115"
        :width="x[2] - x[1] + 4"
        height="64"
        rx="8"
        fill="none"
        stroke="var(--c-accent-2)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <text :x="centers[1]" y="204" text-anchor="middle" font-size="21" fill="var(--c-accent-2)">
        碰前：BC
      </text>
    </g>
    <g v-if="step >= 2" class="ts-appear">
      <rect
        :x="x[2] - 2"
        y="115"
        :width="x[3] - x[2] + 4"
        height="64"
        rx="8"
        fill="none"
        stroke="var(--c-danger)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <text :x="centers[2]" y="204" text-anchor="middle" font-size="21" fill="var(--c-danger)">
        碰撞中，不能选
      </text>
    </g>
    <g v-if="step >= 3" class="ts-appear">
      <rect
        :x="x[3] - 2"
        y="115"
        :width="x[4] - x[3] + 4"
        height="64"
        rx="8"
        fill="var(--c-accent)"
        opacity="0.08"
      />
      <rect
        :x="x[3] - 2"
        y="115"
        :width="x[4] - x[3] + 4"
        height="64"
        rx="8"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <text :x="centers[3]" y="204" text-anchor="middle" font-size="21" fill="var(--c-accent)">
        碰后：DE
      </text>
    </g>
  </svg>
</template>

<style scoped>
.ts-appear {
  animation: ts-rise 0.3s ease-out both;
}

@keyframes ts-rise {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
