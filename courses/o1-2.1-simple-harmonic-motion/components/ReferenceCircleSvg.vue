<!--
  2.1 参考圆推导图（位移 / 速度 / 加速度三页共用）：
  P 点从最高点出发顺时针转动，角速度 ω，半径 A；水平直径上的投影点做简谐运动。
  position：位移 x 的投影；velocity：线速度 v 及其水平分量 v_x；acceleration：向心加速度 a 及其水平分量 a_x。
-->
<script setup lang="ts">
import { computed } from "vue";

const { mode = "position" } = defineProps<{
  mode?: "position" | "velocity" | "acceleration";
}>();

const CX = 156;
const CY = 166;
const R = 88;
const THETA = Math.PI * 0.3;
const SIN = Math.sin(THETA);
const COS = Math.cos(THETA);

const P = { x: CX + R * SIN, y: CY + R * COS };
const Q = { x: P.x, y: CY };

const ARC_R = 30;
const arcEnd = { x: CX + ARC_R * SIN, y: CY + ARC_R * COS };
const arcPath = `M ${CX} ${CY + ARC_R} A ${ARC_R} ${ARC_R} 0 0 0 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)}`;
const angleLabel = {
  x: CX + 42 * Math.sin(THETA / 2),
  y: CY + 42 * Math.cos(THETA / 2) + 5,
};
const aLabel = {
  x: (CX + P.x) / 2 + COS * 15,
  y: (CY + P.y) / 2 - SIN * 15 + 5,
};
const pLabel = {
  x: P.x + SIN * 18,
  y: P.y + COS * 18 + 5,
};
const xLabel = {
  x: (CX + Q.x) / 2,
  y: CY - 10,
};

const V_LEN = 78;
const vTip = { x: P.x + V_LEN * COS, y: P.y - V_LEN * SIN };
const vxTip = { x: vTip.x, y: P.y };
const vLabel = {
  x: (P.x + vTip.x) / 2 + SIN * 13,
  y: (P.y + vTip.y) / 2 + COS * 13 + 5,
};
const vxLabel = {
  x: P.x + V_LEN * COS * 0.8,
  y: P.y + 20,
};

const A_LEN = 68;
const aTip = { x: P.x - A_LEN * SIN, y: P.y - A_LEN * COS };
const axTip = { x: P.x - A_LEN * SIN, y: P.y };
const accelLabel = {
  x: (P.x + aTip.x) / 2 + COS * 14,
  y: (P.y + aTip.y) / 2 - SIN * 14 + 5,
};
const axLabel = {
  x: (P.x + axTip.x) / 2 - 12,
  y: P.y + 20,
};

const showVelocity = computed(() => mode === "velocity");
const showAcceleration = computed(() => mode === "acceleration");
const showXProjection = computed(() => mode === "position" || mode === "acceleration");
</script>

<template>
  <svg viewBox="0 0 370 300" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle :cx="CX" :cy="CY" :r="R" fill="var(--c-accent)" opacity="0.05" />
    <circle :cx="CX" :cy="CY" :r="R" fill="none" stroke="var(--c-text-dim)" stroke-width="1.7" opacity="0.65" />
    <CourseArrow :from="{ x: 26, y: CY }" :to="{ x: 348, y: CY }" stroke="var(--c-text-dim)" stroke-width="1.5" />
    <text x="354" :y="CY + 6" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="18">x</text>
    <line :x1="CX" :y1="CY" :x2="CX" :y2="CY + R" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.6" />
    <path :d="arcPath" fill="none" stroke="var(--c-accent)" stroke-width="1.8" />
    <text :x="angleLabel.x" :y="angleLabel.y" text-anchor="middle" fill="var(--c-accent)" font-family="KaTeX_Math" font-style="italic" font-size="16">ωt</text>
    <line :x1="CX" :y1="CY" :x2="P.x" :y2="P.y" stroke="var(--c-accent)" stroke-width="2.3" />
    <text
      v-if="mode !== 'acceleration'"
      :x="aLabel.x"
      :y="aLabel.y"
      text-anchor="middle"
      fill="var(--c-accent)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
    >
      A
    </text>
    <g v-if="showXProjection">
      <line
        v-if="mode === 'position'"
        :x1="P.x"
        :y1="P.y"
        :x2="Q.x"
        :y2="Q.y"
        stroke="var(--c-physics)"
        stroke-width="1.7"
        stroke-dasharray="6 5"
        opacity="0.85"
      />
      <line :x1="CX" :y1="CY" :x2="Q.x" :y2="Q.y" stroke="var(--c-physics)" stroke-width="3" />
      <circle :cx="Q.x" :cy="Q.y" r="10" fill="var(--c-physics)" opacity="0.16" />
      <circle :cx="Q.x" :cy="Q.y" r="5.5" fill="var(--c-physics)" />
      <text
        :x="xLabel.x"
        :y="xLabel.y"
        text-anchor="middle"
        fill="var(--c-physics)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        stroke="var(--c-bg)"
        stroke-width="3"
        paint-order="stroke"
      >
        x
      </text>
    </g>
    <g v-if="showVelocity">
      <CourseArrow :from="P" :to="vTip" stroke="var(--c-velocity)" stroke-width="2.9" />
      <line :x1="vxTip.x" :y1="vxTip.y" :x2="vTip.x" :y2="vTip.y" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.75" />
      <CourseArrow :from="P" :to="vxTip" stroke="var(--c-velocity)" stroke-width="2.9" />
      <text
        :x="vLabel.x"
        :y="vLabel.y"
        text-anchor="middle"
        fill="var(--c-velocity)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="18"
        stroke="var(--c-bg)"
        stroke-width="3"
        paint-order="stroke"
      >
        v
      </text>
      <text
        :x="vxLabel.x"
        :y="vxLabel.y"
        text-anchor="middle"
        fill="var(--c-velocity)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        stroke="var(--c-bg)"
        stroke-width="3"
        paint-order="stroke"
      >
        v<tspan font-size="12" dy="4">x</tspan>
      </text>
    </g>
    <g v-if="showAcceleration">
      <line :x1="P.x" :y1="P.y" :x2="Q.x" :y2="Q.y" stroke="var(--c-text-dim)" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.45" />
      <CourseArrow :from="P" :to="aTip" stroke="var(--c-sky)" stroke-width="3" />
      <line :x1="axTip.x" :y1="axTip.y" :x2="aTip.x" :y2="aTip.y" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.75" />
      <CourseArrow :from="P" :to="axTip" stroke="var(--c-sky)" stroke-width="2.9" />
      <text
        :x="accelLabel.x"
        :y="accelLabel.y"
        text-anchor="middle"
        fill="var(--c-sky)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="18"
        stroke="var(--c-bg)"
        stroke-width="3"
        paint-order="stroke"
      >
        a
      </text>
      <text
        :x="axLabel.x"
        :y="axLabel.y"
        text-anchor="middle"
        fill="var(--c-sky)"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="17"
        stroke="var(--c-bg)"
        stroke-width="3"
        paint-order="stroke"
      >
        a<tspan font-size="12" dy="4">x</tspan>
      </text>
    </g>
    <circle :cx="P.x" :cy="P.y" r="9" fill="var(--c-accent)" opacity="0.2" />
    <circle :cx="P.x" :cy="P.y" r="5.5" fill="var(--c-accent)" />
    <text
      :x="pLabel.x"
      :y="pLabel.y"
      text-anchor="middle"
      fill="var(--c-accent)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="17"
      stroke="var(--c-bg)"
      stroke-width="3"
      paint-order="stroke"
    >
      P
    </text>
    <circle :cx="CX" :cy="CY" r="2.6" fill="var(--c-text-dim)" />
    <text :x="CX - 12" :y="CY + 19" text-anchor="middle" fill="var(--c-text-dim)" font-family="KaTeX_Math" font-style="italic" font-size="16">O</text>
  </svg>
</template>
