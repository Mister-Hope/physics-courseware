<!-- 4.3 第 11 页 原子核的尺度：一个有核外电子的大原子，核只是中心一个极小的点（核已放大，实际比例见页面文字） -->
<script setup lang="ts">
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;
</script>

<template>
  <svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-cloud`" cx="0.5" cy="0.5" r="0.52">
        <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.02" />
        <stop offset="0.88" stop-color="#60a5fa" stop-opacity="0.07" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0.11" />
      </radialGradient>
      <radialGradient :id="`${uid}-electron`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient :id="`${uid}-core`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#fef2f2" />
        <stop offset="0.55" stop-color="#f87171" />
        <stop offset="1" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient :id="`${uid}-core-halo`">
        <stop offset="0" stop-color="#f87171" stop-opacity="0.42" />
        <stop offset="0.6" stop-color="#f87171" stop-opacity="0.12" />
        <stop offset="1" stop-color="#f87171" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle
      cx="210"
      cy="158"
      r="126"
      :fill="paint('cloud')"
      stroke="var(--c-accent-2)"
      stroke-width="1.3"
      stroke-dasharray="5 7"
      stroke-opacity="0.45"
    />
    <circle cx="299" cy="69" r="5.2" :fill="paint('electron')" />
    <circle cx="121" cy="69" r="5.2" :fill="paint('electron')" />
    <circle cx="299" cy="247" r="5.2" :fill="paint('electron')" />
    <circle cx="121" cy="247" r="5.2" :fill="paint('electron')" />
    <text x="210" y="20" text-anchor="middle" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">原子</text>
    <circle cx="210" cy="158" r="19" :fill="paint('core-halo')" />
    <circle cx="210" cy="158" r="3.6" :fill="paint('core')" />
    <line x1="216.5" y1="153" x2="276" y2="112" stroke="var(--c-line)" stroke-width="1.1" />
    <text x="280" y="108" font-size="17" font-family="system-ui, sans-serif" fill="var(--c-text)">原子核</text>
    <text x="280" y="132" font-size="14" font-family="system-ui, sans-serif" fill="var(--c-text-mute)">（图中已放大）</text>
  </svg>
</template>
