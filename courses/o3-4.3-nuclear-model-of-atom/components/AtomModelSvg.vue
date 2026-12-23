<!-- 4.3 第 3 页汤姆孙“枣糕模型”（type="thomson"）+ 第 8 页卢瑟福核式结构模型（type="rutherford"） -->
<template>
  <svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-plus`" cx="0.5" cy="0.45" r="0.56">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.17" />
        <stop offset="0.7" stop-color="#e2a846" stop-opacity="0.1" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.02" />
      </radialGradient>
      <radialGradient :id="`${uid}-electron`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient :id="`${uid}-e-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.3" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-orbit`" cx="0.5" cy="0.5" r="0.55">
        <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.025" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.09" />
      </radialGradient>
      <radialGradient :id="`${uid}-core`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fef2f2" />
        <stop offset="0.55" stop-color="#f87171" />
        <stop offset="1" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient :id="`${uid}-core-halo`">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.34" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0" />
      </radialGradient>
    </defs>
    <g v-if="type === 'thomson'">
      <template v-if="step < 1">
        <circle
          cx="210"
          cy="150"
          r="132"
          fill="var(--c-accent)"
          fill-opacity="0.04"
          stroke="var(--c-accent)"
          stroke-width="1.6"
          stroke-dasharray="6 7"
          stroke-opacity="0.45"
        />
        <text x="210" y="166" text-anchor="middle" font-size="52" font-family="system-ui, sans-serif" fill="var(--c-accent)" fill-opacity="0.7">？</text>
        <text x="210" y="268" text-anchor="middle" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-mute)">正电荷与电子怎样分布</text>
      </template>
      <g v-else>
        <circle cx="210" cy="150" r="132" :fill="paint('plus')" stroke="var(--c-accent)" stroke-width="1.8" stroke-opacity="0.55" />
        <text x="210" y="48" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="210" y="266" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="110" y="104" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="310" y="104" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="92" y="174" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="328" y="174" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="140" y="230" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <text x="280" y="230" text-anchor="middle" font-size="24" font-family="KaTeX_Main" fill="var(--c-accent)" fill-opacity="0.55">+</text>
        <circle cx="172" cy="118" r="14" :fill="paint('e-halo')" />
        <circle cx="172" cy="118" r="5.2" :fill="paint('electron')" />
        <circle cx="252" cy="104" r="14" :fill="paint('e-halo')" />
        <circle cx="252" cy="104" r="5.2" :fill="paint('electron')" />
        <circle cx="236" cy="182" r="14" :fill="paint('e-halo')" />
        <circle cx="236" cy="182" r="5.2" :fill="paint('electron')" />
        <circle cx="166" cy="176" r="14" :fill="paint('e-halo')" />
        <circle cx="166" cy="176" r="5.2" :fill="paint('electron')" />
        <circle cx="262" cy="158" r="14" :fill="paint('e-halo')" />
        <circle cx="262" cy="158" r="5.2" :fill="paint('electron')" />
      </g>
    </g>
    <g v-if="type === 'rutherford'">
      <circle
        cx="210"
        cy="150"
        r="132"
        :fill="paint('orbit')"
        stroke="var(--c-accent-2)"
        stroke-width="1.2"
        stroke-dasharray="5 7"
        stroke-opacity="0.45"
      />
      <g transform="rotate(-18 210 150)">
        <ellipse cx="210" cy="150" rx="118" ry="62" fill="none" stroke="var(--c-line)" stroke-width="1.2" stroke-dasharray="4 6" />
        <circle cx="328" cy="150" r="6" :fill="paint('electron')" />
        <circle cx="92" cy="150" r="6" :fill="paint('electron')" />
        <circle cx="210" cy="212" r="6" :fill="paint('electron')" />
      </g>
      <g transform="rotate(62 210 150)">
        <ellipse cx="210" cy="150" rx="100" ry="54" fill="none" stroke="var(--c-line)" stroke-width="1.2" stroke-dasharray="4 6" />
        <circle cx="310" cy="150" r="6" :fill="paint('electron')" />
        <circle cx="110" cy="150" r="6" :fill="paint('electron')" />
      </g>
      <circle cx="210" cy="150" r="34" :fill="paint('core-halo')" />
      <circle cx="210" cy="150" r="9" :fill="paint('core')" />
      <line x1="219" y1="141" x2="258" y2="102" stroke="var(--c-line)" stroke-width="1.1" />
      <text x="262" y="98" font-size="18" font-family="system-ui, sans-serif" fill="var(--c-text)">原子核</text>
      <text x="210" y="198" text-anchor="middle" font-size="19" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">+Ze</text>
      <line x1="298" y1="118" x2="342" y2="74" stroke="var(--c-line)" stroke-width="1.1" />
      <text x="346" y="70" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">电子</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { useId } from "vue";

const { type = "thomson", step = 0 } = defineProps<{ type?: "thomson" | "rutherford"; step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>
