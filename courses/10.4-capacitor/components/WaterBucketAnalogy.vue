<script setup lang="ts">
import { ref, computed, onUnmounted } from "vue";

const level = ref(0);
const animating = ref(false);
const dragging = ref(false);

const parseHexPair = (hex: string): { r: number; g: number; b: number } => ({
  r: Number.parseInt(hex.slice(0, 2), 16),
  g: Number.parseInt(hex.slice(2, 4), 16),
  b: Number.parseInt(hex.slice(4, 6), 16),
});

const interpolateColor = (color1: string, color2: string, factor: number): string => {
  const a = parseHexPair(color1);
  const b = parseHexPair(color2);
  const r = Math.round(a.r + factor * (b.r - a.r));
  const g = Math.round(a.g + factor * (b.g - a.g));
  const blueVal = Math.round(a.b + factor * (b.b - a.b));
  return `rgb(${r},${g},${blueVal})`;
};

// 极板颜色：灰→红/蓝 渐变（与其他组件一致）
const upperColor = computed(() => interpolateColor("475569", "ef4444", level.value));
const lowerColor = computed(() => interpolateColor("475569", "3b82f6", level.value));

// 按电压递增依次出现 1→5 个电荷，始终居中
const chargeXs = computed(() => {
  const count = level.value <= 0.02 ? 0 : Math.min(5, Math.max(1, Math.ceil(level.value * 5)));
  const sets = [
    [475],
    [460, 490],
    [448, 475, 502],
    [436, 462, 488, 514],
    [430, 452, 475, 498, 520],
  ];
  return count === 0 ? [] : sets[count - 1];
});
let timer: ReturnType<typeof setInterval> | null = null;
let dragStartY = 0;
let dragStartLevel = 0;
const svgRef = ref<SVGElement | null>(null);

const svgY = (clientY: number): number => {
  if (!svgRef.value) return 223;
  const rect = svgRef.value.getBoundingClientRect();
  const scale = 230 / rect.height;
  return (clientY - rect.top) * scale;
};

const yToLevel = (y: number): number => Math.max(0, Math.min(1, (223 - y) / 131));

const toggle = (): void => {
  if (animating.value) return;
  if (level.value > 0.9) {
    level.value = 0;
    return;
  }
  animating.value = true;
  level.value = 0;
  const steps = 60;
  let step = 0;
  timer = setInterval(() => {
    step += 1;
    const ratio = step / steps;
    level.value = Math.min(1, 1 - Math.exp(-5 * ratio));
    if (step >= steps) {
      if (timer) clearInterval(timer);
      timer = null;
      level.value = 1;
      animating.value = false;
    }
  }, 30);
};

const onPointerDown = ({ clientY, pointerId }: PointerEvent): void => {
  if (animating.value) {
    if (timer) clearInterval(timer);
    timer = null;
    animating.value = false;
  }
  dragging.value = true;
  dragStartY = clientY;
  dragStartLevel = level.value;
  level.value = yToLevel(svgY(clientY));
  if (svgRef.value) svgRef.value.setPointerCapture(pointerId);
};

const onPointerMove = ({ clientY }: PointerEvent): void => {
  if (!dragging.value) return;
  level.value = yToLevel(svgY(clientY));
};

const onPointerUp = ({ clientY }: PointerEvent): void => {
  dragging.value = false;
  if (Math.abs(clientY - dragStartY) < 4) {
    level.value = dragStartLevel;
    toggle();
  }
};

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <div
    class="bucket-root"
    :class="{ 'is-dragging': dragging }"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
  >
    <svg ref="svgRef" viewBox="0 0 680 230" class="block w-full h-auto">
      <!-- ═══════ 左侧：水桶 ═══════ -->
      <text
        x="210"
        y="18"
        text-anchor="middle"
        font-size="14"
        font-weight="800"
        fill="var(--c-text-dim)"
      >
        水桶装水
      </text>

      <path
        d="M 105 55 L 105 215 Q 105 225 115 225 L 305 225 Q 315 225 315 215 L 315 55"
        fill="none"
        stroke="var(--c-neutral-500)"
        stroke-width="3"
      />

      <defs>
        <clipPath id="bC"><rect x="107" y="57" width="206" height="166" rx="2" /></clipPath>
        <linearGradient id="bucket-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.46" />
          <stop offset="0.55" stop-color="var(--c-accent-2)" stop-opacity="0.34" />
          <stop offset="1" stop-color="var(--c-accent-2-glow)" stop-opacity="0.4" />
        </linearGradient>
      </defs>
      <rect
        x="107"
        :y="223 - level * 131"
        width="206"
        :height="level * 131 + 2"
        fill="url(#bucket-water)"
        clip-path="url(#bC)"
      />

      <line
        v-if="level > 0.02"
        x1="108"
        :y1="223 - level * 131"
        x2="314"
        :y2="223 - level * 131"
        stroke="color-mix(in srgb, var(--c-velocity-light) 50%, transparent)"
        stroke-width="1.5"
      />

      <!-- ═══ 水龙头 🚰 ═══ -->
      <!-- 水平管身 -->
      <rect x="60" y="74" width="53" height="13" rx="4" fill="var(--c-neutral-700)" />
      <rect x="61" y="75" width="51" height="11" rx="3.5" fill="var(--c-neutral-600)" />
      <rect
        x="62"
        y="76"
        width="49"
        height="3.5"
        rx="1.5"
        fill="color-mix(in srgb, var(--c-text) 10%, transparent)"
      />

      <!-- 阀门（紧凑） -->
      <rect x="76" y="70" width="11" height="5" rx="1.5" fill="var(--c-neutral-700)" />
      <rect x="80" y="62" width="3" height="9" rx="1" fill="var(--c-neutral-600)" />
      <rect
        x="72"
        y="59"
        width="19"
        height="4"
        rx="1.5"
        fill="var(--c-accent)"
        stroke="color-mix(in srgb, var(--c-accent-glow) 65%, var(--c-bg))"
        stroke-width="0.6"
      />
      <circle
        cx="81.5"
        cy="61"
        r="3"
        fill="var(--c-accent-glow)"
        stroke="color-mix(in srgb, var(--c-accent-glow) 65%, var(--c-bg))"
        stroke-width="0.6"
      />

      <!-- 出水弯管：无外层边框，与管身无缝衔接 -->
      <!-- 弯管从管身内部 x=103 出发，中心线 y=80 -->
      <path
        d="M 103 80 L 114 80 Q 120 80 120 86 L 120 91"
        fill="none"
        stroke="var(--c-neutral-600)"
        stroke-width="11"
        stroke-linecap="round"
      />
      <path
        d="M 104 80 L 113 80 Q 118 80 118 85 L 118 89"
        fill="none"
        stroke="color-mix(in srgb, var(--c-text) 8%, transparent)"
        stroke-width="3"
        stroke-linecap="round"
      />

      <!-- 出水嘴 -->
      <ellipse
        cx="120"
        cy="93"
        rx="5.5"
        ry="2.5"
        fill="var(--c-surface-solid)"
        stroke="var(--c-neutral-700)"
        stroke-width="0.8"
      />
      <ellipse cx="120" cy="93" rx="3.5" ry="1.3" fill="var(--c-neutral-900)" />

      <!-- 水面参考虚线 -->
      <line
        x1="102"
        y1="92"
        x2="315"
        y2="92"
        stroke="var(--c-neutral-500)"
        stroke-width="0.6"
        stroke-dasharray="3,5"
        opacity="0.3"
      />

      <!-- 水滴 -->
      <g v-if="animating && level < 0.9">
        <circle cx="120" cy="98" r="2.8" fill="var(--c-velocity)" opacity="0.55">
          <animate attributeName="cy" from="95" to="220" dur="0.9s" repeatCount="indefinite" />
          <animate attributeName="opacity" from="0.55" to="0" dur="0.9s" repeatCount="indefinite" />
          <animate attributeName="r" from="2.8" to="1.3" dur="0.9s" repeatCount="indefinite" />
        </circle>
        <circle cx="120" cy="103" r="1.8" fill="var(--c-velocity)" opacity="0.25">
          <animate
            attributeName="cy"
            from="101"
            to="220"
            dur="0.9s"
            begin="0.22s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            from="0.25"
            to="0"
            dur="0.9s"
            begin="0.22s"
            repeatCount="indefinite"
          />
        </circle>
      </g>

      <!-- h：桶底 → 水面。
           水量很小时 h≈0，双向箭头会被压成两枚叠在一起的三角（「沙漏」）⇒ 水位不足 13% 时不画这组测量。 -->
      <g v-if="level > 0.13">
        <line
          x1="330"
          y1="223"
          x2="345"
          y2="223"
          stroke="var(--c-neutral-500)"
          stroke-width="1"
          stroke-dasharray="3,3"
        />
        <line
          x1="330"
          :y1="223 - level * 131"
          x2="345"
          :y2="223 - level * 131"
          stroke="var(--c-neutral-500)"
          stroke-width="1"
          stroke-dasharray="3,3"
        />
        <line
          x1="338"
          y1="223"
          x2="338"
          :y2="223 - level * 131"
          stroke="var(--c-accent)"
          stroke-width="2"
        />
        <!-- h 顶端箭头（指向上） -->
        <polygon
          :points="`334,${223 - level * 131 + 8} 338,${223 - level * 131 - 1} 342,${223 - level * 131 + 8}`"
          fill="var(--c-accent)"
        />
        <!-- h 底端箭头（指向下） -->
        <polygon :points="`334,${223 - 8} 338,${223 + 1} 342,${223 - 8}`" fill="var(--c-accent)" />
        <text x="353" :y="223 - level * 65" font-size="14" font-weight="800" fill="var(--c-accent)">
          h
        </text>
      </g>

      <!-- ═══════ 右侧：电容器 ═══════ -->
      <text
        x="480"
        y="18"
        text-anchor="middle"
        font-size="14"
        font-weight="800"
        fill="var(--c-text-dim)"
      >
        电容器充电
      </text>

      <line x1="480" y1="32" x2="480" y2="98" stroke="var(--c-neutral-500)" stroke-width="2" />
      <line x1="480" y1="155" x2="480" y2="220" stroke="var(--c-neutral-500)" stroke-width="2" />

      <line
        x1="415"
        y1="98"
        x2="535"
        y2="98"
        :stroke="upperColor"
        stroke-width="14"
        stroke-linecap="round"
        opacity="0.12"
      />
      <line
        x1="415"
        y1="155"
        x2="535"
        y2="155"
        :stroke="lowerColor"
        stroke-width="14"
        stroke-linecap="round"
        opacity="0.12"
      />
      <line
        x1="415"
        y1="98"
        x2="535"
        y2="98"
        :stroke="upperColor"
        stroke-width="5"
        stroke-linecap="round"
      />
      <line
        x1="415"
        y1="155"
        x2="535"
        y2="155"
        :stroke="lowerColor"
        stroke-width="5"
        stroke-linecap="round"
      />
      <line
        x1="420"
        y1="96.4"
        x2="530"
        y2="96.4"
        stroke="var(--c-neutral-50)"
        stroke-width="1.2"
        opacity="0.22"
      />
      <line
        x1="420"
        y1="153.4"
        x2="530"
        y2="153.4"
        stroke="var(--c-neutral-50)"
        stroke-width="1.2"
        opacity="0.22"
      />

      <text
        v-for="x in chargeXs"
        :key="'+' + x"
        :x="x"
        y="108"
        style="font-size: 14px"
        font-weight="950"
        fill="var(--c-force)"
        text-anchor="middle"
        dominant-baseline="central"
      >
        +
      </text>
      <text
        v-for="x in chargeXs"
        :key="'-' + x"
        :x="x"
        y="145"
        style="font-size: 14px"
        font-weight="950"
        fill="var(--c-velocity)"
        text-anchor="middle"
        dominant-baseline="central"
      >
        −
      </text>

      <!-- U：从两极板中间向上下对称展开。
           充电量很小时 U≈0，双向箭头会压成「沙漏」⇒ 电压不足 30% 时不画箭头（极板位置虚线仍保留）。 -->
      <line
        x1="550"
        y1="98"
        x2="580"
        y2="98"
        stroke="var(--c-neutral-500)"
        stroke-width="1"
        stroke-dasharray="3,3"
      />
      <line
        x1="550"
        y1="155"
        x2="580"
        y2="155"
        stroke="var(--c-neutral-500)"
        stroke-width="1"
        stroke-dasharray="3,3"
      />
      <g v-if="level > 0.3">
        <line
          x1="565"
          :y1="126.5 - level * 28.5"
          :x2="565"
          :y2="126.5 + level * 28.5"
          stroke="var(--c-accent-glow)"
          stroke-width="2.5"
        />
        <!-- U 上端箭头（指向上） -->
        <polygon
          :points="`561,${126.5 - level * 28.5 + 7} 565,${126.5 - level * 28.5 - 1} 569,${126.5 - level * 28.5 + 7}`"
          fill="var(--c-accent-glow)"
        />
        <!-- U 下端箭头（指向下） -->
        <polygon
          :points="`561,${126.5 + level * 28.5 - 7} 565,${126.5 + level * 28.5 + 1} 569,${126.5 + level * 28.5 - 7}`"
          fill="var(--c-accent-glow)"
        />
        <text x="590" y="130" font-size="15" font-weight="800" fill="var(--c-accent-glow)">U</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.bucket-root {
  width: 100%;
  cursor: ns-resize;
  user-select: none;
  touch-action: none;
}

.bucket-root.is-dragging {
  cursor: grabbing;
}

svg text {
  font-family:
    system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
  pointer-events: none !important;
  user-select: none !important;
}
</style>
