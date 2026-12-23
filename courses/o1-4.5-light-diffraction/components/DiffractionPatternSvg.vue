<!-- 4.5 光的衍射：屏上条纹示意（单缝衍射 / 双缝干涉 / 白光单缝衍射） -->
<template>
  <svg class="dps-svg" viewBox="0 0 840 224" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="屏上条纹示意">
    <defs v-if="mode === 'white'">
      <linearGradient id="df-white-center" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="0.5" stop-color="#ffffff" />
        <stop offset="1" stop-color="#f1f5f9" />
      </linearGradient>
      <linearGradient id="df-spectrum-right" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8b5cf6" />
        <stop offset="0.17" stop-color="#3b82f6" />
        <stop offset="0.33" stop-color="#22d3ee" />
        <stop offset="0.49" stop-color="#4ade80" />
        <stop offset="0.63" stop-color="#fde047" />
        <stop offset="0.79" stop-color="#fb923c" />
        <stop offset="1" stop-color="#ef4444" />
      </linearGradient>
      <linearGradient id="df-spectrum-left" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#8b5cf6" />
        <stop offset="0.17" stop-color="#3b82f6" />
        <stop offset="0.33" stop-color="#22d3ee" />
        <stop offset="0.49" stop-color="#4ade80" />
        <stop offset="0.63" stop-color="#fde047" />
        <stop offset="0.79" stop-color="#fb923c" />
        <stop offset="1" stop-color="#ef4444" />
      </linearGradient>
    </defs>
    <defs>
      <filter id="dps-bloom" x="-15%" y="-18%" width="130%" height="136%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
      <radialGradient id="dps-backdrop" cx="50%" cy="50%" r="58%">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.1" />
        <stop offset="0.6" stop-color="var(--c-accent)" stop-opacity="0.04" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="dps-bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.78" />
        <stop offset="0.24" stop-color="var(--c-accent)" stop-opacity="0.98" />
        <stop offset="0.5" stop-color="var(--c-accent-light)" stop-opacity="1" />
        <stop offset="0.76" stop-color="var(--c-accent)" stop-opacity="0.98" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.78" />
      </linearGradient>
      <linearGradient id="dps-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.07" />
        <stop offset="0.45" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.26" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="838" height="222" rx="12" fill="var(--c-neutral-900)" stroke="var(--c-border)" stroke-width="1.4" />
    <rect x="1" y="1" width="838" height="222" rx="12" fill="url(#dps-backdrop)" pointer-events="none" />
    <g v-if="mode === 'white'">
      <g filter="url(#dps-bloom)" opacity="0.6">
        <rect x="683" y="54" width="108" height="116" rx="4" fill="url(#df-spectrum-right)" opacity="0.55" />
        <rect x="49" y="54" width="108" height="116" rx="4" fill="url(#df-spectrum-left)" opacity="0.55" />
        <rect x="519" y="36" width="154" height="152" rx="4" fill="url(#df-spectrum-right)" opacity="0.9" />
        <rect x="167" y="36" width="154" height="152" rx="4" fill="url(#df-spectrum-left)" opacity="0.9" />
        <rect x="345" y="22" width="150" height="180" rx="4" fill="url(#df-white-center)" opacity="0.98" />
      </g>
      <rect x="683" y="54" width="108" height="116" rx="4" fill="url(#df-spectrum-right)" opacity="0.55" />
      <rect x="49" y="54" width="108" height="116" rx="4" fill="url(#df-spectrum-left)" opacity="0.55" />
      <rect x="519" y="36" width="154" height="152" rx="4" fill="url(#df-spectrum-right)" opacity="0.9" />
      <rect x="167" y="36" width="154" height="152" rx="4" fill="url(#df-spectrum-left)" opacity="0.9" />
      <rect x="345" y="22" width="150" height="180" rx="4" fill="url(#df-white-center)" opacity="0.98" />
    </g>
    <g v-else>
      <g filter="url(#dps-bloom)" opacity="0.38">
        <rect
          v-for="(b, i) in bars"
          :key="`glow-${i}`"
          :x="b.x"
          :y="b.y"
          :width="b.w"
          :height="b.h"
          :rx="b.rx"
          fill="var(--c-accent)"
          :opacity="b.o"
        />
      </g>
      <rect
        v-for="(b, i) in bars"
        :key="i"
        :x="b.x"
        :y="b.y"
        :width="b.w"
        :height="b.h"
        :rx="b.rx"
        fill="url(#dps-bar)"
        :opacity="b.o"
      />
    </g>
    <rect x="1" y="1" width="838" height="222" rx="12" fill="url(#dps-sheen)" pointer-events="none" />
  </svg>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { mode = "single" } = defineProps<{ mode?: "single" | "double" | "white" }>();

interface Bar {
  x: number;
  y: number;
  w: number;
  h: number;
  rx: number;
  o: number;
}

const bars = computed<Bar[]>(() => {
  if (mode === "double") {
    return Array.from({ length: 9 }, (_, i) => {
      const center = 420 + (i - 4) * 72;
      return { x: center - 16, y: 36, w: 32, h: 152, rx: 3, o: 0.94 };
    });
  }
  if (mode === "single") {
    return [
      { x: 342, y: 22, w: 156, h: 180, rx: 4, o: 0.96 },
      { x: 248, y: 38, w: 68, h: 148, rx: 4, o: 0.42 },
      { x: 524, y: 38, w: 68, h: 148, rx: 4, o: 0.42 },
      { x: 170, y: 50, w: 56, h: 124, rx: 4, o: 0.25 },
      { x: 614, y: 50, w: 56, h: 124, rx: 4, o: 0.25 },
      { x: 106, y: 61, w: 46, h: 102, rx: 4, o: 0.16 },
      { x: 688, y: 61, w: 46, h: 102, rx: 4, o: 0.16 },
    ];
  }
  return [];
});
</script>

<style scoped>
.dps-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
