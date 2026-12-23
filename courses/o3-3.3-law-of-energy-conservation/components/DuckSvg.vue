<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{
  /** 分步：1 标注部件；2 水蒸发吸热；3 乙醚蒸气液化、液柱上升、小鸭倾倒；4 气体相通、乙醚流回 */
  step?: number;
}>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <!-- 饮水小鸭：甲 直立；乙 头颈前倾、尖嘴浸入水中（分步出现，下球内的乙醚留在球底） -->
  <svg viewBox="20 62 330 240" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <clipPath :id="`${uid}-body-a`">
        <circle cx="96" cy="196" r="32" />
      </clipPath>
      <clipPath :id="`${uid}-body-b`">
        <circle cx="200" cy="202" r="32" />
      </clipPath>
      <radialGradient :id="`${uid}-body`" cx="0.35" cy="0.3" r="0.82">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.62" stop-color="#1e293b" />
        <stop offset="1" stop-color="#0d1322" />
      </radialGradient>
      <linearGradient :id="`${uid}-glass`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.32" />
        <stop offset="0.45" stop-color="#e0f2fe" stop-opacity="0.22" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient :id="`${uid}-water`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.46" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.24" />
      </linearGradient>
      <linearGradient :id="`${uid}-ether`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.62" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.34" />
      </linearGradient>
    </defs>
    <line x1="28" y1="240" x2="336" y2="240" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.45" />

    <!-- 甲：直立 -->
    <g>
      <rect x="92" y="130" width="8" height="70" :fill="paint('glass')" stroke="var(--c-velocity)" stroke-width="1.2" />
      <rect v-if="step >= 3" x="93.6" y="152" width="4.8" height="44" rx="2" fill="var(--c-accent)" opacity="0.9" />
      <circle cx="96" cy="196" r="32" :fill="paint('body')" stroke="var(--c-velocity)" stroke-width="1.6" />
      <rect x="64" y="204" width="64" height="28" :fill="paint('ether')" :clip-path="paint('body-a')" />
      <circle cx="96" cy="124" r="17" :fill="paint('body')" stroke="var(--c-velocity)" stroke-width="1.6" />
      <path d="M 79 124 A 17 17 0 0 1 113 124 Z" fill="rgba(226, 168, 70, 0.3)" stroke="var(--c-accent)" stroke-width="1.4" />
      <path d="M 112 126 L 127 122 L 113 134 Z" fill="var(--c-accent)" />
      <circle cx="102" cy="120" r="1.8" fill="var(--c-text-dim)" />
      <path d="M 82 226 L 82 238 M 110 226 L 110 238" stroke="var(--c-velocity)" stroke-width="2.4" stroke-linecap="round" />
      <text x="96" y="270" font-size="15" fill="var(--c-text-dim)" text-anchor="middle">甲　直立</text>
    </g>

    <!-- 乙：头颈前倾，尖嘴浸入水中（第 3 步出现） -->
    <g v-if="step >= 3">
      <g transform="rotate(80 200 202)">
        <rect x="196" y="136" width="8" height="70" :fill="paint('glass')" stroke="var(--c-velocity)" stroke-width="1.2" />
        <circle cx="200" cy="130" r="17" :fill="paint('body')" stroke="var(--c-velocity)" stroke-width="1.6" />
        <path d="M 183 130 A 17 17 0 0 1 217 130 Z" fill="rgba(226, 168, 70, 0.3)" stroke="var(--c-accent)" stroke-width="1.4" />
        <path d="M 216 132 L 231 128 L 217 140 Z" fill="var(--c-accent)" />
        <circle cx="206" cy="126" r="1.8" fill="var(--c-text-dim)" />
      </g>
      <circle cx="200" cy="202" r="32" :fill="paint('body')" stroke="var(--c-velocity)" stroke-width="1.6" />
      <rect x="168" y="212" width="64" height="26" :fill="paint('ether')" :clip-path="paint('body-b')" />
      <path d="M 248 168 L 304 168 L 300 234 Q 276 240 252 234 Z" :fill="paint('glass')" stroke="var(--c-velocity)" stroke-width="1.6" />
      <path d="M 250 206 L 302 206 L 300 234 Q 276 240 252 234 Z" :fill="paint('water')" />
      <line x1="249" y1="206" x2="303" y2="206" stroke="var(--c-velocity)" stroke-width="1.2" opacity="0.85" />
      <text x="276" y="270" font-size="15" fill="var(--c-text-dim)" text-anchor="middle">乙　倾倒</text>
      <g v-if="step >= 4">
        <text x="214" y="300" font-size="13" fill="var(--c-velocity)" text-anchor="middle">气体相通，乙醚流回，重心下移</text>
        <line x1="250" y1="286" x2="240" y2="236" stroke="var(--c-velocity)" stroke-width="1" stroke-dasharray="3 3" opacity="0.75" />
      </g>
    </g>

    <g v-if="step >= 1">
      <line x1="150" y1="92" x2="116" y2="110" stroke="var(--c-accent)" stroke-width="1" opacity="0.75" />
      <text x="154" y="90" font-size="13" fill="var(--c-accent)">毛毡吸水</text>
      <line x1="146" y1="252" x2="122" y2="216" stroke="var(--c-accent)" stroke-width="1" opacity="0.75" />
      <text x="136" y="260" font-size="13" fill="var(--c-accent)">乙醚</text>
      <text x="312" y="162" font-size="13" fill="var(--c-velocity)">水</text>
    </g>

    <g v-if="step >= 2">
      <text x="146" y="112" font-size="13" fill="var(--c-physics)">水蒸发，从空气吸热</text>
      <line x1="144" y1="116" x2="113" y2="123" stroke="var(--c-physics)" stroke-width="1" stroke-dasharray="3 3" opacity="0.8" />
    </g>

    <g v-if="step >= 3">
      <text x="132" y="152" font-size="13" fill="var(--c-accent)">乙醚蒸气液化，液柱上升</text>
      <line x1="130" y1="148" x2="104" y2="158" stroke="var(--c-accent)" stroke-width="1" stroke-dasharray="3 3" opacity="0.8" />
    </g>
  </svg>
</template>
