<!-- 5.5 P6：粒子的分类树——左边「粒子」，右边四类（强子 / 轻子 / 规范玻色子 / 希格斯玻色子），由 step 逐类展开 -->
<template>
  <svg viewBox="0 0 900 332" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient :id="`${uid}-root`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.18" />
        <stop offset="0.7" stop-color="#e2a846" stop-opacity="0.05" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="`${uid}-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="900" height="332">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <rect x="6" y="126" width="188" height="80" rx="18" :fill="paint('root')">
      <animate attributeName="opacity" values="0.6;1;0.6" dur="4.2s" repeatCount="indefinite" />
    </rect>
    <rect
      x="16"
      y="134"
      width="168"
      height="64"
      rx="14"
      fill="var(--c-surface)"
      stroke="var(--c-accent)"
      stroke-width="1.6"
      :filter="paint('glow')"
    />
    <circle cx="184" cy="166" r="4.5" fill="var(--c-accent)" />
    <text
      x="100"
      y="162"
      text-anchor="middle"
      font-size="22"
      font-weight="700"
      fill="var(--c-text)"
    >
      粒子
    </text>
    <text x="100" y="184" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">
      已发现 400 多种
    </text>
    <g
      v-for="(item, index) in items"
      :key="item.name"
      :visibility="step >= index + 1 ? 'visible' : 'hidden'"
    >
      <path
        :d="`M184 166 H252 V${item.center} H326`"
        fill="none"
        :stroke="item.tone"
        stroke-opacity="0.55"
        stroke-width="1.6"
        stroke-dasharray="4 5"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-18"
          dur="2.8s"
          repeatCount="indefinite"
        />
      </path>
      <circle cx="252" :cy="item.center" r="2.8" :fill="item.tone" opacity="0.65" />
      <rect
        x="326"
        :y="item.center - 32"
        width="558"
        height="64"
        rx="14"
        fill="var(--c-surface)"
        stroke="var(--c-border)"
        stroke-width="1.2"
      />
      <rect
        x="326"
        :y="item.center - 24"
        width="4"
        height="48"
        rx="2"
        :fill="item.tone"
        opacity="0.7"
      />
      <rect
        x="330"
        :y="item.center - 32"
        width="554"
        height="64"
        rx="10"
        :fill="item.tone"
        fill-opacity="0.05"
      />
      <circle cx="352" :cy="item.center" r="12" :fill="item.tone" opacity="0.16">
        <animate attributeName="r" values="10;15;10" dur="3.2s" repeatCount="indefinite" />
        <animate
          attributeName="opacity"
          values="0.12;0.24;0.12"
          dur="3.2s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="352" :cy="item.center" r="4.2" :fill="item.tone" />
      <text x="368" :y="item.center - 4" font-size="20" font-weight="700" fill="var(--c-text)">
        {{ item.name }}
      </text>
      <text x="368" :y="item.center + 21" font-size="15" fill="var(--c-text-dim)">
        {{ item.detail }}
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
import { useId } from "vue";

interface TreeNode {
  name: string;
  detail: string;
  center: number;
  tone: string;
}

const { step = 0 } = defineProps<{ step?: number }>();

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const items: TreeNode[] = [
  {
    name: "强子",
    detail: "参与强相互作用，有内部结构：质子、中子、介子、超子",
    center: 40,
    tone: "var(--c-accent)",
  },
  {
    name: "轻子",
    detail: "不参与强相互作用，未发现内部结构：电子、中微子等 6 种",
    center: 124,
    tone: "var(--c-accent-2)",
  },
  {
    name: "规范玻色子",
    detail: "传递相互作用：光子、中间玻色子、胶子",
    center: 208,
    tone: "var(--c-physics)",
  },
  {
    name: "希格斯玻色子",
    detail: "使基本粒子获得质量：2012 年由大型强子对撞机发现",
    center: 292,
    tone: "var(--c-danger)",
  },
];
</script>
