<script setup lang="ts">
/**
 * 变压器的电路符号（严格照人教版选择性必修二 图 3.3-1、图 3.3-7 实测比例重画）
 *
 * 两种画法：
 *
 * - 教材画法（默认）：只画左右两列线圈，两列半圆的鼓包几乎相贴；教材不画铁芯，线圈长短也不表示匝数。
 * - 习题画法（showCore）：中间一条竖线就是闭合铁芯，两列线圈向左右让开。线圈的长短与匝数成正比 —— 匝数多的一侧画得更长，短的一侧上下都缩进（两列共用一个竖直中点）。
 *
 * 教材图 3.3-1 实测比例（按 2× 放大到 360×320 viewBox）：
 *
 * - 半圆半径 r：18.5（教材 9px）；每个半圆纵向占 2r、向外鼓出 r（真圆弧：横向 1r、纵向 2r）
 * - 一列 n 个半圆的高度：2n·r（4 个 = 148，教材 74px），上下以 yMid = 160 为中心对称
 * - 线宽：4（4 个半圆的高度 148 ÷ 37，教材 2px）
 * - 教材画法两列中线的间距：2.56r（鼓包几乎相贴）
 * - 习题画法两列中线的间距：3.4r（中间留出铁芯竖线的空隙，两侧各约 0.6r）
 * - 上、下引线长度（从中线到端点）：3.6r，使得总宽 ÷ 线圈高 ≈ 1.2
 * - 引线与半圆顺着圆弧切线一笔接出（单条连续 <path>），引线端是干净平齐的线头（stroke-linecap="butt"）。
 * - 每侧最多 5 个半圆：再长会压到下方固定在 y = 282 的 n₁ / n₂ 标签。
 */
import { computed } from "vue";

const {
  turns = 4,
  turnsLeft = 0,
  turnsRight = 0,
  showCore = false,
  showLabels = true,
  showTerminals = false,
  coreColor = "#ffffff",
  leftColor = "#ffffff",
  rightColor = "#ffffff",
} = defineProps<{
  /** 每侧画几个半圆（未单独指定左右时，两侧相同） */
  turns?: number;
  /** 左侧（原线圈）半圆个数；0 表示与 turns 相同 */
  turnsLeft?: number;
  /** 右侧（副线圈）半圆个数；0 表示与 turns 相同 */
  turnsRight?: number;
  /** 是否按习题画法补画铁芯：中间一条竖线（教材符号里没有，默认关闭） */
  showCore?: boolean;
  showLabels?: boolean;
  /** 是否标出左侧“交流电源”与右侧“负载”接线端文字（供第 5 页 C2 演示） */
  showTerminals?: boolean;
  coreColor?: string;
  leftColor?: string;
  rightColor?: string;
}>();

/** 线圈竖直中点：两列线圈共用，匝数少的一侧上下都缩进 */
const yMid = 160;
/** 半圆半径（教材 9px × 2）；一列 n 个半圆的高度 = 2nr */
const radius = 18.5;
/** 线宽 = 4 个半圆时的高度 148 ÷ 37（教材 2px × 2） */
const strokeW = 4;

/** 左右两列各画几个半圆：习题画法常用线圈长短表示匝数多少（0 = 与 turns 相同） */
const nLeft = computed(() => turnsLeft || turns);
const nRight = computed(() => turnsRight || turns);

const leftTop = computed(() => yMid - nLeft.value * radius);
const leftBottom = computed(() => yMid + nLeft.value * radius);
const rightTop = computed(() => yMid - nRight.value * radius);
const rightBottom = computed(() => yMid + nRight.value * radius);

/** 两条线圈的竖直中线：左线圈半圆向右鼓（顶点在 leftAxisX + r），右线圈半圆向左鼓（顶点在 rightAxisX - r）。教材画法两列几乎相贴（间距 2.56r）；习题画法要在中间画铁芯竖线，两列让开到 3.4r。 */
const axisGap = computed(() => (showCore ? 3.4 : 2.56) * radius);
const leftAxisX = computed(() => 160 - axisGap.value / 2);
const rightAxisX = computed(() => 160 + axisGap.value / 2);

/** 上、下引线长度（从竖直中线向外延伸 3.6r，总宽 ÷ 线圈高 ≈ 1.2） */
const leadLen = radius * 3.6;
const leadLeftX = computed(() => leftAxisX.value - leadLen);
const leadRightX = computed(() => rightAxisX.value + leadLen);

/** 铁芯竖线：从更高的那列线圈顶端到更低那列的底端，上下各再探出 6 */
const coreTop = computed(() => Math.min(leftTop.value, rightTop.value) - 6);
const coreBottom = computed(() => Math.max(leftBottom.value, rightBottom.value) + 6);

/**
 * 单条连续路径（上引线 → n 个向中间相对鼓出的半圆 → 下引线）：
 *
 * - 左线圈（sweep = 1）：从上往下画，圆弧向右（向中间）鼓出；
 * - 右线圈（sweep = 0）：从上往下画，圆弧向左（向中间）鼓出；两列半圆相对而立，对齐人教版教材图 3.3-1 与图 3.3-7。
 */
interface CoilSpec {
  leadX: number;
  axisX: number;
  top: number;
  count: number;
  sweep: 0 | 1;
}

const buildCoilPath = ({ leadX, axisX, top, count, sweep }: CoilSpec): string => {
  let d = `M ${leadX} ${top} L ${axisX} ${top}`;
  for (let i = 0; i < count; i += 1) d += ` A ${radius} ${radius} 0 0 ${sweep} ${axisX} ${top + (i + 1) * 2 * radius}`;

  d += ` L ${leadX} ${top + count * 2 * radius}`;
  return d;
};

const leftCoilFullPath = computed(() =>
  buildCoilPath({
    leadX: leadLeftX.value,
    axisX: leftAxisX.value,
    top: leftTop.value,
    count: nLeft.value,
    sweep: 1,
  }),
);
const rightCoilFullPath = computed(() =>
  buildCoilPath({
    leadX: leadRightX.value,
    axisX: rightAxisX.value,
    top: rightTop.value,
    count: nRight.value,
    sweep: 0,
  }),
);
</script>

<template>
  <svg viewBox="-20 0 360 320" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <!-- 闭合铁芯：习题画法放在两列线圈正中的一条竖线（教材符号里没有，默认关闭） -->
    <line v-if="showCore" x1="160" :y1="coreTop" x2="160" :y2="coreBottom" :stroke="coreColor" :stroke-width="strokeW" stroke-linecap="butt" />

    <!-- 原线圈（左）：上引线 + 半圆 + 下引线一笔连续，干净平齐线头 -->
    <path :d="leftCoilFullPath" fill="none" :stroke="leftColor" :stroke-width="strokeW" stroke-linecap="butt" stroke-linejoin="round" />

    <!-- 副线圈（右）：上引线 + 半圆 + 下引线一笔连续，干净平齐线头 -->
    <path :d="rightCoilFullPath" fill="none" :stroke="rightColor" :stroke-width="strokeW" stroke-linecap="butt" stroke-linejoin="round" />

    <g v-if="showLabels">
      <text v-if="showCore" x="160" :y="coreTop - 14" text-anchor="middle" font-size="15" font-weight="700" :fill="coreColor">闭合铁芯</text>
      <text :x="leftAxisX - radius * 1.53" y="282" text-anchor="middle" font-size="15" font-weight="700" :fill="leftColor">
        原线圈 <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">n</tspan><tspan font-family="KaTeX_Math" font-size="11" dy="4">1</tspan>
      </text>
      <text :x="rightAxisX + radius * 1.53" y="282" text-anchor="middle" font-size="15" font-weight="700" :fill="rightColor">
        副线圈 <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">n</tspan><tspan font-family="KaTeX_Math" font-size="11" dy="4">2</tspan>
      </text>
      <template v-if="showTerminals">
        <circle :cx="leadLeftX" :cy="leftTop" r="3.6" :fill="leftColor" />
        <circle :cx="leadLeftX" :cy="leftBottom" r="3.6" :fill="leftColor" />
        <text :x="leadLeftX - 10" :y="(leftTop + leftBottom) / 2 + 5" text-anchor="end" font-size="14" font-weight="700" :fill="leftColor">接交流电源</text>
        <circle :cx="leadRightX" :cy="rightTop" r="3.6" :fill="rightColor" />
        <circle :cx="leadRightX" :cy="rightBottom" r="3.6" :fill="rightColor" />
        <text :x="leadRightX + 10" :y="(rightTop + rightBottom) / 2 + 5" text-anchor="start" font-size="14" font-weight="700" :fill="rightColor">接负载</text>
      </template>
    </g>
  </svg>
</template>
