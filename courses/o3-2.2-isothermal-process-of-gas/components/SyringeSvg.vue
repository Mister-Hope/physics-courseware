<!-- 注射器实验装置：封闭空气柱、柱塞、压力表、橡胶套；volume 0~1 控制活塞位置 -->
<script setup lang="ts">
import { computed } from "vue";

const {
  volume = 0.62,
  showLabels = false,
  showLength = false,
} = defineProps<{
  /** 活塞位置 0（压到底）~1（拉到最外） */
  volume?: number;
  /** 显示标注（研究对象、柱塞、压力表、橡胶套） */
  showLabels?: boolean;
  /** 显示长度 l 的测量线 */
  showLength?: boolean;
}>();

const pistonY = computed(() => 168 - volume * 96);
const airTop = computed(() => pistonY.value + 9);

const gaugeTicks = Array.from({ length: 11 }, (_, i) => {
  const rad = ((140 + i * 26) * Math.PI) / 180;
  return {
    x1: 330 + 23 * Math.cos(rad),
    y1: 132 + 23 * Math.sin(rad),
    x2: 330 + 29 * Math.cos(rad),
    y2: 132 + 29 * Math.sin(rad),
  };
});
const barrelTicks = Array.from({ length: 11 }, (_, i) => 70 + i * 12);
const gasMoles = [
  { x: 160, y: 144, r: 2.8 },
  { x: 186, y: 152, r: 2.4 },
  { x: 212, y: 140, r: 2.7 },
  { x: 228, y: 164, r: 2.2 },
  { x: 170, y: 180, r: 2.6 },
  { x: 200, y: 174, r: 2.3 },
  { x: 222, y: 186, r: 2.7 },
  { x: 154, y: 163, r: 2.2 },
];
</script>

<template>
  <svg viewBox="0 0 420 250" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sy-metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="42%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-600)" />
      </linearGradient>
      <linearGradient id="sy-barrel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgb(148 163 184 / 20%)" />
        <stop offset="35%" stop-color="rgb(148 163 184 / 6%)" />
        <stop offset="80%" stop-color="rgb(148 163 184 / 4%)" />
        <stop offset="100%" stop-color="rgb(148 163 184 / 17%)" />
      </linearGradient>
      <linearGradient id="sy-air" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.34" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.12" />
      </linearGradient>
      <radialGradient id="sy-gauge" cx="36%" cy="30%" r="77%">
        <stop offset="0%" stop-color="rgb(148 163 184 / 26%)" />
        <stop offset="100%" stop-color="rgb(148 163 184 / 6%)" />
      </radialGradient>
      <radialGradient id="sy-mol" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="rgb(255 255 255 / 70%)" />
        <stop offset="100%" stop-color="var(--c-velocity)" />
      </radialGradient>
      <clipPath id="sy-airclip">
        <rect x="143" :y="airTop" width="94" :height="Math.max(0, 190 - airTop)" rx="4" />
      </clipPath>
      <clipPath id="sy-gaugeclip">
        <circle cx="330" cy="132" r="31" />
      </clipPath>
    </defs>

    <!-- 压力表 -->
    <circle cx="330" cy="132" r="31" fill="url(#sy-gauge)" stroke="var(--c-text-dim)" stroke-width="2" />
    <g clip-path="url(#sy-gaugeclip)">
      <line
        v-for="(tick, i) in gaugeTicks"
        :key="i"
        :x1="tick.x1"
        :y1="tick.y1"
        :x2="tick.x2"
        :y2="tick.y2"
        stroke="var(--c-text-dim)"
        stroke-width="1.3"
        opacity="0.65"
      />
      <path d="M 330 132 L 346 112" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="330" cy="132" r="3.4" fill="var(--c-text-dim)" />
    </g>
    <text x="330" y="182" text-anchor="middle" font-family="KaTeX_Main" font-size="16" fill="var(--c-text-dim)">压力表</text>
    <path d="M 204 208 C 250 208 288 178 300 146" fill="none" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" />
    <path d="M 204 208 C 250 208 288 178 300 146" fill="none" stroke="rgb(255 255 255 / 18%)" stroke-width="1.2" stroke-linecap="round" />

    <!-- 注射器筒身 -->
    <rect x="140" y="46" width="100" height="150" rx="7" fill="url(#sy-barrel)" stroke="var(--c-text-dim)" stroke-width="2" />
    <rect x="143" :y="airTop" width="94" :height="190 - airTop" rx="4" fill="url(#sy-air)" />
    <g clip-path="url(#sy-airclip)">
      <circle v-for="(m, i) in gasMoles" :key="i" :cx="m.x" :cy="m.y" :r="m.r" fill="url(#sy-mol)" opacity="0.9" />
    </g>
    <rect x="146" y="52" width="4" height="126" rx="2" fill="rgb(255 255 255 / 16%)" />

    <!-- 柱塞 + 拉杆 -->
    <rect x="143" :y="pistonY" width="94" height="10" rx="3" fill="url(#sy-metal)" />
    <line x1="190" :y1="pistonY" x2="190" y2="24" stroke="var(--c-text-dim)" stroke-width="2.6" />
    <line x1="158" y1="24" x2="222" y2="24" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" />

    <!-- 下端橡胶套 -->
    <rect x="166" y="196" width="48" height="18" rx="4" fill="var(--c-text-dim)" opacity="0.65" />
    <rect x="169" y="198" width="42" height="4" rx="2" fill="rgb(255 255 255 / 16%)" />

    <!-- 筒身刻度 -->
    <g stroke="var(--c-text-dim)" opacity="0.7">
      <line v-for="(y, i) in barrelTicks" :key="i" x1="240" :y1="y" :x2="i % 2 === 0 ? 250 : 246" :y2="y" :stroke-width="i % 2 === 0 ? 1.2 : 0.8" />
    </g>

    <!-- 长度 l 的测量 -->
    <g v-if="showLength" stroke="var(--c-velocity)" stroke-width="1.6" stroke-dasharray="5 4">
      <line x1="112" :y1="airTop" x2="140" :y2="airTop" />
      <line x1="112" y1="190" x2="140" y2="190" />
      <line x1="112" :y1="airTop" x2="112" y2="190" />
    </g>
    <text
      v-if="showLength"
      x="98"
      :y="(airTop + 190) / 2 + 6"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="19"
      fill="var(--c-velocity)"
    >
      l
    </text>

    <!-- 标注 -->
    <g v-if="showLabels" font-family="KaTeX_Main" font-size="16" fill="var(--c-text-dim)">
      <line x1="86" y1="150" x2="138" y2="150" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <text x="82" y="155" text-anchor="end">研究对象</text>
      <line x1="240" y1="24" x2="278" y2="24" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <text x="282" y="29">柱塞</text>
      <line x1="216" y1="216" x2="258" y2="228" stroke="var(--c-text-dim)" stroke-width="1.2" />
      <text x="262" y="233">橡胶套</text>
    </g>
  </svg>
</template>
