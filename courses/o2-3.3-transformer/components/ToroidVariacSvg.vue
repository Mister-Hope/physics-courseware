<!--
  第二课时：环形自耦调压器（自耦变压器最常见的一种实物形态）示意图 —— 俯视（精修版）
  物理结构与视觉规约：
    1. 环形铁芯与非封闭铜绕组：
       - 居中布置比例均衡的环形铁芯（rIn=44, rOut=88），左侧保留 48° 裸露铁芯缺口，明确体现绕组两端与铁芯结构；
       - 铜绕组均匀紧密缠绕在铁芯上（-156° 至 +156°），两端分别接出输入端 U₁；
    2. 上端穿过铁芯的白线与中央可旋转内指指针：
       - U₂ 上接线柱引出的白线从上方垂直穿过环形铁芯区域到达圆心（穿过铁芯的部分画成半透明白线，
         直观体现导线从上方穿过/跨过铁芯到达中央转轴）；
       - 中央转轴指针默认指向右上方（-45°），从圆心出发径向指向线圈最内侧（r = rIn + 2 = 46）；
       - 支持鼠标/触屏拖拽旋转指针或双击复原，转动时实时高亮指针与下端之间的有效副线圈匝数段 n₂；
    3. 完整自耦双端取电电路：
       - 右侧规范引出 U₂ 双接线柱：上端自中央指针转轴引出，下端自绕组下端共用节点引出，清晰体现 U₂ 从「电刷 ↔ 绕组一端」取出。
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";

const props = withDefaults(
  defineProps<{
    /** 电刷指针角度（度，0° 为正右，-45° 为右上方，-90° 为正上，+156° 为绕组下端） */
    angle?: number;
  }>(),
  {
    angle: -45,
  },
);

const cx = 268;
const cy = 158;
const rIn = 44;
const rOut = 88;
const hubR = 10;

// 绕组起止角度（顺时针从 -156° 到 +156°，左侧 +156°~+204° 留出裸露铁芯缺口）
const START_DEG = -156;
const END_DEG = 156;

// 支持课堂交互拖拽旋转中央指针（默认 -45° 右上方）
const internalDeg = ref<number>(props.angle);
const svgRef = ref<SVGSVGElement | null>(null);
let dragging = false;

const currentDeg = computed(() => internalDeg.value);

const updateAngleFromPointer = (e: PointerEvent): void => {
  if (!svgRef.value) return;
  const rect = svgRef.value.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  // 映射到 viewBox 0 0 560 310
  const sx = ((e.clientX - rect.left) / rect.width) * 560;
  const sy = ((e.clientY - rect.top) / rect.height) * 310;
  let deg = (Math.atan2(sy - cy, sx - cx) * 180) / Math.PI;
  // 限制在合法绕组区间 [-142°, +142°] 内（避免越过左右端点缺口）
  if (deg > 156 || deg < -156) deg = deg > 0 ? 142 : -142;
  else deg = Math.max(-142, Math.min(142, deg));

  internalDeg.value = Math.round(deg);
};

const onPointerDown = (e: PointerEvent): void => {
  dragging = true;
  updateAngleFromPointer(e);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
};

const onPointerMove = (e: PointerEvent): void => {
  if (!dragging) return;
  updateAngleFromPointer(e);
};

const onPointerUp = (): void => {
  dragging = false;
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
};

onBeforeUnmount(() => {
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("pointerup", onPointerUp);
});

const resetBrush = (): void => {
  internalDeg.value = props.angle;
};

defineExpose({ resetBrush, currentDeg });

const toRad = (deg: number): number => (deg * Math.PI) / 180;

// 绕组铜线匝（51 匝均匀沿铁芯排布，正上方 -90° 处留出清晰通道方便半透明白线穿过铁芯）
const windingTicks = computed(() => {
  const count = 51;
  const r1 = rIn + 2;
  const r2 = rOut - 2;
  return Array.from({ length: count }, (_, i) => {
    const deg = START_DEG + ((END_DEG - START_DEG) * i) / (count - 1);
    const rad = toRad(deg);
    const isActiveN2 = deg >= currentDeg.value;
    return {
      deg,
      isActiveN2,
      x1: cx + r1 * Math.cos(rad),
      y1: cy + r1 * Math.sin(rad),
      x2: cx + r2 * Math.cos(rad),
      y2: cy + r2 * Math.sin(rad),
    };
  });
});

// 有效副绕组区间（n₂：指针当前位置至绕组下端）柔金底晕
const activeArcPath = computed(() => {
  const rMid = (rIn + rOut) / 2;
  const a1 = toRad(currentDeg.value);
  const a2 = toRad(END_DEG);
  const span = END_DEG - currentDeg.value;
  const largeArc = span > 180 ? 1 : 0;
  const x1 = cx + rMid * Math.cos(a1);
  const y1 = cy + rMid * Math.sin(a1);
  const x2 = cx + rMid * Math.cos(a2);
  const y2 = cy + rMid * Math.sin(a2);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rMid} ${rMid} 0 ${largeArc} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
});

// 中央旋转指针：从圆心 (cx, cy) 出发，径向向外指向线圈最内侧 (r = rIn + 2 = 46)
const pointerGeom = computed(() => {
  const rad = toRad(currentDeg.value);
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const nx = -uy;
  const ny = ux;

  const rTip = rIn + 2; // 精确落在内侧线圈最内缘 r = 46
  const rHeadBase = rTip - 13; // 33
  const rShaftEnd = rHeadBase + 2; // 35

  const shaftEnd = { x: cx + rShaftEnd * ux, y: cy + rShaftEnd * uy };
  const tip = { x: cx + rTip * ux, y: cy + rTip * uy };
  const hHalf = 5.6;
  const headBaseL = { x: cx + rHeadBase * ux + nx * hHalf, y: cy + rHeadBase * uy + ny * hHalf };
  const headBaseR = { x: cx + rHeadBase * ux - nx * hHalf, y: cy + rHeadBase * uy - ny * hHalf };
  const arrowPoints = `${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${headBaseL.x.toFixed(1)},${headBaseL.y.toFixed(1)} ${headBaseR.x.toFixed(1)},${headBaseR.y.toFixed(1)}`;

  // 标注引线端点：当指针位于右半区时精确跟在箭杆中段，避免跨过圆心
  const leaderDeg = Math.max(-110, Math.min(35, currentDeg.value));
  const leaderRad = toRad(leaderDeg);
  const leaderTarget = {
    x: cx + 22 * Math.cos(leaderRad),
    y: cy + 22 * Math.sin(leaderRad),
  };

  return {
    shaftEnd,
    tip,
    arrowPoints,
    leaderTarget,
  };
});

// 绕组端点接线坐标
const tapPoint = (deg: number, r = rOut - 2) => {
  const rad = toRad(deg);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

const inTopStart = tapPoint(START_DEG);
const inBotStart = tapPoint(END_DEG);
const inTopInner = tapPoint(START_DEG, rIn + 2);
const inBotInner = tapPoint(END_DEG, rIn + 2);

const termInTop = { x: 84, y: inTopStart.y };
const termInBot = { x: 84, y: inBotStart.y };

// U₂ 右侧双接线柱（与 U₁ 左右对称居中于 cy=158）
const elbowX = 468;
const topWireY = 40;
const termOutTop = { x: 500, y: 116 };
const termOutBot = { x: 500, y: 200 };

// 绕组下端共用节点（与下端 U₁ 导线共点引出至 U₂ 下接线柱）
const commonNode = { x: 146, y: inBotStart.y };
</script>

<template>
  <svg
    ref="svgRef"
    viewBox="0 0 560 310"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="环形自耦调压器俯视示意图：U2 上接线柱白线从上方穿过环形铁芯到达中央，中央可旋转指针默认指向右上方线圈内侧"
    class="select-none overflow-visible"
    style="display: block; margin: 0 auto"
    @dblclick.stop="resetBrush"
  >
    <defs>
      <!-- 指针触头柔和辉光 -->
      <filter id="var-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#2dd4bf" flood-opacity="0.55" />
      </filter>
    </defs>

    <!-- ════════════════════════════════════════════════
         1. 环形铁芯（外环 + 内孔 + 柔和金属环面层次）
    ════════════════════════════════════════════════ -->
    <circle :cx="cx" :cy="cy" :r="rOut" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="2" />
    <!-- 铁芯环形微高光环带 -->
    <circle :cx="cx" :cy="cy" :r="(rIn + rOut) / 2" fill="none" stroke="rgba(148, 163, 184, 0.10)" :stroke-width="rOut - rIn - 8" />
    <!-- 有效副绕组区间（n₂：指针至共用下端）柔金底晕 -->
    <path :d="activeArcPath" fill="none" stroke="rgba(226, 168, 70, 0.14)" :stroke-width="rOut - rIn - 8" stroke-linecap="butt" />
    <!-- 内圆孔 -->
    <circle :cx="cx" :cy="cy" :r="rIn" fill="var(--c-bg)" stroke="var(--c-text-dim)" stroke-width="1.8" />

    <!-- ════════════════════════════════════════════════
         2. 绕组（51 匝均匀缠绕在铁芯上，内侧导电滑道与左侧铁芯缺口清晰）
    ════════════════════════════════════════════════ -->
    <g stroke-linecap="round">
      <line
        v-for="(t, i) in windingTicks"
        :key="i"
        :x1="t.x1"
        :y1="t.y1"
        :x2="t.x2"
        :y2="t.y2"
        :stroke="t.isActiveN2 ? 'var(--c-accent)' : 'rgba(226, 168, 70, 0.56)'"
        :stroke-width="t.isActiveN2 ? 2.1 : 1.7"
      />
    </g>
    <!-- 绕组最内沿导电滑道细线（标示内侧接触滑环面） -->
    <path
      :d="`M ${inTopInner.x.toFixed(1)} ${inTopInner.y.toFixed(1)} A ${rIn + 2} ${rIn + 2} 0 1 1 ${inBotInner.x.toFixed(1)} ${inBotInner.y.toFixed(1)}`"
      fill="none"
      stroke="rgba(251, 191, 36, 0.45)"
      stroke-width="1.3"
    />

    <!-- ════════════════════════════════════════════════
         3. 左输入 U₁ 与右输出 U₂ 电路白线
            （U₂ 上端白线从上方进入，穿过铁芯部分画成半透明白线直达圆心）
    ════════════════════════════════════════════════ -->
    <!-- U₁ 输入线（接绕组首尾两端） -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.9" stroke-linecap="round">
      <path :d="`M ${inTopStart.x.toFixed(1)} ${inTopStart.y.toFixed(1)} H ${termInTop.x}`" />
      <path :d="`M ${inBotStart.x.toFixed(1)} ${inBotStart.y.toFixed(1)} H ${termInBot.x}`" />
    </g>
    <circle :cx="inTopStart.x" :cy="inTopStart.y" r="2.6" fill="var(--c-accent)" />
    <circle :cx="inBotStart.x" :cy="inBotStart.y" r="2.6" fill="var(--c-accent)" />

    <!-- U₂ 共用下端白线（自绕组下端共用节点引向 U₂ 下接线柱，完全绕开环形铁芯） -->
    <path
      :d="`M ${commonNode.x} ${commonNode.y} V 288 H ${elbowX} V ${termOutBot.y} H ${termOutBot.x}`"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle :cx="commonNode.x" :cy="commonNode.y" r="3.4" fill="var(--c-text)" />

    <!-- U₂ 上端白线 —— 铁芯外部上方段（实色白线） -->
    <path
      :d="`M ${cx} ${topWireY} H ${elbowX} V ${termOutTop.y} H ${termOutTop.x}`"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <line :x1="cx" :y1="topWireY" :x2="cx" :y2="cy - rOut" stroke="var(--c-text)" stroke-width="1.9" stroke-linecap="butt" />

    <!-- U₂ 上端白线 —— 穿过环形铁芯段（半透明白线，直观示意从上方穿过铁芯） -->
    <line :x1="cx" :y1="cy - rOut" :x2="cx" :y2="cy - rIn" stroke="var(--c-text)" stroke-width="2" stroke-linecap="butt" opacity="0.35" />

    <!-- U₂ 上端白线 —— 进入圆孔内抵达圆心段（实色白线） -->
    <line :x1="cx" :y1="cy - rIn" :x2="cx" :y2="cy" stroke="var(--c-text)" stroke-width="1.9" stroke-linecap="butt" />

    <!-- 左右四个接线端子圆圈 -->
    <g fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.8">
      <circle :cx="termInTop.x" :cy="termInTop.y" r="3.5" />
      <circle :cx="termInBot.x" :cy="termInBot.y" r="3.5" />
      <circle :cx="termOutTop.x" :cy="termOutTop.y" r="3.5" />
      <circle :cx="termOutBot.x" :cy="termOutBot.y" r="3.5" />
    </g>

    <!-- ════════════════════════════════════════════════
         4. 中央可旋转指针（从圆心出发，默认指向右上方 -45° 线圈内侧）
    ════════════════════════════════════════════════ -->
    <g class="cursor-grab active:cursor-grabbing" @pointerdown="onPointerDown">
      <!-- 透明拖拽热区（覆盖圆孔与中心转轴，方便课堂随时拖动） -->
      <circle :cx="cx" :cy="cy" :r="rIn + 6" fill="transparent" />

      <!-- 中央转轴微边框 -->
      <circle :cx="cx" :cy="cy" :r="hubR" fill="rgba(15, 23, 42, 0.72)" stroke="rgba(45, 212, 191, 0.45)" stroke-width="1.4" />

      <!-- 从圆心出发指向线圈内侧的青色指针箭头 -->
      <g filter="url(#var-glow)">
        <line :x1="cx" :y1="cy" :x2="pointerGeom.shaftEnd.x" :y2="pointerGeom.shaftEnd.y" stroke="var(--c-physics)" stroke-width="3.2" stroke-linecap="round" />
        <polygon :points="pointerGeom.arrowPoints" fill="var(--c-physics)" />
      </g>

      <!-- 指针压接内侧线圈接触亮点 -->
      <circle :cx="pointerGeom.tip.x" :cy="pointerGeom.tip.y" r="2.5" fill="#fef3c7" />

      <!-- 中心转轴接点（白线与指针在此交汇） -->
      <circle :cx="cx" :cy="cy" r="4" fill="var(--c-physics)" stroke="#0f172a" stroke-width="1.2" />
    </g>

    <!-- ════════════════════════════════════════════════
         5. 清晰物理符号与部件标注（零线跨与零遮挡）
    ════════════════════════════════════════════════ -->
    <!-- 输入电压 U₁ -->
    <text x="68" y="163" text-anchor="end" font-size="16" font-weight="700" fill="var(--c-accent-2)">
      <tspan font-family="KaTeX_Math, serif" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11.5" font-family="KaTeX_Main, serif">1</tspan>
    </text>

    <!-- 输出电压 U₂ -->
    <text x="516" y="163" text-anchor="start" font-size="16" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math, serif" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11.5" font-family="KaTeX_Main, serif">2</tspan>
    </text>

    <!-- 部件引线标注 -->
    <g fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-linecap="round">
      <!-- 绕组标注引线 -->
      <path d="M 164 88 L 198 106" />
      <!-- 环形铁芯标注引线（避开 y=288 导线） -->
      <path :d="`M ${cx} ${cy + rOut + 2} V 256`" />
      <!-- 电刷指针标注引线（避开上方 y=40 白线与右侧 y=468 竖线） -->
      <path :d="`M 336 65 L ${pointerGeom.leaderTarget.x.toFixed(1)} ${pointerGeom.leaderTarget.y.toFixed(1)}`" stroke="var(--c-physics)" opacity="0.72" />
    </g>

    <text x="158" y="88" text-anchor="end" font-size="14" fill="var(--c-text-dim)">绕组</text>
    <text :x="cx" y="271" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">环形铁芯</text>
    <text x="342" y="68" text-anchor="start" font-size="14" font-weight="600" fill="var(--c-physics)">电刷（滑动触头）</text>
  </svg>
</template>
