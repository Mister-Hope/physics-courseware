<!-- 第 7 页：新核从高能级跃迁到低能级，放出 γ 光子 -->
<script setup lang="ts">
import { useId } from "vue";

interface Props {
  showTransition?: boolean;
}

const { showTransition = false } = defineProps<Props>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <div class="gamma-figure">
    <svg viewBox="0 0 420 300" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter :id="`${uid}-level-glow`" x="-5%" y="-300%" width="110%" height="700%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter :id="`${uid}-photon-glow`" x="-10%" y="-100%" width="120%" height="300%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient :id="`${uid}-level-dot`" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stop-color="#fff7d6" />
          <stop offset="0.55" stop-color="#e2a846" />
          <stop offset="1" stop-color="#92400e" />
        </radialGradient>
        <radialGradient :id="`${uid}-level-halo`">
          <stop offset="0" stop-color="#e2a846" stop-opacity="0.3" />
          <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
        </radialGradient>
      </defs>
      <g :filter="paint('level-glow')">
        <line x1="108" y1="86" x2="356" y2="86" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
        <line x1="108" y1="226" x2="356" y2="226" stroke="var(--c-accent-2)" stroke-width="2.6" stroke-linecap="round" />
      </g>
      <text x="96" y="91" text-anchor="end" font-size="15" fill="var(--c-text-dim)">高能级</text>
      <text x="96" y="231" text-anchor="end" font-size="15" fill="var(--c-text-dim)">低能级</text>
      <g :class="{ 'vp-hidden': !showTransition }">
        <circle cx="232" cy="86" r="17" :fill="paint('level-halo')" />
        <circle cx="232" cy="86" r="4.5" :fill="paint('level-dot')" />
        <circle cx="232" cy="226" r="17" :fill="paint('level-halo')" />
        <circle cx="232" cy="226" r="4.5" :fill="paint('level-dot')" />
        <CourseArrow :from="{ x: 232, y: 98 }" :to="{ x: 232, y: 212 }" stroke="var(--c-accent)" :stroke-width="2.2" :head-size="10" />
        <g :filter="paint('photon-glow')">
          <path
            d="M 248 150 q 10 -13 20 0 t 20 0 t 20 0 t 20 0"
            fill="none"
            stroke="var(--c-accent)"
            stroke-width="2"
            stroke-linecap="round"
            stroke-dasharray="23 8"
          >
            <animate attributeName="stroke-dashoffset" from="0" to="-62" dur="1.8s" repeatCount="indefinite" />
          </path>
        </g>
      </g>
    </svg>
    <div class="gamma-label mini-note" :class="{ 'vp-hidden': !showTransition }"><Latex tex="\gamma" /> 光子</div>
  </div>
</template>
