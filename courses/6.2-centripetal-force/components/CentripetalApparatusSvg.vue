<script setup lang="ts">
// 第 10 页：向心力演示器（示意图）。
// step ≥ 1：标出两球的向心力由"横臂挡板对球的压力"提供（挡板在球的外侧，把球推向圆心）；
// step ≥ 2：挡板受到的反作用力使弹簧测力套筒下降、露出标尺，由露出的格数比较两个向心力。
const { step = 0 } = defineProps<{ step?: number }>();

/** 标尺上的红白相间等分标记 */
const marks = [0, 1, 2, 3, 4, 5, 6];
</script>

<template>
  <svg
    viewBox="60 55 600 390"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="向心力演示器：手柄、变速塔轮、长短槽、两球与挡板、弹簧测力套筒与标尺"
  >
    <defs>
      <linearGradient id="caBase" x1="0" y1="384" x2="0" y2="404" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="45%" stop-color="var(--c-neutral-600)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="caShaft" x1="321" y1="0" x2="339" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-600)" />
        <stop offset="35%" stop-color="var(--c-neutral-200)" />
        <stop offset="62%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="caGrip" x1="411" y1="0" x2="425" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#8a5a16" />
        <stop offset="38%" stop-color="var(--c-accent-light)" />
        <stop offset="68%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </linearGradient>
      <linearGradient id="caTower" x1="0" y1="158" x2="0" y2="204" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="50%" stop-color="var(--c-neutral-600)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="caWheel" x1="284" y1="156" x2="376" y2="204" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fbe3b0" />
        <stop offset="42%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#7c5216" />
      </linearGradient>
      <linearGradient id="caRail" x1="0" y1="250" x2="0" y2="266" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-300)" />
        <stop offset="38%" stop-color="var(--c-neutral-500)" />
        <stop offset="100%" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <radialGradient id="caBall" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#e0f2fe" />
        <stop offset="38%" stop-color="var(--c-velocity-light)" />
        <stop offset="78%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="#1e3a8a" />
      </radialGradient>
      <linearGradient id="caBaffle" x1="0" y1="234" x2="0" y2="282" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="55%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </linearGradient>
      <linearGradient id="caScale" x1="0" y1="310" x2="0" y2="366" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.38" />
      </linearGradient>
      <radialGradient id="caPivot" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="#8a5a16" />
      </radialGradient>
    </defs>

    <!-- 底座与立柱：金属渐变 + 高光 -->
    <rect x="250" y="388" width="160" height="20" rx="6" fill="#020617" opacity="0.5" />
    <rect x="250" y="384" width="160" height="20" rx="6" fill="url(#caBase)" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="258" y1="387.2" x2="402" y2="387.2" stroke="#ffffff" stroke-width="1.3" opacity="0.45" stroke-linecap="round" />
    <rect x="319" y="110" width="22" height="280" rx="6" fill="var(--c-velocity)" opacity="0.1" />
    <rect x="321" y="112" width="18" height="276" rx="5" fill="url(#caShaft)" stroke="var(--c-neutral-500)" stroke-width="1.6" />
    <line x1="325.4" y1="117" x2="325.4" y2="383" stroke="#ffffff" stroke-width="1.4" opacity="0.45" stroke-linecap="round" />
    <!-- 手柄：金属轴 + 金色渐变握把 -->
    <circle cx="330" cy="120" r="15" fill="var(--c-accent)" opacity="0.22" />
    <circle cx="330" cy="120" r="8.5" fill="url(#caPivot)" stroke="var(--c-accent-light)" stroke-width="1.4" />
    <circle cx="327.6" cy="117.6" r="2.2" fill="#ffffff" opacity="0.55" />
    <line x1="330" y1="120" x2="418" y2="120" stroke="var(--c-accent)" stroke-width="9" opacity="0.18" stroke-linecap="round" />
    <line x1="330" y1="120" x2="418" y2="120" stroke="var(--c-accent-light)" stroke-width="5" stroke-linecap="round" />
    <line x1="334" y1="118.6" x2="408" y2="118.6" stroke="#fff3d1" stroke-width="1.2" opacity="0.6" stroke-linecap="round" />
    <rect x="411" y="88" width="14" height="34" rx="7" fill="url(#caGrip)" stroke="var(--c-accent-light)" stroke-width="1.2" />
    <line x1="415" y1="92" x2="415" y2="118" stroke="#ffffff" stroke-width="1.4" opacity="0.5" stroke-linecap="round" />
    <text x="436" y="112" font-family="KaTeX_Main" font-size="22" fill="var(--c-accent)" text-anchor="start">手柄</text>
    <!-- 变速塔轮：金属轮体 + 带高光的金色塔轮 -->
    <rect x="293" y="161" width="74" height="38" rx="16" fill="url(#caTower)" stroke="var(--c-neutral-500)" stroke-width="1.2" />
    <ellipse cx="330" cy="192" rx="50" ry="14" fill="#020617" opacity="0.4" />
    <ellipse cx="330" cy="192" rx="46" ry="12" fill="url(#caWheel)" stroke="var(--c-accent-light)" stroke-width="1.6" />
    <path d="M 288 189 Q 330 197 372 189" fill="none" stroke="#fff3d1" stroke-width="1.3" opacity="0.55" />
    <ellipse cx="330" cy="168" rx="30" ry="9" fill="url(#caWheel)" stroke="var(--c-accent-light)" stroke-width="1.6" />
    <path d="M 306 165 Q 330 170 354 165" fill="none" stroke="#fff3d1" stroke-width="1.1" opacity="0.55" />
    <text x="384" y="184" font-family="KaTeX_Main" font-size="22" fill="var(--c-accent)" text-anchor="start">变速塔轮</text>
    <!-- 长槽（大半径）/ 短槽（小半径）：金属圆杆 + 内凹槽 + 上沿高光 -->
    <rect x="336" y="253" width="268" height="16" rx="8" fill="#020617" opacity="0.35" />
    <rect x="336" y="250" width="268" height="16" rx="8" fill="url(#caRail)" stroke="var(--c-neutral-500)" stroke-width="1.4" />
    <rect x="342" y="255" width="256" height="6" rx="3" fill="#020617" opacity="0.5" />
    <line x1="343" y1="251.4" x2="597" y2="251.4" stroke="#ffffff" stroke-width="1.1" opacity="0.5" stroke-linecap="round" />
    <rect x="76" y="253" width="268" height="16" rx="8" fill="#020617" opacity="0.35" />
    <rect x="76" y="250" width="268" height="16" rx="8" fill="url(#caRail)" stroke="var(--c-neutral-500)" stroke-width="1.4" />
    <rect x="82" y="255" width="256" height="6" rx="3" fill="#020617" opacity="0.5" />
    <line x1="83" y1="251.4" x2="337" y2="251.4" stroke="#ffffff" stroke-width="1.1" opacity="0.5" stroke-linecap="round" />
    <text x="470" y="240" font-family="KaTeX_Main" font-size="22" fill="var(--c-text-dim)" text-anchor="middle">长槽</text>
    <text x="210" y="240" font-family="KaTeX_Main" font-size="22" fill="var(--c-text-dim)" text-anchor="middle">短槽</text>
    <!-- 两球与挡板：径向立体球 + 金色渐变挡板 -->
    <circle cx="556" cy="258" r="22" fill="var(--c-velocity)" opacity="0.16" />
    <circle cx="556" cy="258" r="15" fill="url(#caBall)" stroke="var(--c-velocity-light)" stroke-width="1.8" />
    <ellipse cx="551.4" cy="252.4" rx="4.6" ry="3.2" fill="#ffffff" opacity="0.72" />
    <rect x="571" y="234" width="10" height="48" rx="3" fill="var(--c-accent)" opacity="0.22" transform="translate(2 0)" />
    <rect x="571" y="234" width="10" height="48" rx="3" fill="url(#caBaffle)" stroke="var(--c-accent-light)" stroke-width="1.8" />
    <line x1="573.4" y1="238" x2="573.4" y2="278" stroke="#ffffff" stroke-width="1.2" opacity="0.5" stroke-linecap="round" />
    <circle cx="164" cy="258" r="22" fill="var(--c-velocity)" opacity="0.16" />
    <circle cx="164" cy="258" r="15" fill="url(#caBall)" stroke="var(--c-velocity-light)" stroke-width="1.8" />
    <ellipse cx="159.4" cy="252.4" rx="4.6" ry="3.2" fill="#ffffff" opacity="0.72" />
    <rect x="139" y="234" width="10" height="48" rx="3" fill="var(--c-accent)" opacity="0.22" transform="translate(-2 0)" />
    <rect x="139" y="234" width="10" height="48" rx="3" fill="url(#caBaffle)" stroke="var(--c-accent-light)" stroke-width="1.8" />
    <line x1="141.4" y1="238" x2="141.4" y2="278" stroke="#ffffff" stroke-width="1.2" opacity="0.5" stroke-linecap="round" />
    <text x="606" y="240" font-family="KaTeX_Main" font-size="22" fill="var(--c-accent)" text-anchor="start">挡板</text>
    <!-- 弹簧测力套筒与标尺：弹簧圈 + 套筒金属外框 + 红白标尺 -->
    <line x1="576" y1="282" x2="576" y2="310" stroke="var(--c-text-dim)" stroke-width="1.6" />
    <path
      d="M 576 282 L 570 285.5 L 582 288.5 L 570 292 L 582 295.5 L 570 299 L 582 302.5 L 570 306 L 576 310"
      fill="none"
      stroke="var(--c-neutral-300)"
      stroke-width="1.7"
      stroke-linejoin="round"
      stroke-linecap="round"
    />
    <rect
      x="565"
      y="310"
      width="22"
      height="56"
      fill="color-mix(in srgb, var(--c-bg-soft) 85%, transparent)"
      stroke="var(--c-neutral-500)"
      stroke-width="1.4"
    />
    <rect x="565" y="310" width="22" height="56" fill="url(#caScale)" />
    <rect
      v-for="i in marks"
      :key="`r${i}`"
      :x="565"
      :y="310 + (i - 1) * 8"
      width="22"
      height="8"
      :fill="i % 2 ? '#ef4444' : 'rgba(226,232,240,0.9)'"
      opacity="0.82"
    />
    <line x1="576" y1="282" x2="576" y2="310" stroke="var(--c-text-dim)" stroke-width="1.2" opacity="0.5" />
    <path
      d="M 144 282 L 138 285.5 L 150 288.5 L 138 292 L 150 295.5 L 138 299 L 150 302.5 L 138 306 L 144 310"
      fill="none"
      stroke="var(--c-neutral-300)"
      stroke-width="1.7"
      stroke-linejoin="round"
      stroke-linecap="round"
    />
    <rect
      x="133"
      y="310"
      width="22"
      height="56"
      fill="color-mix(in srgb, var(--c-bg-soft) 85%, transparent)"
      stroke="var(--c-neutral-500)"
      stroke-width="1.4"
    />
    <rect x="133" y="310" width="22" height="56" fill="url(#caScale)" />
    <rect
      v-for="i in marks"
      :key="`l${i}`"
      :x="133"
      :y="310 + (i - 1) * 8"
      width="22"
      height="8"
      :fill="i % 2 ? '#ef4444' : 'rgba(226,232,240,0.9)'"
      opacity="0.82"
    />
    <text x="606" y="348" font-family="KaTeX_Main" font-size="22" fill="var(--c-text-dim)" text-anchor="start">标尺</text>
    <!-- step 1：挡板对球的压力提供向心力 -->
    <g v-if="step >= 1">
      <CourseArrow :from="{ x: 556, y: 258 }" :to="{ x: 502, y: 258 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 164, y: 258 }" :to="{ x: 218, y: 258 }" stroke="var(--c-accent)" :stroke-width="3.2" />
      <text
        x="530"
        y="294"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="24"
        fill="var(--c-accent)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="4"
        paint-order="stroke"
      >
        <tspan>F</tspan>
        <tspan dy="4" font-size="16">n</tspan>
      </text>
      <text
        x="190"
        y="294"
        font-family="KaTeX_Math"
        font-style="italic"
        font-size="24"
        fill="var(--c-accent)"
        text-anchor="middle"
        stroke="var(--c-bg-soft)"
        stroke-width="4"
        paint-order="stroke"
      >
        <tspan>F</tspan>
        <tspan dy="4" font-size="16">n</tspan>
      </text>
    </g>
    <!-- step 2：标尺露出的格数反映向心力大小 -->
    <g v-if="step >= 2">
      <rect x="558" y="304" width="36" height="70" rx="5" fill="none" stroke="var(--c-accent)" stroke-width="2.4" />
      <rect x="126" y="304" width="36" height="70" rx="5" fill="none" stroke="var(--c-accent)" stroke-width="2.4" />
      <text x="350" y="422" font-family="KaTeX_Main" font-size="22" fill="var(--c-accent)" text-anchor="middle">标尺露出的格数 ∝ 向心力</text>
    </g>
  </svg>
</template>
