<script setup lang="ts">
import { computed } from "vue";

/**
 * 例题图（860×280，横向拉长压高度）：绳的一端固定在**运动方向前方的墙**上（这一段绳**靠下**，走 y=248）， 绕过**挂在物体右侧外面**的滑轮——物体右侧伸出一截**短连杆**接住滑轮轴，滑轮**不压在物体里**； 另一端用手以 F 拉着（这一段绳**靠上**）。
 *
 * - Slanted = false：两段绳都水平，物体前进 L 时绳头前进 2L ⇒ W = 2FL
 * - Slanted = true：手这段绳与水平成 α 角。两段绳拉力的夹角就是 α，合力 F合 = 2Fcos(α/2)、 方向与水平成 α/2 ⇒ W = 2FLcos²(α/2) = FL(1 + cos α)；绳头位移＝L 与 L 的平行四边形对角线 2Lcos(α/2)。 分步：页面传
 *   `:step="$clicks"`。力 F 与角 α 是题干量（常显），位移 / 合力 / 平行四边形点击后才出。
 */
const { slanted = false, step = 0 } = defineProps<{
  slanted?: boolean;
  /** 当前点击步数（页面传 $clicks） */
  step?: number;
}>();

const ALPHA = (40 * Math.PI) / 180; // 斜拉时"手这段绳"与水平方向的夹角
const OBJECT = { x1: 150, x2: 320, y1: 170, y2: 280 }; // 物体
const LINK = { from: 320, to: 348 }; // 物体右侧伸出的短连杆
const P = { x: 372, y: 224, r: 24 }; // 滑轮：挂在物体右侧外面
const ROPE2 = 210; // 手这段绳的长度
const F_LEN = 80; // 单个拉力的箭头长度
const L_LEN = 60; // 图上"物体位移 L"的长度（绳头位移＝2L）

const ang = computed(() => (slanted ? ALPHA : 0));
/** 手这段绳的方向（指向手） */
const uOut = computed(() => ({ x: Math.cos(ang.value), y: -Math.sin(ang.value) }));
/** 下方切点（通向墙上的固定点，靠下） */
const lowT = { x: P.x, y: P.y + P.r };
/** 上方出绳切点：n̂ = (sin α, −cos α) */
const outT = computed(() => ({ x: P.x + P.r * Math.sin(ang.value), y: P.y - P.r * Math.cos(ang.value) }));
/** 绳头（手的位置） */
const hand = computed(() => ({ x: outT.value.x + ROPE2 * uOut.value.x, y: outT.value.y + ROPE2 * uOut.value.y }));
/** 手拉绳的力 F：沿绳向外 */
const fTip = computed(() => ({ x: hand.value.x + F_LEN * uOut.value.x, y: hand.value.y + F_LEN * uOut.value.y }));
/** 绳在滑轮上的包角折线：从下方切点绕右侧到上方出绳切点 */
const wrapPath = computed(() => {
  const t0 = Math.PI / 2;
  const t1 = Math.atan2(-Math.cos(ang.value), Math.sin(ang.value));
  const n = 16;
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n;
    return { x: P.x + P.r * Math.cos(t), y: P.y + P.r * Math.sin(t) };
  })
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
});

/* 方法一：两段绳拉力的合成 */
const half = computed(() => ang.value / 2);
const sideTip = { x: P.x + F_LEN, y: P.y };
const ropeTip = computed(() => ({ x: P.x + F_LEN * Math.cos(ang.value), y: P.y - F_LEN * Math.sin(ang.value) }));
const cornerTip = computed(() => ({ x: sideTip.x + ropeTip.value.x - P.x, y: sideTip.y + ropeTip.value.y - P.y }));
const arcPath = (radius: number, angle: number): string => {
  const p0 = { x: P.x + radius, y: P.y };
  const p1 = { x: P.x + radius * Math.cos(angle), y: P.y - radius * Math.sin(angle) };
  return `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A ${radius} ${radius} 0 0 0 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
};
const alphaArc = computed(() => arcPath(74, ang.value));
const halfArc = computed(() => arcPath(46, half.value));
const alphaAt = computed(() => ({ x: P.x + 60 * Math.cos(ang.value * 0.75), y: P.y - 60 * Math.sin(ang.value * 0.75) }));
const halfAt = computed(() => ({ x: P.x + 34 * Math.cos(ang.value * 0.2), y: P.y - 34 * Math.sin(ang.value * 0.2) }));
const rope2Mid = computed(() => ({ x: (outT.value.x + hand.value.x) / 2, y: (outT.value.y + hand.value.y) / 2 }));

/* 方法二：绳头位移的平行四边形（两条边都是 L） */
const H0 = { x: 640, y: 220 };
const dSide = { x: H0.x + L_LEN, y: H0.y };
const dRope = computed(() => ({ x: H0.x + L_LEN * Math.cos(ang.value), y: H0.y - L_LEN * Math.sin(ang.value) }));
const dDiag = computed(() => ({ x: dSide.x + dRope.value.x - H0.x, y: dRope.value.y }));
const diagLabel = computed(() => ({ x: (H0.x + dDiag.value.x) / 2, y: (H0.y + dDiag.value.y) / 2 - 42 }));

/** 同一页挂载两份 PulleyWorkSvg（水平 / 斜拉），SVG 的 id 必须按实例区分，否则后挂载的那份会引用到隐藏实例里的渐变 */
const variant = computed(() => (slanted ? "s" : "h"));
const gradId = (name: string): string => `pw-${variant.value}-${name}`;
const gradUrl = (name: string): string => `url(#${gradId(name)})`;
</script>

<template>
  <svg viewBox="0 0 860 280" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="细绳一端固定在墙上、绕过物体右侧外面的滑轮后由手拉着">
    <defs>
      <linearGradient :id="gradId('stage')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c1a34" />
        <stop offset="0.55" stop-color="#112246" />
        <stop offset="1" stop-color="#0a1529" />
      </linearGradient>
      <linearGradient :id="gradId('rim')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#7aa7ff" stop-opacity="0.5" />
        <stop offset="0.58" stop-color="#3b5b8f" stop-opacity="0.22" />
        <stop offset="1" stop-color="#f6c667" stop-opacity="0.42" />
      </linearGradient>
      <pattern :id="gradId('grid')" width="26" height="26" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill="#a9c7ff" opacity="0.15" />
      </pattern>
      <radialGradient :id="gradId('halo')" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.22" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="gradId('block')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#60a5fa" />
        <stop offset="0.48" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <radialGradient :id="gradId('wheel')" cx="0.38" cy="0.32" r="0.78">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="0.48" stop-color="#cbd5e1" />
        <stop offset="0.82" stop-color="#7c8ea6" />
        <stop offset="1" stop-color="#475569" />
      </radialGradient>
      <radialGradient :id="gradId('hub')" cx="0.4" cy="0.35" r="0.75">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.55" stop-color="#f6c667" />
        <stop offset="1" stop-color="#b7791f" />
      </radialGradient>
      <linearGradient :id="gradId('rope')" gradientUnits="userSpaceOnUse" x1="372" y1="224" x2="800" y2="70">
        <stop offset="0" stop-color="#fff1c9" />
        <stop offset="0.55" stop-color="#f6d58e" />
        <stop offset="1" stop-color="#d9a441" />
      </linearGradient>
      <linearGradient :id="gradId('floor')" gradientUnits="userSpaceOnUse" x1="28" y1="0" x2="800" y2="0">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0" />
        <stop offset="0.18" stop-color="#60a5fa" stop-opacity="0.75" />
        <stop offset="0.82" stop-color="#93c5fd" stop-opacity="0.85" />
        <stop offset="1" stop-color="#93c5fd" stop-opacity="0" />
      </linearGradient>
      <linearGradient :id="gradId('wall')" gradientUnits="userSpaceOnUse" x1="0" y1="16" x2="0" y2="278">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0" />
        <stop offset="0.2" stop-color="#93c5fd" stop-opacity="0.85" />
        <stop offset="0.8" stop-color="#60a5fa" stop-opacity="0.55" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </linearGradient>
    </defs>

    <!-- 深蓝观测窗与网格 -->
    <rect x="1" y="1" width="858" height="278" rx="24" :fill="gradUrl('stage')" />
    <rect x="1" y="1" width="858" height="278" rx="24" :fill="gradUrl('grid')" opacity="0.75" />
    <ellipse cx="372" cy="224" rx="190" ry="92" :fill="gradUrl('halo')" />
    <circle cx="72" cy="46" r="1.6" fill="#cfe0ff" opacity="0.5" />
    <circle cx="112" cy="86" r="1.1" fill="#cfe0ff" opacity="0.34" />
    <circle cx="690" cy="42" r="1.4" fill="#ffe2a6" opacity="0.48" />
    <circle cx="744" cy="198" r="1.2" fill="#cfe0ff" opacity="0.34" />
    <rect x="1" y="1" width="858" height="278" rx="24" fill="none" :stroke="gradUrl('rim')" stroke-width="1.6" />

    <!-- 地面与右侧墙面 -->
    <ellipse cx="236" cy="277" rx="120" ry="7" fill="#020617" opacity="0.55" />
    <line x1="28" y1="279" x2="798" y2="279" :stroke="gradUrl('floor')" stroke-width="2.6" stroke-linecap="round" />
    <rect x="798.4" y="16" width="2.8" height="260" rx="1.4" :fill="gradUrl('wall')" />
    <SurfaceHatch :from="{ x: 16, y: 280 }" :to="{ x: 800, y: 280 }" side="below" :thickness="12" :gap="22" />
    <SurfaceHatch :from="{ x: 800, y: 14 }" :to="{ x: 800, y: 280 }" side="right" :thickness="12" :gap="20" />

    <!-- 物体：渐变蓝块 + 顶部高光与底部反射 -->
    <rect
      :x="OBJECT.x1"
      :y="OBJECT.y1"
      :width="OBJECT.x2 - OBJECT.x1"
      :height="OBJECT.y2 - OBJECT.y1"
      rx="14"
      :fill="gradUrl('block')"
      stroke="#93c5fd"
      stroke-width="1.6"
    />
    <rect :x="OBJECT.x1 + 10" :y="OBJECT.y1 + 7" width="150" height="5" rx="2.5" fill="#ffffff" opacity="0.28" />
    <rect :x="OBJECT.x1 + 10" :y="OBJECT.y1 + 14" width="36" height="3" rx="1.5" fill="#ffffff" opacity="0.18" />
    <rect :x="OBJECT.x1 + 10" :y="OBJECT.y2 - 13" width="150" height="6" rx="3" fill="#1e3a8a" opacity="0.45" />
    <rect
      :x="OBJECT.x1 + 1.5"
      :y="OBJECT.y1 + 1.5"
      :width="OBJECT.x2 - OBJECT.x1 - 3"
      :height="OBJECT.y2 - OBJECT.y1 - 3"
      rx="12.5"
      fill="none"
      stroke="#bfdbfe"
      stroke-opacity="0.25"
      stroke-width="1"
    />

    <!-- 物体右侧伸出的短连杆，把滑轮吊在物体右侧外面 -->
    <line :x1="LINK.from" :y1="P.y" :x2="LINK.to" :y2="P.y" stroke="#0a1529" stroke-width="8" stroke-linecap="round" opacity="0.7" />
    <line :x1="LINK.from" :y1="P.y" :x2="LINK.to" :y2="P.y" stroke="#cbd5e1" stroke-width="4.4" stroke-linecap="round" />
    <line :x1="LINK.from + 2" :y1="P.y - 1.3" :x2="LINK.to - 2" :y2="P.y - 1.3" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
    <circle :cx="LINK.from" :cy="P.y" r="3.4" fill="#fde68a" stroke="#92400e" stroke-width="0.9" />

    <!-- 滑轮：金属轮盘 + 缓慢转动的金色虚线环 + 轮毂 -->
    <circle :cx="P.x" :cy="P.y" :r="P.r" :fill="gradUrl('wheel')" stroke="#e2e8f0" stroke-width="2" />
    <circle :cx="P.x" :cy="P.y" :r="P.r - 4.5" fill="none" stroke="#64748b" stroke-opacity="0.55" stroke-width="1.2" />
    <g class="pw-rot">
      <circle
        :cx="P.x"
        :cy="P.y"
        :r="P.r - 8.5"
        fill="none"
        stroke="#fbbf24"
        stroke-width="1.9"
        stroke-dasharray="3.2 6.4"
        stroke-linecap="round"
        opacity="0.9"
      />
    </g>
    <circle :cx="P.x" :cy="P.y" r="7" :fill="gradUrl('hub')" stroke="#fef3c7" stroke-width="1" />
    <circle :cx="P.x - 1.6" :cy="P.y - 1.8" r="2" fill="#ffffff" opacity="0.7" />

    <!-- 绳：下方一段通向墙上的固定点（靠下），绕右侧，上方一段由手拉（靠上） -->
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <line :x1="lowT.x" :y1="lowT.y" x2="800" y2="248" stroke="#3a2a12" stroke-width="5.4" opacity="0.75" />
      <path :d="wrapPath" stroke="#3a2a12" stroke-width="5.4" opacity="0.75" />
      <line :x1="outT.x" :y1="outT.y" :x2="hand.x" :y2="hand.y" stroke="#3a2a12" stroke-width="5.4" opacity="0.75" />

      <line :x1="lowT.x" :y1="lowT.y" x2="800" y2="248" :stroke="gradUrl('rope')" stroke-width="2.9" />
      <path :d="wrapPath" stroke="#ffe7ad" stroke-width="2.9" />
      <line :x1="outT.x" :y1="outT.y" :x2="hand.x" :y2="hand.y" :stroke="gradUrl('rope')" stroke-width="2.9" />
    </g>
    <!-- 绳端固定销与握持点高光 -->
    <circle cx="800" cy="248" r="4.6" fill="#f6c667" stroke="#fff7d6" stroke-width="1.2" />
    <circle :cx="hand.x" :cy="hand.y" r="4.6" fill="#fde68a" stroke="#92400e" stroke-width="1.1" />

    <!-- 题干量：手拉绳的力 F -->
    <CourseArrow :from="hand" :to="fTip" stroke="var(--c-accent)" :stroke-width="3.8" label="F" :label-dy="-12" />
    <!-- 题干量（斜拉）：手这段绳与水平方向的夹角 α -->
    <g v-if="slanted">
      <path :d="alphaArc" fill="none" stroke="#bcd3f7" stroke-width="1.8" />
      <text :x="alphaAt.x" :y="alphaAt.y" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#dbeafe">α</text>
    </g>

    <!-- 位移标注：物体前进 L -->
    <g v-if="step >= 1">
      <CourseArrow :from="{ x: 150, y: 110 }" :to="{ x: 210, y: 110 }" stroke="var(--c-velocity)" :stroke-width="2.8" stroke-dasharray="8 5" />
      <line x1="150" y1="98" x2="150" y2="122" stroke="var(--c-velocity)" stroke-width="1.8" stroke-dasharray="4 4" />
      <line x1="210" y1="98" x2="210" y2="122" stroke="var(--c-velocity)" stroke-width="1.8" stroke-dasharray="4 4" />
      <line x1="150" y1="122" x2="150" y2="168" stroke="var(--c-velocity)" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.75" />
      <line x1="210" y1="122" x2="210" y2="168" stroke="var(--c-velocity)" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.75" />
      <text x="180" y="90" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" font-weight="600" fill="#bfdbfe">L</text>
    </g>
    <!-- 位移标注：水平拉时绳头前进 2L -->
    <g v-if="step >= 1 && !slanted">
      <CourseArrow :from="{ x: 522, y: 110 }" :to="{ x: 642, y: 110 }" stroke="var(--c-velocity)" :stroke-width="2.8" stroke-dasharray="8 5" />
      <line x1="522" y1="98" x2="522" y2="122" stroke="var(--c-velocity)" stroke-width="1.8" stroke-dasharray="4 4" />
      <line x1="642" y1="98" x2="642" y2="122" stroke="var(--c-velocity)" stroke-width="1.8" stroke-dasharray="4 4" />
      <line x1="582" y1="122" x2="582" y2="190" stroke="var(--c-velocity)" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.75" />
      <text x="582" y="90" text-anchor="middle" font-size="19" font-weight="600" fill="#bfdbfe">
        <tspan font-family="KaTeX_Main">2</tspan>
        <tspan font-family="KaTeX_Math" font-style="italic">L</tspan>
      </text>
      <text x="582" y="216" text-anchor="middle" font-size="15" fill="#cbd5e1">绳头</text>
    </g>

    <!-- 方法一：两段绳的拉力 + 力的平行四边形 + 合力 -->
    <g v-if="slanted && step >= 2">
      <CourseArrow :from="{ x: 600, y: 248 }" :to="{ x: 675, y: 248 }" stroke="var(--c-accent)" :stroke-width="2.8" />
      <CourseArrow :from="rope2Mid" :to="{ x: rope2Mid.x + 72 * uOut.x, y: rope2Mid.y + 72 * uOut.y }" stroke="var(--c-accent)" :stroke-width="2.8" />
      <line :x1="sideTip.x" :y1="sideTip.y" :x2="cornerTip.x" :y2="cornerTip.y" stroke="#c4b5fd" stroke-width="1.9" stroke-dasharray="6 5" />
      <line :x1="ropeTip.x" :y1="ropeTip.y" :x2="cornerTip.x" :y2="cornerTip.y" stroke="#c4b5fd" stroke-width="1.9" stroke-dasharray="6 5" />
      <CourseArrow :from="P" :to="cornerTip" stroke="var(--c-physics)" :stroke-width="3.6" />
      <path :d="halfArc" fill="none" stroke="#c4b5fd" stroke-width="1.8" />
      <text :x="halfAt.x" :y="halfAt.y" font-size="16" fill="#ddd6fe" class="pw-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">α</tspan>
        <tspan font-family="KaTeX_Main">/2</tspan>
      </text>
      <text :x="cornerTip.x + 12" :y="cornerTip.y + 4" font-size="19" fill="#ddd6fe" class="pw-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="13" dy="5">合</tspan>
      </text>
    </g>
    <!-- 方法二：绳头位移的平行四边形 -->
    <g v-if="slanted && step >= 3">
      <line :x1="H0.x" :y1="H0.y" :x2="dSide.x" :y2="dSide.y" stroke="#bcd3f7" stroke-width="1.9" stroke-dasharray="6 5" />
      <line :x1="H0.x" :y1="H0.y" :x2="dRope.x" :y2="dRope.y" stroke="#bcd3f7" stroke-width="1.9" stroke-dasharray="6 5" />
      <line :x1="dSide.x" :y1="dSide.y" :x2="dDiag.x" :y2="dDiag.y" stroke="#bcd3f7" stroke-width="1.9" stroke-dasharray="6 5" />
      <line :x1="dRope.x" :y1="dRope.y" :x2="dDiag.x" :y2="dDiag.y" stroke="#bcd3f7" stroke-width="1.9" stroke-dasharray="6 5" />
      <CourseArrow :from="H0" :to="dDiag" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text :x="diagLabel.x" :y="diagLabel.y" text-anchor="middle" font-size="18" fill="#bfdbfe" class="pw-lbl">
        <tspan font-family="KaTeX_Main">2</tspan>
        <tspan font-family="KaTeX_Math" font-style="italic">L</tspan>
        <tspan font-family="KaTeX_Main">cos(</tspan>
        <tspan font-family="KaTeX_Math" font-style="italic">α</tspan>
        <tspan font-family="KaTeX_Main">/2)</tspan>
      </text>
      <text x="693" y="242" text-anchor="middle" font-size="15" fill="#cbd5e1" class="pw-lbl">绳头的位移</text>
    </g>
  </svg>
</template>

<style scoped>
.pw-lbl {
  paint-order: stroke;
  stroke: #0b1830;
  stroke-linejoin: round;
  stroke-width: 3.6px;
}

.pw-rot {
  transform-origin: 372px 224px;
  transform-box: view-box;
  animation: pw-turn 14s linear infinite;
}

@keyframes pw-turn {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pw-rot {
    animation: none;
  }
}
</style>
