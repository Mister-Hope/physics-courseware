<script setup lang="ts">
import { useId } from "vue";

/**
 * 汽车通过凹形路面最低点 —— 6.4 生活中的圆周运动 干净版只画凹形路面与最低点的汽车；`showForces` 打开后再补上重力 G、 支持力 F_N（明显比 G 长）与合力 F合（= F_N − G，竖直向上、与 F_N 同向）与半径 r 辅助虚线。 分步用 visibility
 * 占位（只隐藏不删除），点击时已画出的内容不会位移。
 */
const { showForces = false } = defineProps<{
  /** 点击后出现：G、F_N、F合 与半径 r 的辅助虚线 */
  showForces?: boolean;
}>();

/* ── 凹形路面：圆心在路面上方，谷底（最低点）在 (230, 216) ── */
const R = 196;
const O = { x: 230, y: 20 };
/** 圆弧半张角（度）：只画谷底附近这段圆弧，两侧再用**切线**平缓延伸到画布边缘 */
const HALF = 20;
/** 路面厚度（把路面线整体下移这么多，围出一条有厚度的路面） */
const SLAB = 11;
const VIEW_W = 460;
const VIEW_H = 300;

/** 圆弧的起止点（谷底居中、左右对称） */
const halfAngle = (HALF * Math.PI) / 180;
const arcStart = { x: O.x - R * Math.sin(halfAngle), y: O.y + R * Math.cos(halfAngle) };
const arcEnd = { x: O.x + R * Math.sin(halfAngle), y: O.y + R * Math.cos(halfAngle) };

/** 圆弧内除去两端点的中间点（两端点直接与切线相接，切线连续 = 看不出接缝） */
const arcPoints = Array.from({ length: 39 }, (_, i) => {
  const deg = -HALF + (2 * HALF * (i + 1)) / 40;
  const a = (deg * Math.PI) / 180;

  return { x: O.x + R * Math.sin(a), y: O.y + R * Math.cos(a) };
});

/** 切线斜率（路面两侧：每向右 1 单位下降这么多） */
const slope = Math.tan(halfAngle);
/** 路面的完整走向：左侧切线 → 圆弧 → 右侧切线，两端正好落在画布左右边界 */
const surfacePts = [{ x: 0, y: arcStart.y - slope * arcStart.x }, ...arcPoints, { x: VIEW_W, y: arcEnd.y - slope * (VIEW_W - arcEnd.x) }];

const toPath = (pts: { x: number; y: number }[]): string => pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

/** 路面线 */
const surfacePath = toPath(surfacePts);
/** 路面向下平移 SLAB 后反向接回，围成"有厚度"的路面板 */
const slabPath = toPath([...surfacePts].reverse().map((p) => ({ x: p.x, y: p.y + SLAB })));
const roadBandPath = `${surfacePath} ${slabPath.replace(/^M/u, "L")} Z`;
/** 路面以下的土体：一路围到画布底边，用渐隐填充当阴影 */
const groundPath = `${surfacePath} L ${VIEW_W} ${VIEW_H} L 0 ${VIEW_H} Z`;

// 路面（圆弧段）在横坐标 x 处的高度——两个车轮正好贴在路面上
const surfaceY = (x: number): number => O.y + Math.sqrt(R * R - (x - O.x) ** 2);

/* ── 汽车：车轮贴路面、车身压在轮子上，整车对称于谷底竖线 ── */
const WHEEL_R = 12;
const wheelY = surfaceY(196) - WHEEL_R;
const bodyTop = wheelY - 33;
const bodyBottom = wheelY - 5;
const cabinTop = bodyTop - 21;
/** 受力起点：汽车的几何中心 */
const carCenter = { x: 230, y: (bodyTop + bodyBottom) / 2 };

/* ── 三力都从几何中心出发：F_N（向上，长）− G（向下，短）= F合（向上） ── */
const G_LEN = 58;
const FN_LEN = 100;
const gTip = { x: carCenter.x, y: carCenter.y + G_LEN };
const nTip = { x: carCenter.x, y: carCenter.y - FN_LEN };
/** 合力与 F_N 同向（竖直向上）：为不与 F_N 线段重叠，整条平移到右侧，用水平虚线对齐中心高度 */
const F_X = 300;
const fTip = { x: F_X, y: carCenter.y - (FN_LEN - G_LEN) };

/** 半径辅助虚线：从圆心竖直向下指向谷底，画到 F_N 箭头尖端之上（不与箭头叠在一起） */
const radiusDash = { y1: O.y + 6, y2: nTip.y - 20 };

const groundGradientId = `concave-ground-${useId()}`;
</script>

<template>
  <div>
    <svg
      :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="汽车通过凹形路面最低点：重力竖直向下，支持力竖直向上且大于重力，合力竖直向上"
    >
      <defs>
        <linearGradient :id="groundGradientId" x1="0" y1="130" x2="0" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="color-mix(in srgb, var(--c-text-dim) 18%, transparent)" />
          <stop offset="1" stop-color="color-mix(in srgb, var(--c-text-dim) 2%, transparent)" />
        </linearGradient>
        <linearGradient id="concave-roadBand" x1="0" y1="180" x2="0" y2="270" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-600)" />
          <stop offset="38%" stop-color="var(--c-neutral-700)" />
          <stop offset="100%" stop-color="#111827" />
        </linearGradient>
        <linearGradient id="concave-surface" x1="0" y1="0" x2="460" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-500)" />
          <stop offset="34%" stop-color="var(--c-neutral-300)" />
          <stop offset="50%" stop-color="#f8fafc" />
          <stop offset="66%" stop-color="var(--c-neutral-300)" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" />
        </linearGradient>
        <linearGradient id="concave-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#93c5fd" />
          <stop offset="24%" stop-color="var(--c-velocity-light)" />
          <stop offset="62%" stop-color="var(--c-velocity)" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
        <linearGradient id="concave-roof" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#1d4ed8" />
          <stop offset="32%" stop-color="var(--c-velocity)" />
          <stop offset="66%" stop-color="var(--c-velocity-light)" />
          <stop offset="100%" stop-color="var(--c-velocity)" />
        </linearGradient>
        <linearGradient id="concave-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#e0f2fe" />
          <stop offset="48%" stop-color="#7dd3fc" />
          <stop offset="100%" stop-color="#0c4a6e" />
        </linearGradient>
        <radialGradient id="concave-tire" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stop-color="var(--c-neutral-200)" />
          <stop offset="46%" stop-color="var(--c-neutral-500)" />
          <stop offset="100%" stop-color="#0b1220" />
        </radialGradient>
        <radialGradient id="concave-rim" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="60%" stop-color="var(--c-neutral-300)" />
          <stop offset="100%" stop-color="var(--c-neutral-600)" />
        </radialGradient>
      </defs>
      <!-- 路面：土体渐隐 + 有厚度的路面板（金属灰蓝渐变）+ 顶面高光/反光车道虚线 -->
      <path :d="groundPath" :fill="`url(#${groundGradientId})`" />
      <path :d="roadBandPath" fill="url(#concave-roadBand)" />
      <path :d="surfacePath" fill="none" stroke="var(--c-velocity)" stroke-width="15" opacity="0.07" stroke-linecap="round" stroke-linejoin="round" />
      <path :d="surfacePath" fill="none" stroke="url(#concave-surface)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
      <path
        :d="surfacePath"
        transform="translate(0 7.2)"
        fill="none"
        stroke="var(--c-accent-light)"
        stroke-width="1.6"
        stroke-dasharray="11 11"
        opacity="0.58"
        stroke-linecap="round"
      />
      <path :d="surfacePath" transform="translate(0 10.6)" fill="none" stroke="var(--c-neutral-500)" stroke-width="0.9" opacity="0.35" />
      <!-- 汽车：停在谷底，车轮贴在路面上 -->
      <g>
        <ellipse cx="230" :cy="wheelY + WHEEL_R + 1" rx="49" ry="3.4" fill="#020617" opacity="0.4" />
        <!-- 车身：金属蓝渐变 + 上缘高光/下缘暗影 + 灯与门线 -->
        <rect x="182" :y="bodyTop" width="96" :height="bodyBottom - bodyTop" rx="9" fill="url(#concave-body)" stroke="#bfdbfe" stroke-width="2.4" />
        <line x1="192" :y1="bodyTop + 3.4" x2="268" :y2="bodyTop + 3.4" stroke="#ffffff" stroke-width="1.4" opacity="0.6" stroke-linecap="round" />
        <line x1="186" :y1="bodyBottom - 3.2" x2="274" :y2="bodyBottom - 3.2" stroke="#0b1220" stroke-width="1.6" opacity="0.35" stroke-linecap="round" />
        <line x1="230" :y1="bodyTop + 3" x2="230" :y2="bodyBottom - 3" stroke="#0b1220" stroke-width="1.1" opacity="0.35" />
        <rect x="184" y="bodyTop+7" width="6" height="4" rx="2" fill="#fde68a" stroke="#f59e0b" stroke-width="0.7" />
        <rect x="270" y="bodyTop+7" width="6" height="4" rx="2" fill="#fb7185" stroke="#e11d48" stroke-width="0.7" />
        <!-- 车顶与车窗：蓝白渐变 + 天蓝玻璃反光 -->
        <path
          :d="`M 199 ${bodyTop} L 209 ${cabinTop} L 249 ${cabinTop} L 259 ${bodyTop}`"
          fill="url(#concave-roof)"
          stroke="#bfdbfe"
          stroke-width="2.4"
          stroke-linejoin="round"
        />
        <line x1="211" :y1="cabinTop + 2.6" x2="247" :y2="cabinTop + 2.6" stroke="#ffffff" stroke-width="1.2" opacity="0.55" stroke-linecap="round" />
        <path
          :d="`M 207 ${bodyTop - 2.6} L 214.5 ${cabinTop + 5} L 244.5 ${cabinTop + 5} L 252 ${bodyTop - 2.6} Z`"
          fill="url(#concave-glass)"
          stroke="#e0f2fe"
          stroke-width="0.9"
        />
        <line x1="213" :y1="cabinTop + 7.4" x2="229" :y2="bodyTop - 4" stroke="#ffffff" stroke-width="1.4" opacity="0.48" stroke-linecap="round" />
        <line x1="234" :y1="cabinTop + 7.4" x2="244" :y2="bodyTop - 4" stroke="#ffffff" stroke-width="1.1" opacity="0.34" stroke-linecap="round" />
        <!-- 车轮：径向胎面 + 轮毂/辐条/高光 -->
        <g v-for="cx in [196, 264]" :key="cx">
          <circle :cx="cx" :cy="wheelY" :r="WHEEL_R + 1.5" fill="#020617" opacity="0.28" />
          <circle :cx="cx" :cy="wheelY" :r="WHEEL_R" fill="url(#concave-tire)" stroke="var(--c-neutral-300)" stroke-width="2.2" />
          <circle :cx="cx" :cy="wheelY" r="7.4" fill="none" stroke="#e2e8f0" stroke-width="1" opacity="0.65" />
          <g stroke="#e2e8f0" stroke-width="1" opacity="0.66">
            <line :x1="cx - 6.8" :y1="wheelY" :x2="cx + 6.8" :y2="wheelY" />
            <line :x1="cx" :y1="wheelY - 6.8" :x2="cx" :y2="wheelY + 6.8" />
            <line :x1="cx - 4.8" :y1="wheelY - 4.8" :x2="cx + 4.8" :y2="wheelY + 4.8" />
            <line :x1="cx - 4.8" :y1="wheelY + 4.8" :x2="cx + 4.8" :y2="wheelY - 4.8" />
          </g>
          <circle :cx="cx" :cy="wheelY" r="4.2" fill="url(#concave-rim)" stroke="#ffffff" stroke-width="0.6" />
          <circle :cx="cx - 1.3" :cy="wheelY - 1.4" r="1.1" fill="#ffffff" opacity="0.9" />
        </g>
      </g>
      <!-- 受力分析：点击后才出现（visibility 占位，不顶跑已有元素） -->
      <g :class="{ 'bridge-hidden': !showForces }">
        <line :x1="O.x" :y1="radiusDash.y1" :x2="O.x" :y2="radiusDash.y2" stroke="var(--c-text-dim)" stroke-width="1.6" stroke-dasharray="8 7" opacity="0.8" />
        <text :x="O.x + 11" y="48" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text-dim)">r</text>
        <line
          :x1="carCenter.x + 52"
          :y1="carCenter.y"
          :x2="F_X"
          :y2="carCenter.y"
          stroke="var(--c-text-dim)"
          stroke-width="1.4"
          stroke-dasharray="6 6"
          opacity="0.65"
        />
        <CourseArrow :from="carCenter" :to="gTip" stroke="var(--c-force)" :stroke-width="3.4" />
        <CourseArrow :from="carCenter" :to="nTip" stroke="var(--c-physics)" :stroke-width="3.4" />
        <CourseArrow :from="{ x: F_X, y: carCenter.y }" :to="fTip" stroke="var(--c-accent)" :stroke-width="3.4" />
        <text x="242" y="90" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-physics)">F</text>
        <text x="255" y="98" font-family="KaTeX_Main" font-size="13" fill="var(--c-physics)">N</text>
        <text x="242" y="243" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-force)">G</text>
        <text x="312" y="146" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-accent)">F</text>
        <text x="325" y="155" font-family="KaTeX_Main" font-size="13" fill="var(--c-accent)">合</text>
        <!-- 圆弧的圆心 O：半径 r 由它量起，与受力分析同时出现 -->
        <circle :cx="O.x" :cy="O.y" r="4.2" fill="var(--c-text-dim)" opacity="0.85" />
        <text x="212" y="40" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text-dim)">O</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.bridge-hidden {
  visibility: hidden;
}
</style>
