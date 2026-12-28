<script setup lang="ts">
/**
 * 弯道横截面（外轨高于内轨）—— 6.4 生活中的圆周运动 干净版：倾斜的路基断面（含下方斜线阴影）、两条钢轨（外轨高、内轨低）、平放在轨道上的车厢， 以及路基倾角 θ（水平参考虚线 + 圆弧 + 标注）。 `showForces` 打开后再补上钢轨对火车的支持力 F_N（垂直路面）、重力 G
 * 与二者沿水平方向指向圆心的合力 F_合： 三个力都从车厢的几何中心出发，用虚线补出平行四边形（G + F_N = F_合）。 分步用 visibility 占位（只隐藏不删除），点击出现受力时已画出的内容不会位移。
 *
 * 几何按"局部坐标系"书写：原点在路基顶面上（θ 的顶点），局部 x 沿顶面向右上， 局部 y 垂直于顶面、指向路基内部；静态部分整体放进 `translate(P) rotate(-15)`， 受力与标注用 toPage() 换算成页面坐标，两者严格对齐。
 */
const { showForces = false } = defineProps<{
  /** 点击后出现：G、F_N 与合力 F_合，以及平行四边形虚线 */
  showForces?: boolean;
}>();

/** 路基倾角（示意图取 15°：既看得出高度差，又能把合力画清楚） */
const ANG = (15 * Math.PI) / 180;
const COS = Math.cos(ANG);
const SIN = Math.sin(ANG);
const TAN = Math.tan(ANG);

/** 局部坐标原点（θ 顶点）：路基顶面左端、水平参考虚线与路基的交点 */
const P = { x: 60, y: 234 };

// 局部坐标 → 页面坐标
const toPage = (lx: number, ly: number): { x: number; y: number } => ({
  x: P.x + lx * COS + ly * SIN,
  y: P.y - lx * SIN + ly * COS,
});

/* ── 路基断面与钢轨（局部坐标） ── */
const SLAB = { left: -18, right: 286, thick: 17 };
const RAIL_W = 14;
const RAIL_H = 9;
const INNER_RAIL = 76;
const OUTER_RAIL = 208;

/* ── 车厢（局部坐标）：车厢体、转向架与车轮 ── */
const CAR = { x: 64, y: -126, w: 166, h: 68, r: 11 };
const BOGIE = { x: 74, y: -62, w: 150, h: 30 };
const WHEEL_R = 13;
/** 车轮正好落在各自钢轨顶面上（外轨那侧整体被抬得更高） */
const WHEELS = [
  { x: INNER_RAIL + RAIL_W / 2, y: -22, stroke: "#94a3b8" },
  { x: OUTER_RAIL + RAIL_W / 2, y: -22, stroke: "#cbd5e1" },
];
/** 车厢几何中心（受力都从这里出发） */
const carCenter = toPage(CAR.x + CAR.w / 2, CAR.y + CAR.h / 2);

/* ── 受力：G 竖直向下、F_N 垂直路面、F_合 水平指向圆心，三者构成平行四边形 ── */
/** 重力矢量长度：尖端正好留在路面上方（画进路基里就糊了） */
const G_LEN = 88;
const gTip = { x: carCenter.x, y: carCenter.y + G_LEN };
/** 支持力垂直路面，长度取 G/cosθ，合力才严格水平 */
const nTip = { x: carCenter.x - G_LEN * TAN, y: carCenter.y - G_LEN };
/** 二者合力严格水平、指向圆心 */
const fTip = { x: carCenter.x - G_LEN * TAN, y: carCenter.y };

/* ── 内轨 / 外轨标注：贴在路基断面里、各自钢轨的正下方 ── */
const innerLabel = toPage(INNER_RAIL + RAIL_W / 2, 11);
const outerLabel = toPage(OUTER_RAIL + RAIL_W / 2, 11);

/* ── 倾角 θ：水平参考虚线端点与圆弧 ── */
const THETA_R = 62;
/** 水平参考线端点（从 P 沿水平方向向右） */
const thetaRef = { x: P.x + THETA_R, y: P.y };
/** 圆弧：从沿路基顶面（局部角 0°）转到水平（局部角 15°，即页面上的水平方向） */
const thetaArc = Array.from({ length: 17 }, (_, i) => {
  const phi = (i / 16) * ANG;
  const point = toPage(THETA_R * Math.cos(phi), THETA_R * Math.sin(phi));

  return `${i === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
}).join(" ");
</script>

<template>
  <div>
    <svg viewBox="36 4 312 269" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="弯道横截面：外轨高于内轨，标出倾角与火车受到的力">
      <defs>
        <linearGradient id="banked-slab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--c-neutral-500)" />
          <stop offset="28%" stop-color="var(--c-neutral-700)" />
          <stop offset="100%" stop-color="#131c30" />
        </linearGradient>
        <linearGradient id="banked-ballast" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--c-neutral-300)" stop-opacity="0.34" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" stop-opacity="0.12" />
        </linearGradient>
        <linearGradient id="banked-rail-outer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f8fafc" />
          <stop offset="35%" stop-color="var(--c-neutral-200)" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" />
        </linearGradient>
        <linearGradient id="banked-rail-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--c-neutral-200)" />
          <stop offset="40%" stop-color="var(--c-text-dim)" />
          <stop offset="100%" stop-color="var(--c-neutral-700)" />
        </linearGradient>
        <linearGradient id="banked-bogie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--c-neutral-500)" />
          <stop offset="100%" stop-color="var(--c-neutral-700)" />
        </linearGradient>
        <linearGradient id="banked-car" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7cc4ff" />
          <stop offset="22%" stop-color="var(--c-velocity-light)" />
          <stop offset="62%" stop-color="var(--c-velocity)" />
          <stop offset="100%" stop-color="#1e40af" />
        </linearGradient>
        <linearGradient id="banked-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.95" />
          <stop offset="52%" stop-color="#7dd3fc" stop-opacity="0.72" />
          <stop offset="100%" stop-color="#0c4a6e" stop-opacity="0.85" />
        </linearGradient>
        <linearGradient id="banked-stripe" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.2" />
          <stop offset="30%" stop-color="var(--c-accent-light)" />
          <stop offset="70%" stop-color="var(--c-accent)" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.2" />
        </linearGradient>
        <radialGradient id="banked-wheel" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stop-color="var(--c-neutral-200)" />
          <stop offset="42%" stop-color="var(--c-neutral-500)" />
          <stop offset="100%" stop-color="#0b1220" />
        </radialGradient>
        <radialGradient id="banked-hub" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="55%" stop-color="var(--c-neutral-300)" />
          <stop offset="100%" stop-color="var(--c-neutral-600)" />
        </radialGradient>
      </defs>
      <!-- 路基断面 + 两条钢轨 + 车厢（整体绕原点转 -15°，外轨那一端抬高） -->
      <g :transform="`translate(${P.x} ${P.y}) rotate(-15)`">
        <!-- 路基：渐变混凝土 + 顶面高光 + 枕木底纹与斜线阴影 -->
        <rect :x="SLAB.left" y="0" :width="SLAB.right - SLAB.left" :height="SLAB.thick" fill="url(#banked-slab)" />
        <rect :x="SLAB.left" y="0" :width="SLAB.right - SLAB.left" height="4.2" fill="url(#banked-ballast)" />
        <line :x1="SLAB.left" y1="1.1" :x2="SLAB.right" y2="1.1" stroke="#ffffff" stroke-width="0.9" opacity="0.3" />
        <g stroke="var(--c-neutral-500)" stroke-width="2.6" stroke-linecap="round" opacity="0.5">
          <line v-for="tx in 14" :key="tx" :x1="SLAB.left + 12 + (tx - 1) * 21" y1="5.2" :x2="SLAB.left + 12 + (tx - 1) * 21" y2="12.6" />
        </g>
        <SurfaceHatch
          :from="{ x: SLAB.left, y: SLAB.thick }"
          :to="{ x: SLAB.right, y: SLAB.thick }"
          side="below"
          :thickness="13"
          :gap="20"
          color="rgba(148,163,184,0.55)"
          :line-width="1.6"
          :hatch-width="1.1"
        />
        <!-- 内轨（低）与外轨（高）：金属断面渐变 + 轨顶镜面亮线 -->
        <rect :x="INNER_RAIL - 2" y="0" :width="RAIL_W + 4" height="3" rx="1" fill="#020617" opacity="0.5" />
        <rect :x="INNER_RAIL" :y="-RAIL_H" :width="RAIL_W" :height="RAIL_H" rx="1.6" fill="url(#banked-rail-inner)" />
        <rect :x="INNER_RAIL" :y="-RAIL_H" :width="RAIL_W" height="2.4" rx="1.2" fill="var(--c-neutral-200)" opacity="0.92" />
        <rect :x="OUTER_RAIL - 2" y="0" :width="RAIL_W + 4" height="3" rx="1" fill="#020617" opacity="0.5" />
        <rect :x="OUTER_RAIL" :y="-RAIL_H" :width="RAIL_W" :height="RAIL_H" rx="1.6" fill="url(#banked-rail-outer)" />
        <rect :x="OUTER_RAIL" :y="-RAIL_H" :width="RAIL_W" height="2.6" rx="1.2" fill="#ffffff" opacity="0.95" />
        <!-- 车厢投影、车轮（金属轮毂/辐条）、转向架 -->
        <rect :x="CAR.x + 4" :y="CAR.y + CAR.h - 2" :width="CAR.w - 8" height="9" rx="4.5" fill="#020617" opacity="0.4" />
        <g v-for="wheel in WHEELS" :key="wheel.x">
          <circle :cx="wheel.x" :cy="wheel.y" :r="WHEEL_R + 2.4" :fill="wheel.stroke" opacity="0.2" />
          <circle :cx="wheel.x" :cy="wheel.y" :r="WHEEL_R" fill="url(#banked-wheel)" :stroke="wheel.stroke" stroke-width="1.8" />
          <circle :cx="wheel.x" :cy="wheel.y" r="8.2" fill="none" stroke="#e2e8f0" stroke-width="1.2" opacity="0.7" />
          <g stroke="#cbd5e1" stroke-width="1" opacity="0.6">
            <line :x1="wheel.x - 7.4" :y1="wheel.y" :x2="wheel.x + 7.4" :y2="wheel.y" />
            <line :x1="wheel.x" :y1="wheel.y - 7.4" :x2="wheel.x" :y2="wheel.y + 7.4" />
            <line :x1="wheel.x - 5.2" :y1="wheel.y - 5.2" :x2="wheel.x + 5.2" :y2="wheel.y + 5.2" />
            <line :x1="wheel.x - 5.2" :y1="wheel.y + 5.2" :x2="wheel.x + 5.2" :y2="wheel.y - 5.2" />
          </g>
          <circle :cx="wheel.x" :cy="wheel.y" r="4" fill="url(#banked-hub)" stroke="#e2e8f0" stroke-width="0.8" />
          <circle :cx="wheel.x - 1.2" :cy="wheel.y - 1.4" r="1.2" fill="#ffffff" opacity="0.8" />
        </g>
        <rect :x="BOGIE.x" :y="BOGIE.y" :width="BOGIE.w" :height="BOGIE.h" rx="5" fill="url(#banked-bogie)" stroke="var(--c-neutral-500)" stroke-width="1.3" />
        <line
          :x1="BOGIE.x + 8"
          :y1="BOGIE.y + 3"
          :x2="BOGIE.x + BOGIE.w - 8"
          :y2="BOGIE.y + 3"
          stroke="#ffffff"
          stroke-width="1.2"
          opacity="0.35"
          stroke-linecap="round"
        />
        <g fill="var(--c-neutral-700)" stroke="var(--c-neutral-300)" stroke-width="0.9" opacity="0.8">
          <circle :cx="BOGIE.x + 18" :cy="BOGIE.y + 15" r="5.5" />
          <circle :cx="BOGIE.x + BOGIE.w - 18" :cy="BOGIE.y + 15" r="5.5" />
        </g>
        <!-- 车厢体：金属蓝径向高光渐变 + 顶/底高光 + 车窗 + 金色腰带 + 车灯 -->
        <rect :x="CAR.x" :y="CAR.y" :width="CAR.w" :height="CAR.h" :rx="CAR.r" fill="url(#banked-car)" stroke="var(--c-velocity-light)" stroke-width="2.6" />
        <rect :x="CAR.x + 5" :y="CAR.y + 4" :width="CAR.w - 10" height="8" rx="4" fill="#ffffff" opacity="0.24" />
        <line
          :x1="CAR.x + 14"
          :y1="CAR.y + 6.4"
          :x2="CAR.x + CAR.w - 30"
          :y2="CAR.y + 6.4"
          stroke="#ffffff"
          stroke-width="1.6"
          opacity="0.55"
          stroke-linecap="round"
        />
        <g fill="url(#banked-window)" stroke="#e0f2fe" stroke-width="0.9" stroke-opacity="0.55">
          <rect v-for="wx in 4" :key="wx" :x="CAR.x + 14 + (wx - 1) * 36" :y="CAR.y + 16" width="27" :height="CAR.h * 0.39" rx="6" />
        </g>
        <g stroke="#ffffff" stroke-width="1.1" opacity="0.38" stroke-linecap="round">
          <line v-for="wx in 4" :key="`g${wx}`" :x1="CAR.x + 19 + (wx - 1) * 36" :y1="CAR.y + 21" :x2="CAR.x + 29 + (wx - 1) * 36" :y2="CAR.y + 37" />
        </g>
        <rect :x="CAR.x + 7" :y="CAR.y + CAR.h - 17" :width="CAR.w - 14" height="4.6" rx="2.3" fill="url(#banked-stripe)" opacity="0.92" />
        <rect :x="CAR.x + 7" :y="CAR.y + CAR.h - 8.5" :width="CAR.w - 14" height="3" rx="1.5" fill="#0b1220" opacity="0.42" />
        <circle :cx="CAR.x + CAR.w - 9" :cy="CAR.y + CAR.h - 15" r="4.4" fill="#fde68a" stroke="#f59e0b" stroke-width="0.8" />
        <circle :cx="CAR.x + CAR.w - 11" :cy="CAR.y + CAR.h - 15" r="1.9" fill="#fffbeb" />
      </g>
      <!-- 倾角 θ：水平参考虚线 + 金色角弧柔光 + 主弧 + 标注 -->
      <line :x1="P.x" :y1="P.y" :x2="thetaRef.x" :y2="thetaRef.y" stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-dasharray="7 6" opacity="0.75" />
      <path :d="thetaArc" fill="none" stroke="var(--c-accent)" stroke-width="8" opacity="0.16" />
      <path :d="thetaArc" fill="none" stroke="var(--c-accent-light)" stroke-width="2.4" />
      <text
        x="112"
        y="228"
        text-anchor="middle"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="22"
        fill="var(--c-accent)"
        stroke="#0b1020"
        stroke-width="4"
        paint-order="stroke"
      >
        θ
      </text>
      <!-- 钢轨标注 -->
      <text :x="innerLabel.x" :y="innerLabel.y" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">内轨</text>
      <text :x="outerLabel.x" :y="outerLabel.y" text-anchor="middle" font-size="16" fill="var(--c-neutral-300)">外轨</text>
      <g :class="{ 'turn-hidden': !showForces }">
        <!-- 平行四边形虚线：G 与 F_N 合成 F_合 -->
        <line
          :x1="gTip.x"
          :y1="gTip.y"
          :x2="fTip.x"
          :y2="fTip.y"
          stroke="color-mix(in srgb, var(--c-text-dim) 60%, transparent)"
          stroke-width="1.4"
          stroke-dasharray="7 6"
        />
        <line
          :x1="nTip.x"
          :y1="nTip.y"
          :x2="fTip.x"
          :y2="fTip.y"
          stroke="color-mix(in srgb, var(--c-text-dim) 60%, transparent)"
          stroke-width="1.4"
          stroke-dasharray="7 6"
        />
        <!-- 三个力都从车厢几何中心出发 -->
        <CourseArrow :from="carCenter" :to="gTip" stroke="var(--c-force)" :stroke-width="3.6" />
        <CourseArrow :from="carCenter" :to="nTip" stroke="var(--c-physics)" :stroke-width="3.6" />
        <CourseArrow :from="carCenter" :to="fTip" stroke="var(--c-accent)" :stroke-width="4.2" />
        <text
          :x="gTip.x + 12"
          :y="gTip.y - 3"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="22"
          fill="var(--c-force)"
          stroke="#0b1020"
          stroke-width="4"
          paint-order="stroke"
        >
          G
        </text>
        <text
          :x="nTip.x + 12"
          :y="nTip.y + 8"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="22"
          fill="var(--c-physics)"
          stroke="#0b1020"
          stroke-width="4"
          paint-order="stroke"
        >
          F
          <tspan font-family="KaTeX_Main" font-style="normal" font-size="15" dy="4">N</tspan>
        </text>
        <text
          :x="fTip.x - 10"
          :y="fTip.y + 8"
          text-anchor="end"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="22"
          fill="var(--c-accent)"
          stroke="#0b1020"
          stroke-width="4"
          paint-order="stroke"
        >
          F
          <tspan font-family="KaTeX_Main" font-style="normal" font-size="15" dy="4">合</tspan>
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.turn-hidden {
  visibility: hidden;
}
</style>
