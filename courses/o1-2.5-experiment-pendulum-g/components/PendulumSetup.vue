<!-- 第 3 页：单摆实验装置；step 1 铁夹伸出桌外，2 线细球小，3 悬点夹紧 -->
<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId();
</script>

<template>
  <svg viewBox="0 0 480 380" role="img" aria-label="单摆实验装置">
    <defs>
      <linearGradient :id="`ps25-${uid}-metal`" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.35" stop-color="#cbd5e1" />
        <stop offset="0.6" stop-color="#64748b" />
        <stop offset="1" stop-color="#1e293b" />
      </linearGradient>
      <linearGradient :id="`ps25-${uid}-table`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5b6676" />
        <stop offset="0.45" stop-color="#3d4656" />
        <stop offset="1" stop-color="#242b36" />
      </linearGradient>
      <radialGradient :id="`ps25-${uid}-ball`" cx="32%" cy="27%" r="76%">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.3" stop-color="#f7c968" />
        <stop offset="0.72" stop-color="#e2a846" />
        <stop offset="1" stop-color="#9a5b17" />
      </radialGradient>
      <radialGradient :id="`ps25-${uid}-glow`" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="#f7c968" stop-opacity="0.28" />
        <stop offset="1" stop-color="#f7c968" stop-opacity="0" />
      </radialGradient>
    </defs>
    <SurfaceHatch :from="{ x: 70, y: 252 }" :to="{ x: 470, y: 252 }" side="below" />
    <!-- 实验桌 -->
    <rect
      x="70"
      y="252"
      width="400"
      height="14"
      rx="3"
      :fill="`url(#ps25-${uid}-table)`"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <line x1="78" y1="254.5" x2="462" y2="254.5" stroke="#fff" stroke-width="1.2" opacity="0.18" />
    <line
      x1="104"
      y1="266"
      x2="104"
      y2="352"
      :stroke="`url(#ps25-${uid}-metal)`"
      stroke-width="5"
    />
    <line
      x1="436"
      y1="266"
      x2="436"
      y2="352"
      :stroke="`url(#ps25-${uid}-metal)`"
      stroke-width="5"
    />
    <text x="462" y="338" text-anchor="end" font-size="19" fill="var(--c-text-dim)">实验桌</text>
    <!-- 铁架台：底座、立杆、铁夹横臂、夹头 -->
    <ellipse cx="180" cy="247" rx="60" ry="5" fill="#000" opacity="0.32" />
    <rect
      x="120"
      y="230"
      width="120"
      height="14"
      rx="3"
      :fill="`url(#ps25-${uid}-metal)`"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <line x1="124" y1="233.5" x2="236" y2="233.5" stroke="#fff" stroke-width="1.2" opacity="0.2" />
    <rect
      x="168"
      y="68"
      width="9"
      height="164"
      :fill="`url(#ps25-${uid}-metal)`"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect
      x="158"
      y="62"
      width="29"
      height="21"
      rx="3"
      :fill="`url(#ps25-${uid}-metal)`"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <circle cx="172.5" cy="72.5" r="4" fill="#0f172a" stroke="#94a3b8" stroke-width="1" />
    <circle cx="171.5" cy="71.5" r="1.3" fill="#e2e8f0" opacity="0.7" />
    <rect
      x="186"
      y="68"
      width="118"
      height="9"
      rx="2"
      :fill="`url(#ps25-${uid}-metal)`"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect
      x="286"
      y="54"
      width="28"
      height="27"
      rx="3"
      :fill="`url(#ps25-${uid}-metal)`"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <circle cx="300" cy="67.5" r="4.2" fill="#0f172a" stroke="#94a3b8" stroke-width="1" />
    <circle cx="299" cy="66.5" r="1.4" fill="#e2e8f0" opacity="0.7" />
    <!-- 细线与摆球 -->
    <ellipse cx="301" cy="229" rx="17" ry="4" fill="#000" opacity="0.3" />
    <line x1="301" y1="82" x2="301" y2="186" stroke="var(--c-text)" stroke-width="1.8" />
    <line x1="300" y1="82" x2="300" y2="186" stroke="#fff" stroke-width="0.6" opacity="0.35" />
    <circle cx="301" cy="204" r="40" :fill="`url(#ps25-${uid}-glow)`" />
    <circle
      cx="301"
      cy="204"
      r="18"
      :fill="`url(#ps25-${uid}-ball)`"
      stroke="#fde68a"
      stroke-width="1.6"
    />
    <ellipse
      cx="295"
      cy="198"
      rx="5"
      ry="3"
      transform="rotate(-28 295 198)"
      fill="#fff"
      opacity="0.5"
    />
    <!-- 结构标注 -->
    <text x="96" y="216" font-size="19" fill="var(--c-text-dim)">铁架台</text>
    <text x="330" y="112" font-size="19" fill="var(--c-text-dim)">铁夹</text>
    <text x="318" y="146" font-size="19" fill="var(--c-text-dim)">细线</text>
    <text x="326" y="220" font-size="19" fill="var(--c-text-dim)">摆球</text>
    <!-- 第 1 击：铁夹伸出桌外 -->
    <g
      v-if="step >= 1"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="1.8"
      stroke-dasharray="7 6"
    >
      <rect x="176" y="40" width="148" height="52" rx="12" />
    </g>
    <!-- 第 2 击：线细而轻、球小而重 -->
    <g v-if="step >= 2">
      <line
        x1="301"
        y1="82"
        x2="301"
        y2="186"
        stroke="var(--c-accent-2)"
        stroke-width="9"
        opacity="0.16"
      />
      <circle
        cx="301"
        cy="204"
        r="27"
        fill="none"
        stroke="var(--c-accent-2)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
    </g>
    <!-- 第 3 击：悬点夹紧 -->
    <g v-if="step >= 3">
      <circle cx="301" cy="82" r="11" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
      <text x="338" y="66" font-size="19" fill="var(--c-accent)">悬点</text>
    </g>
  </svg>
</template>
