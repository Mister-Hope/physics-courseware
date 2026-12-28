<script setup lang="ts">
/**
 * 整页示意图（820×240，五个情形排两行，横向拉长压高度）：作用力与反作用力做的功没有必然关系。 颜色约定：绿＝正功（--c-ok）、红＝负功（--c-danger）、灰＝不做功（--c-text-dim）。 甲 一对静摩擦力（叠放物块一起加速）：一正一负 乙 两块磁铁 N 极相斥、松手后各自远离：都做正功 丙
 * 按住一块磁铁、只放另一块：一个做正功、一个不做功 丁 两物块相互压紧、被反向拉开：它们之间的滑动摩擦力都做负功 戊 拉着桌子在地面上拖行：地面对桌子的摩擦力做负功、桌子对地面的摩擦力不做功 分步（页面传 `:step="$clicks"`）：step ≥ 1 出甲，step ≥ 2 出乙丙，step ≥ 3
 * 出丁戊。 力都从各物体的几何中心出发（成对摩擦力求清楚各自作用在哪个物块上）。
 */
const { step = 0 } = defineProps<{
  /** 当前点击步数（页面传 $clicks） */
  step?: number;
}>();
</script>

<template>
  <svg viewBox="0 0 820 240" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五组作用力与反作用力做功情形的示意图">
    <defs>
      <!-- 深空观测卡片：渐变底、描边、微点纹理与柔光 -->
      <linearGradient id="ipw-card" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#162a50" />
        <stop offset="0.55" stop-color="#0d1a35" />
        <stop offset="1" stop-color="#091327" />
      </linearGradient>
      <linearGradient id="ipw-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.62" />
        <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.7" />
      </linearGradient>
      <pattern id="ipw-dots" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="0.85" fill="#bfdbfe" opacity="0.17" />
      </pattern>
      <radialGradient id="ipw-halo-warm" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.24" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ipw-halo-cool" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.24" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="ipw-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7dd3fc" />
        <stop offset="0.42" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <linearGradient id="ipw-body-soft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5b8fd9" />
        <stop offset="1" stop-color="#28477d" />
      </linearGradient>
      <linearGradient id="ipw-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f6c879" />
        <stop offset="0.45" stop-color="#d99a4a" />
        <stop offset="1" stop-color="#8f5620" />
      </linearGradient>
      <linearGradient id="ipw-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.62" />
        <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
      </linearGradient>
      <!-- 条形磁铁的外形：圆角只在两端，中间是一条直缝（用 clipPath 保证中间不出现凹口） -->
      <clipPath id="ipw-magnet">
        <rect x="338" y="54" width="60" height="30" rx="6" />
        <rect x="412" y="54" width="60" height="30" rx="6" />
        <rect x="612" y="52" width="60" height="30" rx="6" />
        <rect x="686" y="52" width="60" height="30" rx="6" />
      </clipPath>
    </defs>
    <!-- ==================== 甲：一对静摩擦力（叠放一起加速） ==================== -->
    <g v-if="step >= 1">
      <rect x="14" y="10" width="256" height="118" rx="16" fill="url(#ipw-card)" stroke="url(#ipw-rim)" stroke-width="1.3" />
      <rect x="14" y="10" width="256" height="118" rx="16" fill="url(#ipw-dots)" />
      <ellipse class="ipw-glow" cx="150" cy="80" rx="108" ry="56" fill="url(#ipw-halo-cool)" />
      <rect x="228" y="18" width="32" height="24" rx="12" fill="#e2a846" fill-opacity="0.16" stroke="#e2a846" stroke-opacity="0.65" />
      <text x="244" y="35" text-anchor="middle" font-size="15" font-weight="700" fill="#fde68a">甲</text>
      <SurfaceHatch :from="{ x: 30, y: 112 }" :to="{ x: 230, y: 112 }" side="below" :thickness="7" :gap="14" />
      <rect x="72" y="82" width="90" height="30" rx="7" fill="url(#ipw-body-soft)" stroke="#93c5fd" stroke-width="1.8" />
      <rect x="78" y="86" width="78" height="4" rx="2" fill="#ffffff" opacity="0.34" />
      <rect x="84" y="52" width="66" height="30" rx="7" fill="url(#ipw-body)" stroke="#bfdbfe" stroke-width="1.8" />
      <rect x="90" y="56" width="54" height="4" rx="2" fill="#ffffff" opacity="0.42" />
      <CourseArrow :from="{ x: 34, y: 38 }" :to="{ x: 70, y: 38 }" stroke="var(--c-velocity)" :stroke-width="2.4" stroke-dasharray="7 5" />
      <CourseArrow :from="{ x: 117, y: 67 }" :to="{ x: 173, y: 67 }" stroke="var(--c-ok)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 117, y: 97 }" :to="{ x: 61, y: 97 }" stroke="var(--c-danger)" :stroke-width="3.2" />
    </g>
    <!-- ==================== 乙：两磁铁 N 极相斥、松手 ==================== -->
    <g v-if="step >= 2">
      <rect x="282" y="10" width="256" height="118" rx="16" fill="url(#ipw-card)" stroke="url(#ipw-rim)" stroke-width="1.3" />
      <rect x="282" y="10" width="256" height="118" rx="16" fill="url(#ipw-dots)" />
      <ellipse class="ipw-glow" cx="410" cy="69" rx="112" ry="48" fill="url(#ipw-halo-warm)" />
      <rect x="496" y="18" width="32" height="24" rx="12" fill="#e2a846" fill-opacity="0.16" stroke="#e2a846" stroke-opacity="0.65" />
      <text x="512" y="35" text-anchor="middle" font-size="15" font-weight="700" fill="#fde68a">乙</text>
      <!-- 条形磁铁（60×30）：红＝N、蓝＝S，中间是直缝、圆角只在两端；极名用白字 -->
      <g clip-path="url(#ipw-magnet)">
        <rect x="338" y="54" width="30" height="30" fill="#1d6fd8" />
        <rect x="368" y="54" width="30" height="30" fill="#dc3f4a" />
        <rect x="412" y="54" width="30" height="30" fill="#dc3f4a" />
        <rect x="442" y="54" width="30" height="30" fill="#1d6fd8" />
        <rect x="612" y="52" width="30" height="30" fill="#1d6fd8" />
        <rect x="642" y="52" width="30" height="30" fill="#dc3f4a" />
        <rect x="686" y="52" width="30" height="30" fill="#dc3f4a" />
        <rect x="716" y="52" width="30" height="30" fill="#1d6fd8" />
        <rect x="338" y="54" width="134" height="11" fill="url(#ipw-sheen)" opacity="0.45" />
        <rect x="612" y="52" width="134" height="11" fill="url(#ipw-sheen)" opacity="0.45" />
      </g>
      <rect x="338" y="54" width="60" height="30" rx="6" fill="none" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1.6" />
      <rect x="412" y="54" width="60" height="30" rx="6" fill="none" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1.6" />
      <line x1="368" y1="54" x2="368" y2="84" stroke="#0f172a" stroke-width="1.2" opacity="0.4" />
      <line x1="442" y1="54" x2="442" y2="84" stroke="#0f172a" stroke-width="1.2" opacity="0.4" />
      <text x="353" y="75" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">S</text>
      <text x="383" y="75" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">N</text>
      <text x="427" y="75" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">N</text>
      <text x="457" y="75" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">S</text>
      <CourseArrow :from="{ x: 368, y: 69 }" :to="{ x: 314, y: 69 }" stroke="var(--c-ok)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 442, y: 69 }" :to="{ x: 496, y: 69 }" stroke="var(--c-ok)" :stroke-width="3.2" />
    </g>
    <!-- ==================== 丙：按住一块磁铁 ==================== -->
    <g v-if="step >= 2">
      <rect x="550" y="10" width="256" height="118" rx="16" fill="url(#ipw-card)" stroke="url(#ipw-rim)" stroke-width="1.3" />
      <rect x="550" y="10" width="256" height="118" rx="16" fill="url(#ipw-dots)" />
      <ellipse class="ipw-glow" cx="678" cy="68" rx="110" ry="46" fill="url(#ipw-halo-cool)" />
      <rect x="764" y="18" width="32" height="24" rx="12" fill="#e2a846" fill-opacity="0.16" stroke="#e2a846" stroke-opacity="0.65" />
      <text x="780" y="35" text-anchor="middle" font-size="15" font-weight="700" fill="#fde68a">丙</text>
      <!-- 左边的磁铁被按住（N 极朝右）、右边磁铁的 N 极朝左 ⇒ 互相排斥 -->
      <rect x="612" y="52" width="60" height="30" rx="6" fill="none" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1.6" />
      <rect x="686" y="52" width="60" height="30" rx="6" fill="none" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1.6" />
      <line x1="642" y1="52" x2="642" y2="82" stroke="#0f172a" stroke-width="1.2" opacity="0.4" />
      <line x1="716" y1="52" x2="716" y2="82" stroke="#0f172a" stroke-width="1.2" opacity="0.4" />
      <text x="627" y="73" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">S</text>
      <text x="657" y="73" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">N</text>
      <text x="701" y="73" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">N</text>
      <text x="731" y="73" text-anchor="middle" font-family="KaTeX_Main" font-size="15" font-weight="700" fill="#fff">S</text>
      <line x1="643" y1="24" x2="643" y2="42" stroke="#cbd5e1" stroke-width="3" />
      <line x1="628" y1="42" x2="658" y2="42" stroke="#e2e8f0" stroke-width="3.6" />
      <CourseArrow :from="{ x: 642, y: 67 }" :to="{ x: 588, y: 67 }" stroke="var(--c-text-dim)" :stroke-width="3" />
      <CourseArrow :from="{ x: 716, y: 67 }" :to="{ x: 770, y: 67 }" stroke="var(--c-ok)" :stroke-width="3.2" />
    </g>
    <!-- ==================== 丁：两物块被反向拉开（滑动摩擦力都做负功） ==================== -->
    <g v-if="step >= 3">
      <rect x="112" y="138" width="288" height="101" rx="16" fill="url(#ipw-card)" stroke="url(#ipw-rim)" stroke-width="1.3" />
      <rect x="112" y="138" width="288" height="101" rx="16" fill="url(#ipw-dots)" />
      <ellipse class="ipw-glow" cx="266" cy="198" rx="118" ry="46" fill="url(#ipw-halo-cool)" />
      <rect x="358" y="145" width="32" height="24" rx="12" fill="#e2a846" fill-opacity="0.16" stroke="#e2a846" stroke-opacity="0.65" />
      <text x="374" y="162" text-anchor="middle" font-size="15" font-weight="700" fill="#fde68a">丁</text>
      <SurfaceHatch :from="{ x: 146, y: 228 }" :to="{ x: 350, y: 228 }" side="below" :thickness="7" :gap="14" />
      <rect x="200" y="170" width="66" height="58" rx="8" fill="url(#ipw-body-soft)" stroke="#93c5fd" stroke-width="1.8" />
      <rect x="266" y="170" width="66" height="58" rx="8" fill="url(#ipw-body-soft)" stroke="#93c5fd" stroke-width="1.8" />
      <rect x="207" y="175" width="52" height="4" rx="2" fill="#ffffff" opacity="0.28" />
      <rect x="273" y="175" width="52" height="4" rx="2" fill="#ffffff" opacity="0.28" />
      <CourseArrow :from="{ x: 200, y: 185 }" :to="{ x: 156, y: 185 }" stroke="var(--c-text-dim)" :stroke-width="2.4" />
      <CourseArrow :from="{ x: 332, y: 185 }" :to="{ x: 376, y: 185 }" stroke="var(--c-text-dim)" :stroke-width="2.4" />
      <CourseArrow :from="{ x: 233, y: 209 }" :to="{ x: 289, y: 209 }" stroke="var(--c-danger)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 299, y: 188 }" :to="{ x: 243, y: 188 }" stroke="var(--c-danger)" :stroke-width="3.2" />
    </g>
    <!-- ==================== 戊：拉桌子在地面拖行 ==================== -->
    <g v-if="step >= 3">
      <rect x="420" y="138" width="288" height="101" rx="16" fill="url(#ipw-card)" stroke="url(#ipw-rim)" stroke-width="1.3" />
      <rect x="420" y="138" width="288" height="101" rx="16" fill="url(#ipw-dots)" />
      <ellipse class="ipw-glow" cx="548" cy="196" rx="118" ry="46" fill="url(#ipw-halo-warm)" />
      <rect x="666" y="145" width="32" height="24" rx="12" fill="#e2a846" fill-opacity="0.16" stroke="#e2a846" stroke-opacity="0.65" />
      <text x="682" y="162" text-anchor="middle" font-size="15" font-weight="700" fill="#fde68a">戊</text>
      <SurfaceHatch :from="{ x: 412, y: 228 }" :to="{ x: 616, y: 228 }" side="below" :thickness="7" :gap="14" />
      <line x1="514" y1="212" x2="510" y2="228" stroke="#c98b45" stroke-width="4" stroke-linecap="round" />
      <line x1="586" y1="212" x2="590" y2="228" stroke="#c98b45" stroke-width="4" stroke-linecap="round" />
      <rect x="500" y="170" width="100" height="42" rx="9" fill="url(#ipw-wood)" stroke="#fde68a" stroke-opacity="0.58" stroke-width="1.6" />
      <rect x="510" y="175" width="80" height="4" rx="2" fill="#ffffff" opacity="0.38" />
      <line x1="512" y1="188" x2="588" y2="188" stroke="#7c3f12" stroke-opacity="0.35" stroke-width="1.2" />
      <CourseArrow
        :from="{ x: 592, y: 160 }"
        :to="{ x: 638, y: 160 }"
        stroke="var(--c-velocity)"
        :stroke-width="2.4"
        stroke-dasharray="7 5"
        label="v"
        :label-dy="-10"
      />
      <CourseArrow :from="{ x: 514, y: 228 }" :to="{ x: 464, y: 228 }" stroke="var(--c-danger)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 586, y: 236 }" :to="{ x: 636, y: 236 }" stroke="var(--c-text-dim)" :stroke-width="3" />
    </g>
  </svg>
</template>

<style scoped>
.ipw-glow {
  animation: ipw-breathe 4.8s ease-in-out infinite;
}

@keyframes ipw-breathe {
  0%,
  100% {
    opacity: 0.68;
  }

  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ipw-glow {
    animation: none;
  }
}
</style>
