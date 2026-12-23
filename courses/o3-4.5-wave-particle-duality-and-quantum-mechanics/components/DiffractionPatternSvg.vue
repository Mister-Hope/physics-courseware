<!-- 4.5 P7：电子束穿过晶体薄膜，荧光屏上才逐步显现同心圆环（由 step 控制显隐；初态屏幕为空，不提前泄露结果） -->
<script setup lang="ts">
import { computed, useId } from "vue";

/** Step = 当前页已点击数；≥1 时显示衍射图样 */
const { step = 0 } = defineProps<{ step?: number }>();

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
const revealed = computed(() => step >= 1);
</script>

<template>
  <svg viewBox="0 0 520 300" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker :id="`${uid}-beam-head`" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-velocity)" />
      </marker>
      <linearGradient :id="`${uid}-gun`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#cbd5e1" stop-opacity="0.3" />
        <stop offset="0.5" stop-color="#64748b" stop-opacity="0.18" />
        <stop offset="1" stop-color="#1e293b" stop-opacity="0.3" />
      </linearGradient>
      <linearGradient :id="`${uid}-film`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.9" />
        <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.72" />
        <stop offset="1" stop-color="#2563eb" stop-opacity="0.84" />
      </linearGradient>
      <radialGradient :id="`${uid}-source`" cx="0.36" cy="0.3" r="0.78">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.55" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient :id="`${uid}-source-halo`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.36" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-screen`" cx="0.5" cy="0.5" r="0.62">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.18" />
        <stop offset="0.7" stop-color="#3b82f6" stop-opacity="0.07" />
        <stop offset="1" stop-color="#0b1220" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-beam-glow`" x="-30%" y="-120%" width="160%" height="340%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="`${uid}-ring-glow`" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="1.7" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <rect x="14" y="124" width="72" height="52" rx="11" :fill="paint('gun')" stroke="var(--c-border)" stroke-width="2" />
    <circle cx="34" cy="150" r="15" :fill="paint('source-halo')" />
    <circle cx="34" cy="150" r="6" :fill="paint('source')" />
    <text x="50" y="108" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">电子枪</text>
    <g :filter="paint('beam-glow')">
      <line x1="86" y1="150" x2="204" y2="150" stroke="var(--c-velocity)" stroke-width="3" stroke-linecap="round" :marker-end="paint('beam-head')" />
    </g>
    <text x="140" y="134" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">电子束</text>
    <rect x="206" y="76" width="12" height="148" rx="5" :fill="paint('film')" />
    <text x="212" y="256" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">晶体薄膜</text>
    <g stroke="var(--c-accent)" stroke-width="1.8" opacity="0.42" fill="none">
      <line x1="220" y1="150" x2="384" y2="100" />
      <line x1="220" y1="150" x2="384" y2="150" />
      <line x1="220" y1="150" x2="384" y2="200" />
    </g>
    <rect x="378" y="34" width="128" height="232" rx="16" fill="var(--c-surface)" fill-opacity="0.55" stroke="var(--c-border)" stroke-width="2" />
    <rect x="380" y="36" width="124" height="228" rx="15" :fill="paint('screen')" />
    <g v-if="revealed" fill="none" stroke="var(--c-physics)" stroke-linecap="round" :filter="paint('ring-glow')">
      <circle cx="442" cy="150" r="20" stroke-width="2.2" opacity="0.95">
        <animate attributeName="r" from="0" to="20" dur="0.55s" begin="0s" fill="freeze" />
      </circle>
      <circle cx="442" cy="150" r="34" stroke-width="2.2" opacity="0.92">
        <animate attributeName="r" from="0" to="34" dur="0.6s" begin="0.05s" fill="freeze" />
      </circle>
      <circle cx="442" cy="150" r="48" stroke-width="2.4" opacity="0.88">
        <animate attributeName="r" from="0" to="48" dur="0.65s" begin="0.1s" fill="freeze" />
      </circle>
      <circle cx="442" cy="150" r="60" stroke-width="2.4" opacity="0.8">
        <animate attributeName="r" from="0" to="60" dur="0.7s" begin="0.15s" fill="freeze" />
      </circle>
      <circle cx="442" cy="150" r="5" fill="var(--c-accent)" stroke="none">
        <animate attributeName="r" from="0" to="5" dur="0.5s" begin="0.05s" fill="freeze" />
      </circle>
    </g>
    <text x="442" y="290" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">荧光屏</text>
  </svg>
</template>
