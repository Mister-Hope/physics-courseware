<script setup lang="ts">
/** 第 13 页：示波管结构示意（电子枪 → 偏转电极 → 荧光屏）。 step 控制标注出现：1 电子枪、2 偏转电极、3 荧光屏、4 不加电压时的中心亮斑。 视觉：玻璃管壁渐变与反光、金属电子枪（灯丝发光 + 带孔加速阳极）、青色偏转箭头、 荧光屏内侧的荧光粉涂层与亮斑光晕。所有电极、射线与标注位置与原图一致。 */
defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 560 300" width="560" height="300" font-family="Inter, system-ui, sans-serif" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="osc-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.16" />
        <stop offset="0.16" stop-color="var(--c-surface-solid)" stop-opacity="0.3" />
        <stop offset="0.52" stop-color="var(--c-bg-soft)" stop-opacity="0.1" />
        <stop offset="0.86" stop-color="var(--c-surface-solid)" stop-opacity="0.34" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="osc-rim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-200)" stop-opacity="0.85" />
        <stop offset="0.4" stop-color="var(--c-neutral-500)" stop-opacity="0.6" />
        <stop offset="1" stop-color="var(--c-neutral-700)" stop-opacity="0.8" />
      </linearGradient>
      <linearGradient id="osc-steel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.42" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="osc-recess" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-900)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="osc-screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.42" />
        <stop offset="0.28" stop-color="var(--c-sky)" stop-opacity="0.3" />
        <stop offset="0.5" stop-color="var(--c-physics)" stop-opacity="0.3" />
        <stop offset="0.74" stop-color="var(--c-sky)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0.46" />
      </linearGradient>
      <radialGradient id="osc-spot" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.95" />
        <stop offset="0.28" stop-color="var(--c-velocity)" stop-opacity="0.8" />
        <stop offset="0.6" stop-color="var(--c-velocity)" stop-opacity="0.28" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <filter id="osc-soft" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="3" />
      </filter>
      <filter id="osc-glow" x="-120%" y="-120%" width="340%" height="340%">
        <feGaussianBlur stdDeviation="1.8" />
      </filter>
    </defs>

    <!-- 玻璃外壳：先铺内部薄雾，再勾玻璃轮廓 -->
    <path
      d="M 32 116 Q 19 116 19 128 L 19 202 Q 19 214 32 214 L 376 214 Q 388 214 397 219 L 458 247 Q 474 252 474 238 L 474 92 Q 474 78 458 83 L 397 111 Q 388 116 376 116 Z"
      fill="url(#osc-glass)"
    />
    <path
      d="M 32 116 Q 19 116 19 128 L 19 202 Q 19 214 32 214 L 376 214 Q 388 214 397 219 L 458 247 Q 474 252 474 238 L 474 92 Q 474 78 458 83 L 397 111 Q 388 116 376 116 Z"
      fill="none"
      stroke="url(#osc-rim)"
      stroke-width="2.2"
      stroke-linejoin="round"
    />
    <!-- 玻璃反光与内壁的冷色辉光 -->
    <path d="M 34 123 L 372 123 Q 384 123 393 118 L 446 92" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.4" stroke-linecap="round" opacity="0.3" />
    <path d="M 34 126 L 128 126" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.2" stroke-linecap="round" opacity="0.22" />
    <path d="M 46 207 L 248 207" fill="none" stroke="var(--c-velocity)" stroke-width="1.4" stroke-linecap="round" opacity="0.28" />
    <path d="M 288 209 L 374 209 Q 386 209 395 214" fill="none" stroke="var(--c-velocity)" stroke-width="1.3" stroke-linecap="round" opacity="0.2" />
    <path d="M 150 132 L 190 132" fill="none" stroke="var(--c-neutral-50)" stroke-width="1" stroke-linecap="round" opacity="0.16" />

    <!-- 中轴：电子束的直线路径 -->
    <line x1="100" y1="165" x2="466" y2="165" stroke="var(--c-text-dim)" stroke-width="1.1" stroke-dasharray="6 5" stroke-opacity="0.38" />

    <!-- 电子枪：金属屏蔽壳 + 灯丝 + 带孔的阳极 -->
    <rect x="38" y="140" width="56" height="50" rx="11" fill="url(#osc-steel)" stroke="var(--c-neutral-300)" stroke-width="1" />
    <rect x="44" y="146" width="40" height="38" rx="7" fill="url(#osc-recess)" stroke="var(--c-neutral-600)" stroke-width="1" />
    <rect x="44" y="146" width="40" height="2" rx="1" fill="var(--c-neutral-900)" opacity="0.5" />
    <!-- 灯丝（金色加热线圈） -->
    <path d="M 51 153 L 51 177" stroke="var(--c-accent)" stroke-width="4.6" stroke-linecap="round" opacity="0.3" filter="url(#osc-glow)" />
    <path d="M 51 153 L 51 177" stroke="var(--c-accent-light)" stroke-width="2.6" stroke-linecap="round" />
    <path d="M 51 153 L 51 177" stroke="var(--c-accent)" stroke-width="1.2" stroke-linecap="round" />
    <circle cx="53" cy="165" r="1.4" fill="var(--c-neutral-50)" opacity="0.8" />
    <!-- 阴极圆筒与两片加速阳极（中央留孔，电子束穿过） -->
    <rect x="60" y="151" width="7" height="28" rx="2" fill="url(#osc-steel)" opacity="0.9" />
    <rect x="72" y="149" width="4" height="13" rx="1.6" fill="url(#osc-steel)" />
    <rect x="72" y="168" width="4" height="13" rx="1.6" fill="url(#osc-steel)" />
    <rect x="84" y="149" width="4" height="12" rx="1.6" fill="url(#osc-steel)" />
    <rect x="84" y="169" width="4" height="12" rx="1.6" fill="url(#osc-steel)" />
    <circle cx="74" cy="150" r="1" fill="var(--c-neutral-50)" opacity="0.6" />
    <circle cx="86" cy="150" r="1" fill="var(--c-neutral-50)" opacity="0.6" />

    <!-- 偏转电极区域：内部弱边界，点击后才点亮 -->
    <rect
      x="190"
      y="126"
      width="180"
      height="78"
      rx="12"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="1.4"
      stroke-dasharray="6 5"
      stroke-opacity="0.42"
    />

    <!-- 荧光屏：金属压圈 + 荧光粉面 -->
    <rect x="466" y="80" width="16" height="170" rx="4" fill="url(#osc-steel)" stroke="var(--c-neutral-300)" stroke-width="1" />
    <rect x="470" y="85" width="8" height="160" rx="3.5" fill="url(#osc-screen)" />
    <line x1="474" y1="88" x2="474" y2="242" stroke="var(--c-neutral-50)" stroke-width="0.8" opacity="0.22" />

    <!-- 第 2 步：偏转电极的场方向示意（从中心向两侧/上下） -->
    <g v-if="(step ?? 0) >= 2">
      <line x1="280" y1="165" x2="248" y2="165" stroke="var(--c-field)" stroke-width="11" stroke-linecap="round" opacity="0.14" filter="url(#osc-glow)" />
      <line x1="280" y1="165" x2="312" y2="165" stroke="var(--c-field)" stroke-width="11" stroke-linecap="round" opacity="0.14" filter="url(#osc-glow)" />
      <line x1="280" y1="165" x2="280" y2="136" stroke="var(--c-field)" stroke-width="11" stroke-linecap="round" opacity="0.14" filter="url(#osc-glow)" />
      <line x1="280" y1="165" x2="280" y2="194" stroke="var(--c-field)" stroke-width="11" stroke-linecap="round" opacity="0.14" filter="url(#osc-glow)" />
      <CourseArrow :from="{ x: 280, y: 165 }" :to="{ x: 248, y: 165 }" stroke="var(--c-field)" stroke-width="2.6" :head-size="9" />
      <CourseArrow :from="{ x: 280, y: 165 }" :to="{ x: 312, y: 165 }" stroke="var(--c-field)" stroke-width="2.6" :head-size="9" />
      <CourseArrow :from="{ x: 280, y: 165 }" :to="{ x: 280, y: 136 }" stroke="var(--c-field)" stroke-width="2.6" :head-size="9" />
      <CourseArrow :from="{ x: 280, y: 165 }" :to="{ x: 280, y: 194 }" stroke="var(--c-field)" stroke-width="2.6" :head-size="9" />
      <circle cx="280" cy="165" r="3.4" fill="var(--c-field)" />
      <circle cx="280" cy="165" r="7" fill="var(--c-field)" opacity="0.18" />
      <text x="320" y="170" fill="var(--c-field)" font-size="15" font-style="italic" font-family="KaTeX_Math">X</text>
      <text x="290" y="133" fill="var(--c-field)" font-size="15" font-style="italic" font-family="KaTeX_Math">Y</text>
    </g>

    <!-- 第 1 步：电子枪标注 -->
    <g v-if="(step ?? 0) >= 1">
      <line x1="66" y1="191" x2="66" y2="252" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="4 4" />
      <circle cx="66" cy="191" r="2.2" fill="var(--c-accent)" />
      <text x="66" y="274" text-anchor="middle" fill="var(--c-text)" font-size="15">电子枪</text>
    </g>

    <!-- 第 2 步：偏转电极标注 -->
    <g v-if="(step ?? 0) >= 2">
      <line x1="280" y1="206" x2="280" y2="252" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="4 4" />
      <circle cx="280" cy="206" r="2.2" fill="var(--c-field)" />
      <text x="280" y="274" text-anchor="middle" fill="var(--c-text)" font-size="15">偏转电极</text>
    </g>

    <!-- 第 3 步：荧光屏标注 -->
    <g v-if="(step ?? 0) >= 3">
      <line x1="476" y1="250" x2="476" y2="264" stroke="var(--c-text-dim)" stroke-width="1" stroke-dasharray="4 4" />
      <text x="476" y="286" text-anchor="middle" fill="var(--c-text)" font-size="15">荧光屏</text>
    </g>

    <!-- 第 4 步：不加电压时电子束沿直线打到屏中心 —— 亮斑 -->
    <g v-if="(step ?? 0) >= 4">
      <line x1="104" y1="165" x2="468" y2="165" stroke="var(--c-velocity)" stroke-width="6" stroke-linecap="round" opacity="0.2" filter="url(#osc-glow)" />
      <line x1="104" y1="165" x2="468" y2="165" stroke="var(--c-velocity)" stroke-width="1.8" stroke-linecap="round" opacity="0.8" />
      <circle cx="465" cy="165" r="3" fill="var(--c-neutral-50)" opacity="0.9" />
      <circle cx="474" cy="165" r="24" fill="url(#osc-spot)" />
      <ellipse cx="474" cy="165" rx="4" ry="10" fill="var(--c-velocity)" opacity="0.55" filter="url(#osc-glow)" />
      <ellipse cx="474" cy="165" rx="2.8" ry="7.6" fill="var(--c-neutral-50)" opacity="0.9" />
      <line x1="486" y1="165" x2="506" y2="165" stroke="var(--c-velocity)" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="512" y="170" fill="var(--c-velocity)" font-size="15">亮斑</text>
    </g>
  </svg>
</template>
