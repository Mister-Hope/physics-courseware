<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const fuelXs: number[] = [200, 242, 284, 326, 368];

const controlXs: number[] = [222, 264, 306, 348];

const reveal = (at: number): { visibility: "visible" | "hidden" } => ({
  visibility: step >= at ? "visible" : "hidden",
});
</script>

<template>
  <!-- 第 8 页：核反应堆结构示意。燃料棒、慢化剂、控制棒、冷却剂与热交换器、防护层按点击分步标注 -->
  <svg viewBox="0 0 820 380" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核反应堆结构示意图">
    <defs>
      <linearGradient :id="`${uid}-concrete`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#334155" />
        <stop offset="1" stop-color="#0f172a" />
      </linearGradient>
      <pattern :id="`${uid}-hatch`" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="9" stroke="#94a3b8" stroke-width="0.9" opacity="0.2" />
      </pattern>
      <linearGradient :id="`${uid}-pool`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#12354e" />
        <stop offset="0.5" stop-color="#0e2740" />
        <stop offset="1" stop-color="#0b1729" />
      </linearGradient>
      <linearGradient :id="`${uid}-fuel`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.3" stop-color="#e2a846" />
        <stop offset="1" stop-color="#a16207" />
      </linearGradient>
      <linearGradient :id="`${uid}-control`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#93c5fd" />
        <stop offset="0.5" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1e3a8a" />
      </linearGradient>
      <linearGradient :id="`${uid}-exchanger`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#243246" />
        <stop offset="0.55" stop-color="#131e30" />
        <stop offset="1" stop-color="#0a111d" />
      </linearGradient>
      <radialGradient :id="`${uid}-coreglow`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.28" />
        <stop offset="0.55" stop-color="#e2a846" stop-opacity="0.08" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="820" height="380">
        <feGaussianBlur stdDeviation="1.8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <rect x="120" y="20" width="340" height="340" rx="14" :fill="paint('concrete')" />
    <rect x="120" y="20" width="340" height="340" rx="14" :fill="paint('hatch')" />
    <rect x="120" y="20" width="340" height="340" rx="14" fill="none" stroke="var(--c-text-dim)" stroke-width="8" opacity="0.5" />
    <rect x="145" y="45" width="290" height="290" rx="10" :fill="paint('pool')" stroke="var(--c-accent-2)" stroke-width="2" />
    <ellipse cx="290" cy="235" rx="142" ry="122" :fill="paint('coreglow')" />
    <rect x="215" y="46" width="150" height="5" rx="2" fill="var(--c-text-dim)" opacity="0.6" />
    <path
      d="M 145 149 Q 160 143 175 149 T 205 149 T 235 149 T 265 149 T 295 149 T 325 149 T 355 149 T 385 149 T 415 149 T 435 149"
      fill="none"
      stroke="#60a5fa"
      stroke-width="1.2"
      opacity="0.35"
    />
    <g :filter="paint('glow')">
      <rect v-for="x in fuelXs" :key="`fuel-${x}`" :x="x" y="150" width="12" height="170" rx="4" :fill="paint('fuel')" />
      <rect v-for="x in fuelXs" :key="`fuel-hl-${x}`" :x="x + 3" y="154" width="3" height="162" rx="1.5" fill="#fff7d6" opacity="0.3" />
    </g>
    <g>
      <rect v-for="x in controlXs" :key="`control-${x}`" :x="x" y="55" width="10" height="140" rx="3" :fill="paint('control')" />
      <rect v-for="x in controlXs" :key="`control-hl-${x}`" :x="x + 3" y="58" width="3" height="134" rx="1.5" fill="#dbeafe" opacity="0.32" />
    </g>
    <rect x="620" y="110" width="140" height="160" rx="10" :fill="paint('exchanger')" stroke="var(--c-border)" stroke-width="2" />
    <rect x="628" y="118" width="124" height="144" rx="6" fill="none" stroke="#60a5fa" stroke-opacity="0.14" stroke-width="1" />
    <g :filter="paint('glow')">
      <path
        d="M 640 145 H 740 V 170 H 640 V 195 H 740 V 220 H 640"
        fill="none"
        stroke="var(--c-accent-2)"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <text x="690" y="98" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">热交换器</text>
    <g :style="reveal(1)">
      <line x1="380" y1="210" x2="468" y2="210" stroke="var(--c-text-dim)" stroke-width="1" opacity="0.55" />
      <text x="474" y="214" font-size="13" fill="var(--c-accent)">燃料棒（铀棒）· 裂变</text>
    </g>
    <g :style="reveal(2)">
      <line x1="435" y1="300" x2="468" y2="300" stroke="var(--c-text-dim)" stroke-width="1" opacity="0.55" />
      <text x="474" y="304" font-size="13" fill="var(--c-accent-2)">慢化剂（水）· 使快中子减速</text>
    </g>
    <g :style="reveal(3)">
      <line x1="358" y1="80" x2="468" y2="80" stroke="var(--c-text-dim)" stroke-width="1" opacity="0.55" />
      <text x="474" y="84" font-size="13" fill="var(--c-physics)">控制棒（镉）· 吸收中子</text>
    </g>
    <g :style="reveal(4)" :filter="paint('glow')">
      <CourseArrow :from="{ x: 435, y: 130 }" :to="{ x: 612, y: 150 }" stroke="var(--c-danger)" stroke-width="3" />
      <CourseArrow :from="{ x: 612, y: 250 }" :to="{ x: 435, y: 270 }" stroke="var(--c-accent-2)" stroke-width="3" />
      <text x="523" y="112" text-anchor="middle" font-size="13" fill="var(--c-danger)">冷却剂（水）· 带走热量</text>
      <text x="290" y="376" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">防护层（厚水泥）· 屏蔽射线</text>
    </g>
  </svg>
</template>
