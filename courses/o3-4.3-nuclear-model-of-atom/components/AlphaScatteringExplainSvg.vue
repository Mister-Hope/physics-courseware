<!-- 4.3 第 9 页 核式模型解释三种散射结果：按点击步依次显示离核很远 / 较近 / 几乎正对核的三条轨迹（不按真实比例，示意） -->
<template>
  <svg viewBox="0 0 540 320" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-core-glow`">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.34" />
        <stop offset="0.55" stop-color="#f87171" stop-opacity="0.12" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-core`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fef2f2" />
        <stop offset="0.55" stop-color="#f87171" />
        <stop offset="1" stop-color="#b91c1c" />
      </radialGradient>
      <marker :id="`${uid}-head`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-velocity)" />
      </marker>
      <marker :id="`${uid}-head-accent`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-accent)" />
      </marker>
      <marker :id="`${uid}-head-danger`" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 Z" fill="var(--c-danger)" />
      </marker>
    </defs>
    <!-- 尚未揭示的入射方向用灰色虚线占位：不提前给出偏转结果 -->
    <CourseArrow
      v-if="step < 1"
      :from="{ x: 24, y: 246 }"
      :to="{ x: 300, y: 246 }"
      stroke="var(--c-line)"
      :stroke-width="1.3"
      stroke-dasharray="6 6"
      :head-size="7"
    />
    <CourseArrow
      v-if="step < 2"
      :from="{ x: 24, y: 92 }"
      :to="{ x: 286, y: 92 }"
      stroke="var(--c-line)"
      :stroke-width="1.3"
      stroke-dasharray="6 6"
      :head-size="7"
    />
    <CourseArrow
      v-if="step < 3"
      :from="{ x: 24, y: 150 }"
      :to="{ x: 336, y: 150 }"
      stroke="var(--c-line)"
      :stroke-width="1.3"
      stroke-dasharray="6 6"
      :head-size="7"
    />
    <text x="24" y="64" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">
      <tspan font-family="KaTeX_Math" font-style="italic">α</tspan> 粒子束
    </text>
    <!-- 第 1 步：离核很远，几乎沿原方向前进 -->
    <g v-if="step >= 1">
      <path
        d="M 24 246 L 290 246 C 372 247 438 262 512 292"
        fill="none"
        stroke="var(--c-velocity)"
        stroke-width="7"
        stroke-linecap="round"
        opacity="0.12"
      />
      <path
        d="M 24 246 L 290 246 C 372 247 438 262 512 292"
        fill="none"
        stroke="var(--c-velocity)"
        stroke-width="2"
        stroke-linecap="round"
        :marker-end="paint('head')"
      />
      <text x="330" y="274" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-velocity)">离核很远</text>
      <text x="330" y="296" font-size="15" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">几乎不偏转</text>
    </g>
    <!-- 第 2 步：离核较近，大角度偏转 -->
    <g v-if="step >= 2">
      <path
        d="M 24 116 L 342 116 C 368 116 378 94 388 68 C 394 52 402 38 414 24"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="7"
        stroke-linecap="round"
        opacity="0.12"
      />
      <path
        d="M 24 116 L 342 116 C 368 116 378 94 388 68 C 394 52 402 38 414 24"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2"
        stroke-linecap="round"
        :marker-end="paint('head-accent')"
      />
      <text x="432" y="58" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-accent)">离核较近</text>
      <text x="432" y="80" font-size="15" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">大角度偏转</text>
    </g>
    <!-- 第 3 步：几乎正对核，偏转角超过 90°，被撞回来 -->
    <g v-if="step >= 3">
      <path
        d="M 24 160 L 310 160 C 352 160 372 172 358 188 C 344 204 292 208 244 208 L 64 210"
        fill="none"
        stroke="var(--c-danger)"
        stroke-width="7"
        stroke-linecap="round"
        opacity="0.12"
      />
      <path
        d="M 24 160 L 310 160 C 352 160 372 172 358 188 C 344 204 292 208 244 208 L 64 210"
        fill="none"
        stroke="var(--c-danger)"
        stroke-width="2"
        stroke-linecap="round"
        :marker-end="paint('head-danger')"
      />
      <text x="24" y="142" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-danger)">
        <tspan>几乎正对核：偏转角超过 </tspan><tspan font-family="KaTeX_Main">90°</tspan>
      </text>
    </g>
    <!-- 原子核（示意放大） -->
    <circle cx="380" cy="150" r="34" :fill="paint('core-glow')" />
    <circle cx="380" cy="150" r="8.5" :fill="paint('core')" />
    <text x="426" y="170" font-size="18" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">+Ze</text>
    <text x="426" y="192" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">原子核</text>
  </svg>
</template>

<script setup lang="ts">
import { useId } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();
const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>
