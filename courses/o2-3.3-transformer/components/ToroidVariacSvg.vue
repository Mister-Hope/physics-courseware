<!--
  第二课时：环形自耦调压器（自耦变压器最常见的一种实物形态）示意图 —— 俯视（精修版）
  物理结构与视觉规约：
    1. 环形铁芯与非封闭铜绕组：
       - 居中布置比例均衡的环形铁芯（rIn=40, rOut=86），左侧保留 48° 裸露铁芯缺口，明确体现绕组两端与铁芯结构；
       - 铜绕组均匀紧密缠绕在铁芯上（-156° 至 +156°），两端分别接出输入端 U₁；
    2. 中心旋钮与外侧箭头滑动触头：
       - 电刷臂从中心旋钮向外伸出越过线圈外缘，在最外侧滑块支架上安装清晰的青色箭头触头，
         箭尖径向朝内精准压在变压器线圈最外侧（r = 86）上；
       - 支持鼠标/触屏拖拽旋钮或点击复原（默认竖直向上 -90°），转动时实时高亮电刷与下端之间的有效副线圈匝数段 n₂；
    3. 完整自耦双端取电电路：
       - 右侧规范引出 U₂ 双接线柱：上端自电刷触头引出，下端自绕组下端共用节点引出，清晰体现 U₂ 从「电刷 ↔ 绕组一端」取出。
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";

const { angle = -90 } = defineProps<{
  /** 电刷角度（度，0° 为正右，-90° 为正上，+156° 为绕组下端） */
  angle?: number;
}>();

const cx = 268;
const cy = 158;
const rIn = 40;
const rOut = 86;
const hubR = 19;

// 绕组起止角度（顺时针从 -156° 到 +156°，左侧 +156°~+204° 留出裸露铁芯缺口）
const START_DEG = -156;
const END_DEG = 156;

// 支持课堂交互拖拽旋转电刷臂（默认 -90° 正上方）
const internalDeg = ref<number>(angle);
const svgRef = ref<SVGSVGElement | null>(null);
let dragging = false;

const currentDeg = computed(() => internalDeg.value);

const updateAngleFromPointer = (e: PointerEvent): void => {
  if (!svgRef.value) return;
  const rect = svgRef.value.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  // 映射到 viewBox 0 0 540 310
  const sx = ((e.clientX - rect.left) / rect.width) * 540;
  const sy = ((e.clientY - rect.top) / rect.height) * 310;
  let deg = (Math.atan2(sy - cy, sx - cx) * 180) / Math.PI;
  // 限制在合法绕组区间 [-142°, +142°] 内（避免撞到左右接线端）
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
  internalDeg.value = angle;
};

defineExpose({ resetBrush, currentDeg });

const toRad = (deg: number): number => (deg * Math.PI) / 180;

// 绕组铜线匝（52 匝均匀沿铁芯排布，略包覆铁芯内外缘以呈现缠绕立体感）
const windingTicks = computed(() => {
  const count = 52;
  const r1 = rIn + 3;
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

// 铁芯裸露扇区弧线路径（用于视觉层次增强）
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

// 电刷臂与外侧指向线圈最外侧的箭头触头几何
const brushGeom = computed(() => {
  const rad = toRad(currentDeg.value);
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const nx = -uy;
  const ny = ux;

  // 1. 中心转臂（从中心旋钮向外伸出，越过线圈外缘到支架中心 r = rOut + 26）
  const rArmStart = hubR - 2;
  const rCarriage = rOut + 26; // 112
  const armStart = { x: cx + rArmStart * ux, y: cy + rArmStart * uy };
  const armEnd = { x: cx + rCarriage * ux, y: cy + rCarriage * uy };

  // 2. 外侧滑块托架横梁（垂直于半径，在线圈外侧承托箭头触头）
  const bHalf = 10;
  const bracketA = { x: armEnd.x + nx * bHalf, y: armEnd.y + ny * bHalf };
  const bracketB = { x: armEnd.x - nx * bHalf, y: armEnd.y - ny * bHalf };

  // 3. 触头箭头：位于线圈最外侧外部，箭尖径向朝内精准压在线圈最外沿（r = rOut - 1 = 85）
  const rTip = rOut - 1;
  const rHeadBase = rOut + 15;
  const rTail = rCarriage - 1;
  const tip = { x: cx + rTip * ux, y: cy + rTip * uy };
  const tail = { x: cx + rTail * ux, y: cy + rTail * uy };
  const hHalf = 6.2;
  const headBaseL = { x: cx + rHeadBase * ux + nx * hHalf, y: cy + rHeadBase * uy + ny * hHalf };
  const headBaseR = { x: cx + rHeadBase * ux - nx * hHalf, y: cy + rHeadBase * uy - ny * hHalf };
  const arrowPoints = `${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${headBaseL.x.toFixed(1)},${headBaseL.y.toFixed(1)} ${headBaseR.x.toFixed(1)},${headBaseR.y.toFixed(1)}`;

  // 4. 旋钮表面方向指示刻度线
  const knobLineEnd = { x: cx + (hubR - 5) * ux, y: cy + (hubR - 5) * uy };

  return {
    armStart,
    armEnd,
    bracketA,
    bracketB,
    tip,
    tail,
    arrowPoints,
    knobLineEnd,
  };
});

// 绕组左右端接线柱坐标
const tapPoint = (deg: number, r = rOut - 2) => {
  const rad = toRad(deg);
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

const inTopStart = tapPoint(START_DEG); // -156° -> (191.3, 123.8)
const inBotStart = tapPoint(END_DEG); // +156° -> (191.3, 192.2)

const termInTop = { x: 84, y: inTopStart.y };
const termInBot = { x: 84, y: inBotStart.y };

// U₂ 右侧双接线柱（与 U₁ 左右对称居中于 cy=158）
const termOutTop = { x: 454, y: 116 };
const termOutBot = { x: 454, y: 200 };

// 绕组下端共用节点（与下端 U₁ 导线共点引出至 U₂ 下接线柱）
const commonNode = { x: 146, y: inBotStart.y };

// 自电刷中心转轴或外侧滑块引出的 U₂ 上端导线（当电刷转动时顺滑随动连接）
const outTopWirePath = computed(() => {
  const deg = currentDeg.value;
  // 从中心绝缘集电环引出或从正上方滑块平滑接入 U2 上端
  if (Math.abs(deg + 90) <= 55) {
    const start = brushGeom.value.armEnd;
    const elbowX = 404;
    return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} L ${start.x.toFixed(1)} 46 L ${elbowX} 46 L ${elbowX} ${termOutTop.y} L ${termOutTop.x} ${termOutTop.y}`;
  }
  // 角度转至右侧或下方时，导线由中心集电环优雅引出（保证永不与线圈交叉）
  const elbowX = 404;
  return `M ${cx} ${cy} L ${cx} 46 L ${elbowX} 46 L ${elbowX} ${termOutTop.y} L ${termOutTop.x} ${termOutTop.y}`;
});
</script>

<template>
  <svg
    ref="svgRef"
    viewBox="0 0 540 310"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="环形自耦调压器俯视示意图：环形铁芯绕有连续铜绕组，中心旋钮带动外侧箭头滑动触头压在绕组最外沿，U2 取自电刷与绕组共用下端"
    class="select-none overflow-visible"
    style="display: block; margin: 0 auto"
    @dblclick.stop="resetBrush"
  >
    <defs>
      <!-- 电刷触头柔和辉光 -->
      <filter id="var-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="#2dd4bf" flood-opacity="0.55" />
      </filter>
    </defs>

    <!-- ════════════════════════════════════════════════
         1. 环形铁芯（外环 + 内孔 + 柔和金属环面层次）
    ════════════════════════════════════════════════ -->
    <circle :cx="cx" :cy="cy" :r="rOut" fill="var(--c-surface-solid)" stroke="var(--c-text-dim)" stroke-width="2" />
    <!-- 铁芯环形微高光环带 -->
    <circle :cx="cx" :cy="cy" :r="(rIn + rOut) / 2" fill="none" stroke="rgba(148, 163, 184, 0.10)" :stroke-width="rOut - rIn - 8" />
    <!-- 有效副绕组区间（n2：电刷至共用下端）柔金底晕 -->
    <path :d="activeArcPath" fill="none" stroke="rgba(226, 168, 70, 0.14)" :stroke-width="rOut - rIn - 8" stroke-linecap="butt" />
    <!-- 内圆孔 -->
    <circle :cx="cx" :cy="cy" :r="rIn" fill="var(--c-bg)" stroke="var(--c-text-dim)" stroke-width="1.8" />

    <!-- ════════════════════════════════════════════════
         2. 绕组（52 匝均匀缠绕在铁芯上，左侧留裸露铁芯缺口）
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
    <!-- 绕组最外沿导电滑道细线 -->
    <path
      :d="`M ${inTopStart.x.toFixed(1)} ${inTopStart.y.toFixed(1)} A ${rOut - 2} ${rOut - 2} 0 1 1 ${inBotStart.x.toFixed(1)} ${inBotStart.y.toFixed(1)}`"
      fill="none"
      stroke="rgba(251, 191, 36, 0.35)"
      stroke-width="1.2"
    />

    <!-- ════════════════════════════════════════════════
         3. 左输入 U₁ 与右输出 U₂ 电路连线
    ════════════════════════════════════════════════ -->
    <!-- U₁ 输入线（接绕组首尾两端） -->
    <g fill="none" stroke="var(--c-text)" stroke-width="1.9" stroke-linecap="round">
      <path :d="`M ${inTopStart.x.toFixed(1)} ${inTopStart.y.toFixed(1)} H ${termInTop.x}`" />
      <path :d="`M ${inBotStart.x.toFixed(1)} ${inBotStart.y.toFixed(1)} H ${termInBot.x}`" />
    </g>
    <circle :cx="inTopStart.x" :cy="inTopStart.y" r="2.6" fill="var(--c-accent)" />
    <circle :cx="inBotStart.x" :cy="inBotStart.y" r="2.6" fill="var(--c-accent)" />

    <!-- U₂ 共用下端线（自绕组下端共用节点引向 U₂ 下接线柱，完全绕开环形铁芯） -->
    <path
      :d="`M ${commonNode.x} ${commonNode.y} V 288 H 404 V ${termOutBot.y} H ${termOutBot.x}`"
      fill="none"
      stroke="var(--c-text)"
      stroke-width="1.9"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle :cx="commonNode.x" :cy="commonNode.y" r="3.4" fill="var(--c-text)" />

    <!-- U₂ 电刷上端线 -->
    <path :d="outTopWirePath" fill="none" stroke="var(--c-text)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />

    <!-- 左右四个接线端子圆圈 -->
    <g fill="var(--c-bg)" stroke="var(--c-text)" stroke-width="1.8">
      <circle :cx="termInTop.x" :cy="termInTop.y" r="3.5" />
      <circle :cx="termInBot.x" :cy="termInBot.y" r="3.5" />
      <circle :cx="termOutTop.x" :cy="termOutTop.y" r="3.5" />
      <circle :cx="termOutBot.x" :cy="termOutBot.y" r="3.5" />
    </g>

    <!-- ════════════════════════════════════════════════
         4. 中心旋钮、绝缘旋转臂与外侧“指向最外侧线圈”的箭头触头
    ════════════════════════════════════════════════ -->
    <g class="cursor-grab active:cursor-grabbing" @pointerdown="onPointerDown">
      <!-- 电刷绝缘旋转臂（连接中心转轴到外侧触头支架） -->
      <line
        :x1="brushGeom.armStart.x"
        :y1="brushGeom.armStart.y"
        :x2="brushGeom.armEnd.x"
        :y2="brushGeom.armEnd.y"
        stroke="#0f172a"
        stroke-width="8"
        stroke-linecap="round"
      />
      <line
        :x1="brushGeom.armStart.x"
        :y1="brushGeom.armStart.y"
        :x2="brushGeom.armEnd.x"
        :y2="brushGeom.armEnd.y"
        stroke="var(--c-physics)"
        stroke-width="3.6"
        stroke-linecap="round"
        opacity="0.9"
      />

      <!-- 线圈外侧的触头滑块横梁 -->
      <line
        :x1="brushGeom.bracketA.x"
        :y1="brushGeom.bracketA.y"
        :x2="brushGeom.bracketB.x"
        :y2="brushGeom.bracketB.y"
        stroke="var(--c-physics)"
        stroke-width="4"
        stroke-linecap="round"
      />

      <!-- 箭头触头：位于线圈外侧，箭尖径向朝内精准指向并压在线圈最外侧 -->
      <g filter="url(#var-glow)">
        <line
          :x1="brushGeom.tail.x"
          :y1="brushGeom.tail.y"
          :x2="(brushGeom.tip.x + brushGeom.tail.x) / 2"
          :y2="(brushGeom.tip.y + brushGeom.tail.y) / 2"
          stroke="var(--c-physics)"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <polygon :points="brushGeom.arrowPoints" fill="var(--c-physics)" />
      </g>

      <!-- 接触亮点（标示电刷尖端压接点） -->
      <circle :cx="brushGeom.tip.x" :cy="brushGeom.tip.y" r="2.6" fill="#fef3c7" />

      <!-- 中心旋钮（可拖拽旋转调压） -->
      <circle :cx="cx" :cy="cy" :r="hubR" fill="var(--c-surface-solid)" stroke="var(--c-accent)" stroke-width="2.2" />
      <circle :cx="cx" :cy="cy" :r="hubR - 5" fill="rgba(15, 23, 42, 0.72)" stroke="rgba(148, 163, 184, 0.35)" stroke-width="1" />
      <!-- 旋钮指针刻度条 -->
      <line :x1="cx" :y1="cy" :x2="brushGeom.knobLineEnd.x" :y2="brushGeom.knobLineEnd.y" stroke="var(--c-physics)" stroke-width="2.4" stroke-linecap="round" />
      <circle :cx="cx" :cy="cy" r="3.4" fill="var(--c-physics)" />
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
    <text x="470" y="163" text-anchor="start" font-size="16" font-weight="700" fill="var(--c-physics)">
      <tspan font-family="KaTeX_Math, serif" font-style="italic">U</tspan>
      <tspan dy="4" font-size="11.5" font-family="KaTeX_Main, serif">2</tspan>
    </text>

    <!-- 部件引线标注 -->
    <g fill="none" stroke="var(--c-text-dim)" stroke-width="1.2" stroke-linecap="round">
      <!-- 绕组标注引线 -->
      <path d="M 164 88 L 198 106" />
      <!-- 环形铁芯标注引线（避开 y=288 导线） -->
      <path :d="`M ${cx} ${cy + rOut + 2} V 256`" />
      <!-- 电刷标注引线 -->
      <path d="M 218 46 L 248 64" stroke="var(--c-physics)" opacity="0.75" />
    </g>

    <text x="158" y="88" text-anchor="end" font-size="14" fill="var(--c-text-dim)">绕组</text>
    <text :x="cx" y="271" text-anchor="middle" font-size="14" fill="var(--c-text-dim)">环形铁芯</text>
    <text x="212" y="47" text-anchor="end" font-size="14" font-weight="600" fill="var(--c-physics)">电刷（滑动触头）</text>
  </svg>
</template>
