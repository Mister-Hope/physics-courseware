<!-- 第 3 页：单摆实验装置；step 1 铁夹伸出桌外，2 线细球小，3 悬点夹紧 -->
<script setup lang="ts">
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 480 380" role="img" aria-label="单摆实验装置">
    <SurfaceHatch :from="{ x: 70, y: 252 }" :to="{ x: 470, y: 252 }" side="below" />
    <!-- 实验桌 -->
    <rect
      x="70"
      y="252"
      width="400"
      height="14"
      rx="3"
      fill="var(--c-surface-solid)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <line x1="104" y1="266" x2="104" y2="352" stroke="var(--c-border)" stroke-width="5" />
    <line x1="436" y1="266" x2="436" y2="352" stroke="var(--c-border)" stroke-width="5" />
    <text x="462" y="338" text-anchor="end" font-size="19" fill="var(--c-text-dim)">实验桌</text>
    <!-- 铁架台：底座、立杆、铁夹横臂、夹头 -->
    <rect
      x="120"
      y="230"
      width="120"
      height="14"
      rx="3"
      fill="var(--c-surface-solid)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect
      x="168"
      y="68"
      width="9"
      height="164"
      fill="var(--c-surface-solid)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect
      x="158"
      y="62"
      width="29"
      height="21"
      rx="3"
      fill="var(--c-surface-solid)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect
      x="186"
      y="68"
      width="118"
      height="9"
      rx="2"
      fill="var(--c-surface-solid)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <rect
      x="286"
      y="54"
      width="28"
      height="27"
      rx="3"
      fill="var(--c-surface-solid)"
      stroke="var(--c-border)"
      stroke-width="1.4"
    />
    <!-- 细线与摆球 -->
    <line x1="301" y1="82" x2="301" y2="186" stroke="var(--c-text)" stroke-width="1.8" />
    <circle cx="301" cy="204" r="24" fill="var(--c-accent)" opacity="0.12" />
    <circle
      cx="301"
      cy="204"
      r="18"
      fill="var(--c-accent)"
      stroke="var(--c-accent-glow)"
      stroke-width="1.2"
    />
    <circle cx="295" cy="198" r="4.5" fill="var(--c-accent-light)" opacity="0.55" />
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
