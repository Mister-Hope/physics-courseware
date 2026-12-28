<script setup lang="ts">
/**
 * 第 5 页：库仑扭秤（9-text.md 行 115–116）
 *
 * 细银丝的下端悬挂一根绝缘棒：一端是小球 A、另一端通过物体 B 使棒平衡（悬丝自然状态）。 带电的金属小球 C 与 A 带同种电荷；C 靠近 A 时，A 因斥力远离（图上用虚线"被推开的位置"+ 力箭头 F 表示）。 扭转悬丝（扭转顶部旋钮）使 A 回到初始位置并静止，**扭转的角度可以比较力的大小**。
 *
 * 装置不画数值：教材没给 r、F 的数值 ⇒ 屏幕上只有符号（A、B、C、F、θ）。 视觉：玻璃罩、金属顶座与底座、滚花旋钮、带高光的银丝、黄铜横梁、陶瓷质感带电球。
 */
const { showForce = false, showTwistAngle = false } = defineProps<{
  showForce?: boolean;
  showTwistAngle?: boolean;
}>();

const VB_W = 560;
const VB_H = 300;

/** 悬丝的固定端（扭转旋钮）与下端（绝缘棒中点，棒的转轴） */
const HEAD = { x: 300, y: 42 };
const PIVOT = { x: 300, y: 116 };
/** 绝缘棒两端的小球 A 与配重 B（关于转轴对称，棒处于平衡） */
const A = { x: 152, y: 166 };
const B = { x: 448, y: 66 };
/** 带电体 C（与 A 等高，位于 A 的外侧） */
const C = { x: 62, y: 166 };

/** 旋钮指针：未扭转时指向右侧；扭转过 θ 之后偏下 20° */
const pointerRef = { x: HEAD.x + 42, y: HEAD.y };
const pointerTurned = { x: HEAD.x + 42 * Math.cos((20 * Math.PI) / 180), y: HEAD.y + 42 * Math.sin((20 * Math.PI) / 180) };

const pct = (x: number, y: number): { xPercent: number; yPercent: number } => ({
  xPercent: (x / VB_W) * 100,
  yPercent: (y / VB_H) * 100,
});

/** 横梁上的木纹/金属高光：一条从 A 端到 B 端略偏上方的细线 */
const BEAM_HL = { x1: 164, y1: 163, x2: 438, y2: 68 };
</script>

<template>
  <div class="tb-host">
    <svg viewBox="0 0 560 300" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <!-- 玻璃罩：上亮下暗的薄雾，让内部器件更通透 -->
        <linearGradient id="tb-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--c-neutral-300)" stop-opacity="0.16" />
          <stop offset="0.45" stop-color="var(--c-neutral-300)" stop-opacity="0.03" />
          <stop offset="1" stop-color="var(--c-surface-solid)" stop-opacity="0.22" />
        </linearGradient>
        <linearGradient id="tb-glass-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--c-neutral-200)" stop-opacity="0.85" />
          <stop offset="0.5" stop-color="var(--c-neutral-500)" stop-opacity="0.55" />
          <stop offset="1" stop-color="var(--c-neutral-700)" stop-opacity="0.65" />
        </linearGradient>
        <!-- 金属顶座 / 底座 -->
        <linearGradient id="tb-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--c-neutral-200)" stop-opacity="0.95" />
          <stop offset="0.45" stop-color="var(--c-neutral-500)" />
          <stop offset="1" stop-color="var(--c-neutral-700)" />
        </linearGradient>
        <linearGradient id="tb-knob" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--c-neutral-200)" />
          <stop offset="0.5" stop-color="var(--c-neutral-500)" />
          <stop offset="1" stop-color="var(--c-neutral-700)" />
        </linearGradient>
        <!-- 黄铜横梁 -->
        <linearGradient id="tb-beam" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stop-color="var(--c-accent)" />
          <stop offset="0.42" stop-color="var(--c-gold)" />
          <stop offset="0.62" stop-color="var(--c-accent-light)" />
          <stop offset="1" stop-color="var(--c-accent)" />
        </linearGradient>
        <!-- 带正电的小球：中心亮、边缘深，像上过釉的金属球 -->
        <radialGradient id="tb-pos" cx="0.34" cy="0.3" r="0.75">
          <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.95" />
          <stop offset="0.28" stop-color="var(--c-danger)" stop-opacity="0.95" />
          <stop offset="0.78" stop-color="var(--c-danger)" />
          <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0.55" />
        </radialGradient>
        <!-- 配重 B：锡灰色金属球 -->
        <radialGradient id="tb-weight" cx="0.34" cy="0.3" r="0.78">
          <stop offset="0" stop-color="var(--c-neutral-200)" stop-opacity="0.95" />
          <stop offset="0.45" stop-color="var(--c-neutral-500)" />
          <stop offset="1" stop-color="var(--c-neutral-700)" />
        </radialGradient>
        <!-- 细银丝：中间亮、两侧暗 -->
        <linearGradient id="tb-wire" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="var(--c-neutral-500)" />
          <stop offset="0.5" stop-color="var(--c-neutral-200)" />
          <stop offset="1" stop-color="var(--c-neutral-600)" />
        </linearGradient>
        <radialGradient id="tb-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stop-color="var(--c-danger)" stop-opacity="0.38" />
          <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- 玻璃容器：薄壁、柔和反光与底部折射 -->
      <rect x="24" y="48" width="480" height="204" rx="26" fill="url(#tb-glass)" />
      <rect x="24" y="48" width="480" height="204" rx="26" fill="none" stroke="url(#tb-glass-edge)" stroke-width="2" />
      <path d="M 52 86 C 52 68 66 60 88 60" fill="none" stroke="var(--c-neutral-50)" stroke-width="2.4" stroke-linecap="round" opacity="0.55" />
      <path d="M 36 112 C 35 96 40 80 50 68" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.4" stroke-linecap="round" opacity="0.28" />
      <path d="M 462 60 C 484 64 498 82 500 104" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.8" stroke-linecap="round" opacity="0.22" />
      <path
        d="M 40 230 C 70 244 112 248 160 248 L 380 248 C 430 248 472 242 492 228"
        fill="none"
        stroke="var(--c-neutral-200)"
        stroke-width="1.2"
        opacity="0.25"
      />

      <!-- 底座：配重台、橡胶脚垫 -->
      <rect x="66" y="252" width="388" height="20" rx="8" fill="url(#tb-metal)" opacity="0.92" />
      <rect x="76" y="255" width="368" height="3" rx="1.5" fill="var(--c-neutral-50)" opacity="0.45" />
      <rect x="108" y="272" width="40" height="8" rx="4" fill="var(--c-neutral-700)" opacity="0.9" />
      <rect x="372" y="272" width="40" height="8" rx="4" fill="var(--c-neutral-700)" opacity="0.9" />

      <!-- 顶部固定座、滚花旋钮 -->
      <rect x="244" y="8" width="112" height="16" rx="6" fill="url(#tb-metal)" />
      <rect x="252" y="10" width="96" height="2.4" rx="1.2" fill="var(--c-neutral-50)" opacity="0.45" />
      <circle cx="256" cy="16" r="2.2" fill="var(--c-neutral-700)" />
      <circle cx="344" cy="16" r="2.2" fill="var(--c-neutral-700)" />
      <circle :cx="HEAD.x" :cy="HEAD.y" r="13" fill="url(#tb-knob)" stroke="var(--c-neutral-300)" stroke-width="1.2" />
      <circle :cx="HEAD.x" :cy="HEAD.y" r="13" fill="none" stroke="var(--c-neutral-700)" stroke-width="2.4" stroke-dasharray="1.4 3.2" opacity="0.65" />
      <circle :cx="HEAD.x" :cy="HEAD.y" r="6.2" fill="var(--c-neutral-700)" opacity="0.55" />

      <!-- 细银丝：自然状态竖直 -->
      <line :x1="HEAD.x" :y1="HEAD.y + 12" :x2="PIVOT.x" :y2="PIVOT.y" stroke="var(--c-neutral-700)" stroke-width="2.6" stroke-linecap="round" opacity="0.7" />
      <line :x1="HEAD.x - 0.6" :y1="HEAD.y + 12" :x2="PIVOT.x - 0.6" :y2="PIVOT.y" stroke="url(#tb-wire)" stroke-width="1.4" stroke-linecap="round" />
      <!-- 悬点小夹头 -->
      <rect :x="PIVOT.x - 5" :y="PIVOT.y - 3" width="10" height="6" rx="2" fill="var(--c-neutral-300)" />
      <circle :cx="PIVOT.x" :cy="PIVOT.y" r="3.2" fill="var(--c-neutral-200)" stroke="var(--c-neutral-600)" stroke-width="0.8" />

      <!-- 黄铜横梁（A—转轴—B）：高光 + 芯线 -->
      <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="var(--c-neutral-900)" stroke-width="6.4" stroke-linecap="round" opacity="0.55" />
      <line :x1="A.x" :y1="A.y" :x2="B.x" :y2="B.y" stroke="url(#tb-beam)" stroke-width="4" stroke-linecap="round" />
      <line
        :x1="BEAM_HL.x1"
        :y1="BEAM_HL.y1"
        :x2="BEAM_HL.x2"
        :y2="BEAM_HL.y2"
        stroke="var(--c-accent-light)"
        stroke-width="1.1"
        stroke-linecap="round"
        opacity="0.85"
      />
      <circle :cx="A.x" :cy="A.y" r="5.4" fill="var(--c-neutral-600)" />
      <circle :cx="B.x" :cy="B.y" r="5.4" fill="var(--c-neutral-600)" />

      <!-- 带电小球 A：同种电荷的柔光 -->
      <circle :cx="A.x" :cy="A.y" r="30" fill="url(#tb-halo)" />
      <circle :cx="A.x" :cy="A.y" r="16" fill="url(#tb-pos)" stroke="var(--c-danger)" stroke-width="1.2" />
      <ellipse :cx="A.x - 5.4" :cy="A.y - 6.4" rx="5.2" ry="3.2" fill="var(--c-neutral-50)" opacity="0.55" transform="rotate(-28 152 160)" />
      <text
        :x="A.x"
        :y="A.y + 1"
        text-anchor="middle"
        dominant-baseline="central"
        font-family="KaTeX_Main"
        font-weight="bold"
        font-size="18"
        fill="var(--c-neutral-900)"
      >
        +
      </text>
      <text :x="A.x" :y="202" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text)">A</text>

      <!-- 配重 B -->
      <circle :cx="B.x" :cy="B.y" r="13" fill="url(#tb-weight)" stroke="var(--c-neutral-500)" stroke-width="1" />
      <ellipse :cx="B.x - 4.2" :cy="B.y - 5" rx="4" ry="2.4" fill="var(--c-neutral-50)" opacity="0.55" transform="rotate(-28 443 61)" />
      <path :d="`M ${B.x - 5} ${B.y + 11} L ${B.x + 5} ${B.y + 11}`" stroke="var(--c-neutral-500)" stroke-width="1.6" stroke-linecap="round" />
      <text :x="B.x - 3" :y="B.y + 36" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text-dim)">B</text>

      <!-- 带电体 C -->
      <circle :cx="C.x" :cy="C.y" r="30" fill="url(#tb-halo)" />
      <circle :cx="C.x" :cy="C.y" r="16" fill="url(#tb-pos)" stroke="var(--c-danger)" stroke-width="1.2" />
      <ellipse :cx="C.x - 5.4" :cy="C.y - 6.4" rx="5.2" ry="3.2" fill="var(--c-neutral-50)" opacity="0.55" transform="rotate(-28 62 160)" />
      <text
        :x="C.x"
        :y="C.y + 1"
        text-anchor="middle"
        dominant-baseline="central"
        font-family="KaTeX_Main"
        font-weight="bold"
        font-size="18"
        fill="var(--c-neutral-900)"
      >
        +
      </text>
      <text :x="C.x" :y="202" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text)">C</text>

      <!-- 被推开的位置（虚影）与斥力 F -->
      <g v-if="showForce">
        <circle cx="208" cy="166" r="22" fill="var(--c-danger)" opacity="0.08" />
        <circle cx="208" cy="166" r="16" fill="none" stroke="var(--c-danger)" stroke-width="1.8" stroke-dasharray="5.5 4.5" opacity="0.9" />
        <text x="208" y="167" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-size="16" fill="var(--c-danger)" opacity="0.75">
          +
        </text>
        <line x1="176" y1="166" x2="186" y2="166" stroke="var(--c-force)" stroke-width="11" stroke-linecap="round" opacity="0.14" />
        <CourseArrow :from="{ x: A.x + 12, y: A.y }" :to="{ x: 188, y: 166 }" stroke="var(--c-force)" stroke-width="3.4" label="F" :label-dy="24" />
      </g>

      <!-- 扭转角 θ：虚线为自然方向，金色指针为扭转后 -->
      <g v-if="showTwistAngle">
        <line :x1="HEAD.x" :y1="HEAD.y" :x2="pointerRef.x" :y2="pointerRef.y" stroke="var(--c-neutral-500)" stroke-width="1.4" stroke-dasharray="5 5" />
        <path
          :d="`M ${pointerRef.x} ${pointerRef.y} A 42 42 0 0 1 ${pointerTurned.x.toFixed(1)} ${pointerTurned.y.toFixed(1)}`"
          fill="none"
          stroke="var(--c-accent)"
          stroke-width="3.6"
          stroke-linecap="round"
          opacity="0.16"
        />
        <line :x1="HEAD.x" :y1="HEAD.y" :x2="pointerTurned.x" :y2="pointerTurned.y" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
        <circle :cx="pointerTurned.x" :cy="pointerTurned.y" r="3" fill="var(--c-accent)" />
        <path
          :d="`M ${pointerRef.x} ${pointerRef.y} A 42 42 0 0 1 ${pointerTurned.x.toFixed(1)} ${pointerTurned.y.toFixed(1)}`"
          fill="none"
          stroke="var(--c-accent)"
          stroke-width="1.8"
          stroke-linecap="round"
        />
      </g>
    </svg>
    <ChartLabel v-bind="pct(376, 62)" :parts="[{ tex: '\\theta' }]" :visible="showTwistAngle" :size="18" color="var(--c-accent)" />
  </div>
</template>

<style scoped>
.tb-host {
  position: relative;
  width: 100%;
}

.tb-host > svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
