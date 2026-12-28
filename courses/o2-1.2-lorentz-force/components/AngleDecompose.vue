<!--
  一般式推导图（"如果 v 与 B 不垂直"页）
  —— 仿教材图 1.2-5：速度 v 与磁场 B 成夹角 θ 时，把 B 分解为
     B∥ = B cosθ（沿 v 方向，不产生力）与 B⊥ = B sinθ（垂直 v，产生力）。
  意图：用"只有垂直于 v 的磁场分量产生洛伦兹力"推出一般式 F = qvB sinθ。
  几何约定（旧版踩过的坑）：θ 弧必须**以 O 为圆心**、两端正好落在 v 与 B 两条射线上，
  半径 r = 78 → 起点 (O.x+78, O.y)、终点 (O.x+78cosθ, O.y−78sinθ)（θ = 50°）。
  标注走 ChartLabel（真 KaTeX，能画 \perp / \parallel），容器与 SVG 宽高比严格一致。
  待细化方向：θ 角可拖拽改变、分量虚线出现动画。
-->
<script setup>
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
// O = (120, 320)，θ = 50°，B 长 200 → B 端点 (248.6, 166.8)
const OX = 120;
const OY = 320;
const THETA = (50 * Math.PI) / 180;
const R = 78;
const arcStart = { x: OX + R, y: OY };
const arcEnd = { x: OX + R * Math.cos(THETA), y: OY - R * Math.sin(THETA) };
const arc = `M ${arcStart.x.toFixed(1)} ${arcStart.y} A ${R} ${R} 0 0 0 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)}`;
/** 角扇区填充：同样以 O 为圆心、半径 R，夹在 v 与 B 之间 */
const sector = `M ${OX} ${OY} L ${arcStart.x} ${arcStart.y} A ${R} ${R} 0 0 0 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)} Z`;
/**
 * 图内标注走 ChartLabel，位置按 viewBox(520×400) 换算成百分比
 *
 * @param x - 用户单位横坐标
 * @param y - 用户单位纵坐标
 * @returns 换算后的百分比坐标
 */
const pct = (x, y) => ({ x: (x / 520) * 100, y: (y / 400) * 100 });
const labelBPerp = pct(262, 244);
const labelBPar = pct(186, 332);
const labelTheta = pct(206, 280);
</script>

<template>
  <div class="relative w-full">
    <svg
      viewBox="0 0 520 400"
      xmlns="http://www.w3.org/2000/svg"
      class="w-full ad-vec"
      role="img"
      aria-label="磁场与速度成夹角时的正交分解"
    >
      <defs>
        <radialGradient :id="`ad-${uid}-bg`" cx="30%" cy="78%" r="85%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.11" />
          <stop offset="46%" stop-color="var(--c-velocity)" stop-opacity="0.06" />
          <stop offset="100%" stop-color="var(--c-bg-soft)" stop-opacity="0.6" />
        </radialGradient>
        <radialGradient :id="`ad-${uid}-node`" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-neutral-50)" stop-opacity="0.95" />
          <stop offset="42%" stop-color="var(--c-accent)" stop-opacity="0.38" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
        </radialGradient>
        <linearGradient :id="`ad-${uid}-sector`" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.3" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.42" />
        </linearGradient>
        <linearGradient :id="`ad-${uid}-dash`" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.85" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.45" />
        </linearGradient>
        <pattern :id="`ad-${uid}-grid`" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M 26 0 L 0 0 0 26" fill="none" stroke="var(--c-border)" stroke-width="0.8" />
        </pattern>
        <filter
          :id="`ad-${uid}-blue`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="520"
          height="400"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3.4"
            flood-color="var(--c-velocity)"
            flood-opacity="0.55"
          />
        </filter>
        <filter
          :id="`ad-${uid}-gold`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="520"
          height="400"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="3.4"
            flood-color="var(--c-accent)"
            flood-opacity="0.55"
          />
        </filter>
      </defs>
      <rect
        x="8"
        y="8"
        width="504"
        height="384"
        rx="22"
        fill="var(--c-bg-soft)"
        fill-opacity="0.5"
      />
      <rect
        x="12"
        y="12"
        width="496"
        height="376"
        rx="19"
        :fill="`url(#ad-${uid}-bg)`"
        stroke="var(--c-border)"
        stroke-width="1.2"
      />
      <rect
        x="16"
        y="16"
        width="488"
        height="368"
        rx="16"
        :fill="`url(#ad-${uid}-grid)`"
        opacity="0.4"
      />
      <circle
        cx="120"
        cy="320"
        r="190"
        fill="none"
        stroke="var(--c-border)"
        stroke-width="1"
        stroke-dasharray="3 9"
        opacity="0.55"
      />
      <circle
        cx="120"
        cy="320"
        r="130"
        fill="none"
        stroke="var(--c-border)"
        stroke-width="1"
        stroke-dasharray="3 9"
        opacity="0.5"
      />
      <path :d="sector" :fill="`url(#ad-${uid}-sector)`" />
      <line
        x1="128"
        y1="320"
        x2="448"
        y2="320"
        stroke="var(--c-velocity)"
        stroke-opacity="0.16"
        stroke-width="16"
        stroke-linecap="round"
      />
      <line
        x1="124"
        y1="314"
        x2="246"
        y2="170"
        stroke="var(--c-accent)"
        stroke-opacity="0.14"
        stroke-width="16"
        stroke-linecap="round"
      />
      <g :filter="`url(#ad-${uid}-blue)`">
        <CourseArrow
          :from="{ x: 120, y: 320 }"
          :to="{ x: 452, y: 320 }"
          stroke="var(--c-velocity)"
          stroke-width="5"
        />
      </g>
      <g :filter="`url(#ad-${uid}-gold)`">
        <CourseArrow
          :from="{ x: 120, y: 320 }"
          :to="{ x: 249, y: 167 }"
          stroke="var(--c-accent)"
          stroke-width="5"
        />
      </g>
      <CourseArrow
        :from="{ x: 120, y: 320 }"
        :to="{ x: 249, y: 320 }"
        stroke="var(--c-accent)"
        stroke-width="3.4"
        stroke-dasharray="9 6"
        style="opacity: 0.85"
      />
      <CourseArrow
        :from="{ x: 249, y: 320 }"
        :to="{ x: 249, y: 167 }"
        stroke="var(--c-accent)"
        stroke-width="3.4"
        stroke-dasharray="9 6"
        style="opacity: 0.85"
      />
      <path
        d="M 239 320 L 239 310 L 249 310"
        fill="none"
        stroke="color-mix(in srgb, var(--c-accent) 75%, transparent)"
        stroke-width="1.6"
      />
      <path
        :d="arc"
        fill="none"
        stroke="var(--c-neutral-50)"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <circle cx="120" cy="320" r="30" :fill="`url(#ad-${uid}-node)`" opacity="0.55" />
      <circle
        class="ad-vec-pulse"
        cx="120"
        cy="320"
        r="13"
        fill="none"
        stroke="var(--c-neutral-50)"
        stroke-opacity="0.45"
        stroke-width="1.4"
      />
      <circle cx="120" cy="320" r="4.8" fill="var(--c-neutral-200)" />
      <text
        x="242"
        y="152"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="26"
        fill="var(--c-accent)"
      >
        B
      </text>
      <text
        x="464"
        y="330"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="26"
        fill="var(--c-velocity)"
      >
        v
      </text>
      <text
        x="104"
        y="352"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="24"
        fill="var(--c-neutral-200)"
      >
        O
      </text>
    </svg>
    <ChartLabel
      :x-percent="labelBPerp.x"
      :y-percent="labelBPerp.y"
      anchor="right"
      :parts="[{ tex: 'B_{\\perp} = B\\sin\\theta' }]"
      color="#2dd4bf"
      :size="19"
      halo
    />
    <ChartLabel
      :x-percent="labelBPar.x"
      :y-percent="labelBPar.y"
      anchor="bottom-right"
      :parts="[{ tex: 'B_{\\parallel} = B\\cos\\theta' }]"
      color="#e2a846"
      :size="19"
      halo
    />
    <ChartLabel
      :x-percent="labelTheta.x"
      :y-percent="labelTheta.y"
      :parts="[{ tex: '\\theta' }]"
      color="#f8fafc"
      :size="20"
      halo
    />
  </div>
</template>

<style scoped>
.ad-vec-pulse {
  transform-origin: center;
  transform-box: fill-box;
  animation: ad-vec-pulse 2.2s ease-out infinite;
}

@keyframes ad-vec-pulse {
  0% {
    opacity: 0.7;
    transform: scale(0.72);
  }

  100% {
    opacity: 0;
    transform: scale(1.9);
  }
}
</style>
