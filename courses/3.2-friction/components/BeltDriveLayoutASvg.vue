<template>
  <!-- 皮带传动方式一：上方张紧；包角弧线随第 3 步出现（重绘：带轮槽、轮辐、轮毂，两轮按同一线速度同向转动） -->
  <svg viewBox="0 0 380 180" class="fig-svg" xmlns="http://www.w3.org/2000/svg">
    <!-- ===== 大带轮（主动轮）：轮槽 + 轮辐 + 轮毂 ===== -->
    <circle cx="96" cy="102" r="42" fill="color-mix(in srgb, var(--c-accent-2) 10%, transparent)" stroke="var(--c-accent-2)" stroke-width="3.2" />
    <circle cx="96" cy="102" r="35.5" fill="none" stroke="color-mix(in srgb, var(--c-accent-2) 55%, transparent)" stroke-width="1.3" />
    <g class="bdw-spin bdw-spin-a-big">
      <g stroke="color-mix(in srgb, var(--c-accent-2) 72%, transparent)" stroke-width="3.2" stroke-linecap="round">
        <line x1="104" y1="102" x2="131" y2="102" />
        <line x1="88" y1="102" x2="61" y2="102" />
        <line x1="96" y1="110" x2="96" y2="137" />
        <line x1="96" y1="94" x2="96" y2="67" />
      </g>
    </g>
    <circle cx="96" cy="102" r="8.5" fill="var(--c-bg-soft)" stroke="var(--c-accent-2)" stroke-width="2.6" />
    <circle cx="96" cy="102" r="2.6" fill="var(--c-accent-2)" />

    <!-- ===== 小带轮（从动轮）：轮槽 + 轮辐 + 轮毂 ===== -->
    <circle cx="284" cy="102" r="30" fill="color-mix(in srgb, var(--c-physics) 10%, transparent)" stroke="var(--c-physics)" stroke-width="2.8" />
    <circle cx="284" cy="102" r="24.5" fill="none" stroke="color-mix(in srgb, var(--c-physics) 55%, transparent)" stroke-width="1.2" />
    <g class="bdw-spin bdw-spin-a-small">
      <g stroke="color-mix(in srgb, var(--c-physics) 74%, transparent)" stroke-width="2.8" stroke-linecap="round">
        <line x1="291" y1="102" x2="308" y2="102" />
        <line x1="277" y1="102" x2="260" y2="102" />
        <line x1="284" y1="109" x2="284" y2="126" />
        <line x1="284" y1="95" x2="284" y2="78" />
      </g>
    </g>
    <circle cx="284" cy="102" r="7" fill="var(--c-bg-soft)" stroke="var(--c-physics)" stroke-width="2.4" />
    <circle cx="284" cy="102" r="2.2" fill="var(--c-physics)" />

    <!-- ===== 张紧的上方皮带（金色编织带：主线 + 走线纹理） ===== -->
    <path d="M 98.7 60.1 L 285.9 72.1" stroke="var(--c-accent)" stroke-width="3.4" fill="none" stroke-linecap="round" />
    <path
      d="M 112 60.95 L 272 71.2"
      stroke="var(--c-accent-light)"
      stroke-width="1.4"
      fill="none"
      opacity="0.8"
      stroke-dasharray="6 5"
      stroke-linecap="round"
    />

    <!-- 下方松弛的皮带与两侧包绕弧 -->
    <path d="M 86 142.8 Q 190 166 293 130.6" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-dasharray="9 4" />
    <path d="M 86 142.8 A 42 42 0 0 1 98.7 60.1" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" />
    <path d="M 285.9 72.1 A 30 30 0 0 1 293 130.6" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" />

    <!-- 第 3 步：从动轮包角 -->
    <g v-click="3">
      <path d="M 285.3 81 A 21 21 0 0 1 290.3 122" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linecap="round" />
      <text x="320" y="106" font-size="12" fill="var(--c-accent)">包角</text>
    </g>

    <!-- 主动轮转动方向（逆时针） -->
    <path d="M 96 78 A 24 24 0 0 0 72.4 97.5" fill="none" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
    <polygon points="67.4,96 77.4,96 72.4,107" fill="var(--c-accent)" />

    <text x="96" y="168" text-anchor="middle" font-size="13" fill="var(--c-accent-2)">主动轮</text>
    <text x="284" y="168" text-anchor="middle" font-size="13" fill="var(--c-physics)">从动轮</text>
  </svg>
</template>

<style scoped>
/* 轮辐随带传动转动（逆时针，屏幕坐标取负角）；小轮半径小、转得快，与同一线速度一致 */
.bdw-spin {
  transform-box: view-box;
}

.bdw-spin-a-big {
  transform-origin: 96px 102px;
  animation: bdw-a-big 8s linear infinite;
}

.bdw-spin-a-small {
  transform-origin: 284px 102px;
  animation: bdw-a-small 5.7s linear infinite;
}

@keyframes bdw-a-big {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(-360deg);
  }
}

@keyframes bdw-a-small {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(-360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .bdw-spin {
    animation: none;
  }
}
</style>
