<!--
  第 7 页例题（圆锥摆）：小球在水平面内做匀速圆周运动，细绳沿圆锥面旋转，绳与竖直方向的夹角为 θ。
  常显：悬点 O、细绳、小球、竖直轴虚线、圆周轨迹（椭圆）、夹角 θ 与绳长 l。
  分步：show-forces 出 mg / F_T / F_n 三个力（都从小球球心出发，F_n 是 mg 与 F_T 的合力，用两条虚线闭合成矩形）；
  show-radius 出半径 r（由圆心 C 向左画到圆周）。
-->
<script setup lang="ts">
const { showForces = false, showRadius = false } = defineProps<{
  showForces?: boolean;
  showRadius?: boolean;
}>();

const rad = (d: number): number => (d * Math.PI) / 180;

/** 绳与竖直方向的夹角 */
const TH = 40;
const S = Math.sin(rad(TH));
const CS = Math.cos(rad(TH));

/** 悬点（细绳上端） */
const O = { x: 140, y: 34 };
/** 绳长（viewBox 用户单位） */
const L = 200;
/** 小球：圆周的最右端 */
const B = { x: O.x + L * S, y: O.y + L * CS };
/** 圆心 C：与小球等高、落在竖直轴上 */
const C = { x: O.x, y: B.y };
/** 圆周半径 r = l·sinθ */
const R = L * S;
/** 椭圆短半轴（透视压扁约 0.28·R，有立体感但不夸张） */
const RY = 36;

/** 竖直轴虚线：画到椭圆下方一点 */
const axisEnd = C.y + 49;

/** θ 的圆弧：绕悬点从竖直轴转到细绳（屏幕上逆时针，sweep-flag = 0） */
const R_ARC = 56;
const arcEnd = { x: O.x + R_ARC * S, y: O.y + R_ARC * CS };
const thetaArc = `M ${O.x} ${O.y + R_ARC} A ${R_ARC} ${R_ARC} 0 0 0 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)}`;

/** θ 标注：沿角平分线方向放在弧线外侧，贴近弧线 */
const thetaLabel = { x: O.x + 86 * Math.sin(rad(TH / 2)), y: O.y + 86 * Math.cos(rad(TH / 2)) };

/** L 标注：绳中点向绳的外侧（右上方）偏移，避免压绳 */
const ropeMid = { x: O.x + (L / 2) * S, y: O.y + (L / 2) * CS };
const lLabel = { x: ropeMid.x + 18 * CS, y: ropeMid.y - 18 * S };

/** 三个力都从小球球心出发，长度按真实比例：F_T = mg/cosθ、F_n = mg·tanθ */
const MG_LEN = 64;
const FT_LEN = MG_LEN / CS;
const FN_LEN = MG_LEN * Math.tan(rad(TH));
const mgTip = { x: B.x, y: B.y + MG_LEN };
const ftTip = { x: B.x - FT_LEN * S, y: B.y - FT_LEN * CS };
/** F_n 是 mg 与 F_T 的合力：箭头沿半径方向指向圆心 C，长度 = mg·tanθ */
const fnTip = { x: B.x - FN_LEN, y: B.y };
/** Mg 标注：重力箭头右侧 */
const mgLabel = { x: B.x + 12, y: B.y + 51 };
/** F_T 标注：沿绳往悬点方向再外移一段，避开 F_n 与平行四边形虚线 */
const ftMid = { x: B.x - (FT_LEN / 2) * S, y: B.y - (FT_LEN / 2) * CS };
const ftLabel = { x: ftMid.x + 30 * CS - 18 * S, y: ftMid.y - 30 * S - 18 * CS };
/** F_n 标注：放在水平箭头上方（上方已避开椭圆上缘），与箭头留出光晕余量 */
const fnLabel = { x: B.x - FN_LEN / 2, y: B.y - 30 };

/** 半径 r：由圆心向左画到圆周（与水平力箭头相反一侧，互不遮挡） */
const rLabel = { x: (C.x + (C.x - R)) / 2, y: C.y - 10 };
</script>

<template>
  <svg
    viewBox="4 24 314 232"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; max-width: 21rem; margin: 0 auto"
    role="img"
    aria-label="圆锥摆：小球在水平面内做圆周运动，绳与竖直方向的夹角为 θ"
  >
    <defs>
      <radialGradient id="cp63Disc" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-physics)" stop-opacity="0.12" />
        <stop offset="70%" stop-color="var(--c-physics)" stop-opacity="0.045" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.09" />
      </radialGradient>
      <linearGradient id="cp63String" x1="140" y1="34" x2="269" y2="187" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-200)" />
        <stop offset="58%" stop-color="var(--c-neutral-200)" />
        <stop offset="100%" stop-color="var(--c-velocity-light)" />
      </linearGradient>
      <radialGradient id="cp63Bob" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="42%" stop-color="var(--c-accent-light)" />
        <stop offset="82%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </radialGradient>
      <radialGradient id="cp63Halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.4" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 水平面圆周：冷蓝/紫渐染盘面 + 柔光椭圆轨迹 -->
    <ellipse :cx="C.x" :cy="C.y" :rx="R" :ry="RY" fill="url(#cp63Disc)" />
    <line :x1="O.x" :y1="O.y" :x2="O.x" :y2="axisEnd" stroke="var(--c-neutral-300)" stroke-width="2.2" stroke-dasharray="7 6" opacity="0.7" />
    <ellipse :cx="C.x" :cy="C.y" :rx="R" :ry="RY" fill="none" stroke="var(--c-physics)" stroke-width="11" opacity="0.1" />
    <ellipse :cx="C.x" :cy="C.y" :rx="R" :ry="RY" fill="none" stroke="var(--c-velocity-light)" stroke-width="3.2" stroke-dasharray="9 8" opacity="0.82" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="var(--c-velocity)" stroke-width="9" opacity="0.12" stroke-linecap="round" />
    <line :x1="O.x" :y1="O.y" :x2="B.x" :y2="B.y" stroke="url(#cp63String)" stroke-width="2.8" stroke-linecap="round" />
    <line x1="142" y1="36" x2="266.8" y2="184.5" stroke="#ffffff" stroke-width="0.9" opacity="0.42" stroke-linecap="round" />
    <path :d="thetaArc" fill="none" stroke="var(--c-accent)" stroke-width="8" opacity="0.16" stroke-linecap="round" />
    <path :d="thetaArc" fill="none" stroke="var(--c-accent-light)" stroke-width="2.6" stroke-linecap="round" />
    <text
      :x="thetaLabel.x"
      :y="thetaLabel.y"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-accent-light)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      θ
    </text>
    <text
      :x="lLabel.x"
      :y="lLabel.y"
      text-anchor="start"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-neutral-200)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      l
    </text>
    <g v-if="showRadius">
      <line :x1="C.x" :y1="C.y" :x2="C.x - R" :y2="C.y" stroke="var(--c-accent-light)" stroke-width="2.6" />
      <text
        :x="rLabel.x"
        :y="rLabel.y"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="26"
        fill="var(--c-accent-light)"
        stroke="var(--c-bg-soft)"
        stroke-width="4"
        paint-order="stroke"
      >
        r
      </text>
    </g>
    <g v-if="showForces">
      <line :x1="ftTip.x" :y1="ftTip.y" :x2="fnTip.x" :y2="fnTip.y" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.55" />
      <line :x1="mgTip.x" :y1="mgTip.y" :x2="fnTip.x" :y2="fnTip.y" stroke="var(--c-text-dim)" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.55" />
      <CourseArrow :from="B" :to="mgTip" stroke="var(--c-force)" :stroke-width="3.6" />
      <CourseArrow :from="B" :to="ftTip" stroke="var(--c-velocity)" :stroke-width="3.6" />
      <CourseArrow :from="B" :to="fnTip" stroke="var(--c-physics)" :stroke-width="3.6" />
      <text
        :x="mgLabel.x"
        :y="mgLabel.y"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="22"
        fill="var(--c-force)"
        stroke="var(--c-bg-soft)"
        stroke-width="4"
        paint-order="stroke"
      >
        mg
      </text>
      <text
        :x="ftLabel.x"
        :y="ftLabel.y"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="26"
        fill="var(--c-velocity)"
        stroke="var(--c-bg-soft)"
        stroke-width="4"
        paint-order="stroke"
      >
        F
        <tspan font-family="KaTeX_Main" font-style="normal" font-size="16" dy="6">T</tspan>
      </text>
      <text
        :x="fnLabel.x"
        :y="fnLabel.y"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="26"
        fill="var(--c-physics)"
        stroke="var(--c-bg-soft)"
        stroke-width="4"
        paint-order="stroke"
      >
        F
        <tspan font-family="KaTeX_Main" font-style="normal" font-size="16" dy="6">n</tspan>
      </text>
    </g>
    <!-- 悬点套环、圆心亮点、立体摆球（保留原 21 单位外圈） -->
    <circle :cx="O.x" :cy="O.y" r="10" fill="var(--c-accent)" opacity="0.2" />
    <circle :cx="O.x" :cy="O.y" r="5.5" fill="var(--c-bg-soft)" stroke="var(--c-neutral-200)" stroke-width="1.4" />
    <circle :cx="O.x" :cy="O.y" r="2.2" fill="var(--c-neutral-100)" />
    <circle :cx="C.x" :cy="C.y" r="9" fill="var(--c-velocity)" opacity="0.2" />
    <circle :cx="C.x" :cy="C.y" r="4" fill="var(--c-bg-soft)" stroke="var(--c-velocity-light)" stroke-width="1.4" />
    <circle :cx="C.x" :cy="C.y" r="1.8" fill="var(--c-velocity-light)" />
    <circle :cx="B.x" :cy="B.y" r="27" fill="url(#cp63Halo)" />
    <circle :cx="B.x" :cy="B.y" r="14" fill="none" stroke="var(--c-accent)" stroke-width="2.5" opacity="0.34" />
    <circle :cx="B.x" :cy="B.y" r="10.5" fill="url(#cp63Bob)" stroke="var(--c-accent-light)" stroke-width="1.2" />
    <ellipse :cx="B.x - 3.6" :cy="B.y - 4" rx="3.4" ry="2.2" fill="#ffffff" opacity="0.72" transform="rotate(-25 265.4 183)" />
  </svg>
</template>
