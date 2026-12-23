<script setup lang="ts">
import { useId } from "vue";

interface TreeNode {
  x: number;
  y: number;
  gen: number;
}

interface TreeEdge {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  gen: number;
}

const { step = 0 } = defineProps<{ step?: number }>();

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

const nodes: TreeNode[] = [
  { x: 450, y: 58, gen: 1 },
  { x: 330, y: 128, gen: 2 },
  { x: 570, y: 128, gen: 2 },
  { x: 270, y: 198, gen: 3 },
  { x: 390, y: 198, gen: 3 },
  { x: 510, y: 198, gen: 3 },
  { x: 630, y: 198, gen: 3 },
  { x: 240, y: 268, gen: 4 },
  { x: 300, y: 268, gen: 4 },
  { x: 360, y: 268, gen: 4 },
  { x: 420, y: 268, gen: 4 },
  { x: 480, y: 268, gen: 4 },
  { x: 540, y: 268, gen: 4 },
  { x: 600, y: 268, gen: 4 },
  { x: 660, y: 268, gen: 4 },
];

const edges: TreeEdge[] = [
  { x1: 450, y1: 58, x2: 330, y2: 128, gen: 2 },
  { x1: 450, y1: 58, x2: 570, y2: 128, gen: 2 },
  { x1: 330, y1: 128, x2: 270, y2: 198, gen: 3 },
  { x1: 330, y1: 128, x2: 390, y2: 198, gen: 3 },
  { x1: 570, y1: 128, x2: 510, y2: 198, gen: 3 },
  { x1: 570, y1: 128, x2: 630, y2: 198, gen: 3 },
  { x1: 270, y1: 198, x2: 240, y2: 268, gen: 4 },
  { x1: 270, y1: 198, x2: 300, y2: 268, gen: 4 },
  { x1: 390, y1: 198, x2: 360, y2: 268, gen: 4 },
  { x1: 390, y1: 198, x2: 420, y2: 268, gen: 4 },
  { x1: 510, y1: 198, x2: 480, y2: 268, gen: 4 },
  { x1: 510, y1: 198, x2: 540, y2: 268, gen: 4 },
  { x1: 630, y1: 198, x2: 600, y2: 268, gen: 4 },
  { x1: 630, y1: 198, x2: 660, y2: 268, gen: 4 },
];

const reveal = (gen: number): { visibility: "visible" | "hidden" } => ({
  visibility: step >= gen - 1 ? "visible" : "hidden",
});

const midX = (edge: TreeEdge): number => (edge.x1 + edge.x2) / 2;

const midY = (edge: TreeEdge): number => (edge.y1 + edge.y2) / 2;

/** 代次与裂变次数跟着节点一起出现，避免初态就剧透后面的数量增长 */
const genLabels = [
  { gen: 1, y: 62, left: "第 1 代", right: "1 次裂变" },
  { gen: 2, y: 132, left: "第 2 代", right: "2 次" },
  { gen: 3, y: 202, left: "第 3 代", right: "4 次" },
  { gen: 4, y: 272, left: "第 4 代", right: "8 次" },
];
</script>

<template>
  <!-- 第 6 页：链式反应示意图。一个中子引发一次裂变，每次裂变放出 2 个中子（示意），逐代增加 -->
  <svg viewBox="0 0 840 300" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="链式反应逐代增加示意图">
    <defs>
      <radialGradient :id="`${uid}-gold`" cx="0.35" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#fff6cf" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#8a4b08" />
      </radialGradient>
      <radialGradient :id="`${uid}-halo`">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.28" />
        <stop offset="0.65" stop-color="#e2a846" stop-opacity="0.07" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-neutron-halo`">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.32" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="`${uid}-neutron`" cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.55" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <filter :id="`${uid}-glow`" filterUnits="userSpaceOnUse" x="0" y="0" width="840" height="300">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g v-for="label in genLabels" :key="`gen-${label.gen}`" :style="reveal(label.gen)">
      <text x="20" :y="label.y" font-size="12" fill="var(--c-text-dim)">{{ label.left }}</text>
      <text x="720" :y="label.y" font-size="12" fill="var(--c-text-dim)">{{ label.right }}</text>
    </g>
    <circle cx="450" cy="22" r="9" :fill="paint('neutron-halo')" />
    <circle cx="450" cy="22" r="4" :fill="paint('neutron')" />
    <CourseArrow :from="{ x: 450, y: 28 }" :to="{ x: 450, y: 45 }" stroke="var(--c-velocity)" stroke-width="2" />
    <text x="462" y="27" font-family="KaTeX_Math" font-style="italic" font-size="14" fill="var(--c-velocity)">n</text>
    <g v-for="edge in edges" :key="`edge-${edge.gen}-${edge.x2}`" :style="reveal(edge.gen)">
      <line
        :x1="edge.x1"
        :y1="edge.y1"
        :x2="edge.x2"
        :y2="edge.y2"
        stroke="var(--c-accent)"
        stroke-opacity="0.35"
        stroke-width="1.3"
        stroke-dasharray="3 6"
      >
        <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="2.8s" repeatCount="indefinite" />
      </line>
      <circle :cx="midX(edge)" :cy="midY(edge)" r="6" :fill="paint('neutron-halo')" />
      <circle :cx="midX(edge)" :cy="midY(edge)" r="2.2" :fill="paint('neutron')" />
    </g>
    <g :filter="paint('glow')">
      <g v-for="node in nodes" :key="`node-${node.x}-${node.y}`" :style="reveal(node.gen)">
        <circle :cx="node.x" :cy="node.y" :r="node.gen === 1 ? 22 : 16" :fill="paint('halo')" opacity="0.75">
          <animate attributeName="opacity" values="0.45;0.85;0.45" dur="3.4s" repeatCount="indefinite" />
        </circle>
        <circle :cx="node.x" :cy="node.y" :r="node.gen === 1 ? 10 : 8.5" :fill="paint('gold')" stroke="var(--c-accent)" stroke-width="1.6" />
        <circle :cx="node.x" :cy="node.y" r="2.6" fill="#fff7d6" opacity="0.85" />
      </g>
    </g>
  </svg>
</template>
