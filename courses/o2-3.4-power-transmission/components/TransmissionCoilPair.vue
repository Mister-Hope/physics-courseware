<!--
  变压器线圈对（两列半圆鼓包相对）——画法照教材与人教版选必二 3.3：**教材符号不画铁芯竖线**，
  两列中线间距 2.56r（鼓包几乎相贴），引线与半圆一笔接出。仅供本课的「三个回路图」（第 13 页）
  与「例 2 电路图」（第 17 页）共用。
  只画两列线圈和它们的横向引线；引线的终点由页面用 left-top-x / left-bottom-x / right-top-x / right-bottom-x 指定
  （不给就停在竖直中线上，等于不画引线），其余接线由页面手画。
  习题画法（用中间一条竖线表示铁芯、两列向左右让开）才需要 show-core，教材画法保持 false。
-->
<script setup lang="ts">
import { computed } from "vue";

const {
  x = 0,
  y = 0,
  height = 100,
  turns = 4,
  coilColor = "var(--c-text)",
  coreColor = "var(--c-text)",
  showCore = false,
  leftTopX = null,
  leftBottomX = null,
  rightTopX = null,
  rightBottomX = null,
} = defineProps<{
  /** 两列线圈的中点（viewBox 用户单位） */
  x?: number;
  /** 两列线圈的中点（viewBox 用户单位） */
  y?: number;
  /** 线圈高度（半圆个数 = turns） */
  height?: number;
  /** 每列半圆个数 */
  turns?: number;
  coilColor?: string;
  coreColor?: string;
  showCore?: boolean;
  leftTopX?: number | null;
  leftBottomX?: number | null;
  rightTopX?: number | null;
  rightBottomX?: number | null;
}>();

const top = computed(() => y - height / 2);
const bottom = computed(() => y + height / 2);
const radius = computed(() => height / turns / 2);
const leftAxis = computed(() => x - 1.28 * radius.value);
const rightAxis = computed(() => x + 1.28 * radius.value);

/** 一笔连续：上引线 → 半圆 → 下引线（左列向右鼓 sweep=1，右列向左鼓 sweep=0） */
const buildPath = (axis: number, leadTop: number, leadBottom: number, sweep: 0 | 1): string => {
  let d = `M ${leadTop} ${top.value} L ${axis} ${top.value}`;
  for (let i = 0; i < turns; i += 1)
    d += ` A ${radius.value} ${radius.value} 0 0 ${sweep} ${axis} ${top.value + (i + 1) * 2 * radius.value}`;

  d += ` L ${leadBottom} ${bottom.value}`;
  return d;
};

const leftPath = computed(() =>
  buildPath(leftAxis.value, leftTopX ?? leftAxis.value, leftBottomX ?? leftAxis.value, 1),
);
const rightPath = computed(() =>
  buildPath(rightAxis.value, rightTopX ?? rightAxis.value, rightBottomX ?? rightAxis.value, 0),
);
</script>

<template>
  <g class="circuit-transformer-pair">
    <!-- 铁芯：习题画法就是正中一条竖线（两列线圈之间） -->
    <line
      v-if="showCore"
      :x1="x"
      :y1="top - 8"
      :x2="x"
      :y2="bottom + 8"
      :stroke="coreColor"
      stroke-width="2"
    />
    <path
      :d="leftPath"
      fill="none"
      :stroke="coilColor"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      :d="rightPath"
      fill="none"
      :stroke="coilColor"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </g>
</template>
