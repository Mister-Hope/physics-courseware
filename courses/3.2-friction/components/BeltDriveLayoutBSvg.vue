<template>
  <!-- 皮带传动方式二：下方张紧；包角弧线随第 3 步出现（重绘：带轮槽、轮辐、轮毂，两轮同向转动） -->
  <svg viewBox="0 0 380 180" class="fig-svg" xmlns="http://www.w3.org/2000/svg">
    <!-- ===== 小带轮（从动轮）：轮槽 + 轮辐 + 轮毂 ===== -->
    <circle cx="96" cy="102" r="30" fill="color-mix(in srgb, var(--c-physics) 10%, transparent)" stroke="var(--c-physics)" stroke-width="2.8" />
    <circle cx="96" cy="102" r="24.5" fill="none" stroke="color-mix(in srgb, var(--c-physics) 55%, transparent)" stroke-width="1.2" />
    <g class="bdw-spin bdw-spin-b-small">
      <g stroke="color-mix(in srgb, var(--c-physics) 74%, transparent)" stroke-width="2.8" stroke-linecap="round">
        <line x1="103" y1="102" x2="120" y2="102" />
        <line x1="89" y1="102" x2="72" y2="102" />
        <line x1="96" y1="109" x2="96" y2="126" />
        <line x1="96" y1="95" x2="96" y2="78" />
      </g>
    </g>
    <circle cx="96" cy="102" r="7" fill="var(--c-bg-soft)" stroke="var(--c-physics)" stroke-width="2.4" />
    <circle cx="96" cy="102" r="2.2" fill="var(--c-physics)" />

    <!-- ===== 大带轮（主动轮）：轮槽 + 轮辐 + 轮毂 ===== -->
    <circle cx="284" cy="102" r="42" fill="color-mix(in srgb, var(--c-accent-2) 10%, transparent)" stroke="var(--c-accent-2)" stroke-width="3.2" />
    <circle cx="284" cy="102" r="35.5" fill="none" stroke="color-mix(in srgb, var(--c-accent-2) 55%, transparent)" stroke-width="1.3" />
    <g class="bdw-spin bdw-spin-b-big">
      <g stroke="color-mix(in srgb, var(--c-accent-2) 72%, transparent)" stroke-width="3.2" stroke-linecap="round">
        <line x1="292" y1="102" x2="319" y2="102" />
        <line x1="276" y1="102" x2="249" y2="102" />
        <line x1="284" y1="110" x2="284" y2="137" />
        <line x1="284" y1="94" x2="284" y2="67" />
      </g>
    </g>
    <circle cx="284" cy="102" r="8.5" fill="var(--c-bg-soft)" stroke="var(--c-accent-2)" stroke-width="2.6" />
    <circle cx="284" cy="102" r="2.6" fill="var(--c-accent-2)" />

    <!-- ===== 张紧的下方皮带（金色编织带：主线 + 走线纹理） ===== -->
    <path d="M 94.1 131.9 L 281.3 143.9" stroke="var(--c-accent)" stroke-width="3.4" fill="none" stroke-linecap="round" />
    <path
      d="M 112 133.05 L 264 142.8"
      stroke="var(--c-accent-light)"
      stroke-width="1.4"
      fill="none"
      opacity="0.8"
      stroke-dasharray="6 5"
      stroke-linecap="round"
    />

    <!-- 上方松弛的皮带与两侧包绕弧 -->
    <path d="M 108.2 74.6 Q 188 109 266.9 63.6" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" stroke-dasharray="9 4" />
    <path d="M 94.1 131.9 A 30 30 0 1 1 108.2 74.6" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" />
    <path d="M 266.9 63.6 A 42 42 0 1 1 281.3 143.9" fill="none" stroke="var(--c-text-dim)" stroke-width="2.4" />

    <!-- 第 3 步：从动轮包角 -->
    <g v-click="3">
      <path d="M 94.7 123 A 21 21 0 1 1 104.5 82.8" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linecap="round" />
      <text x="58" y="106" text-anchor="end" font-size="12" fill="var(--c-accent)">包角</text>
    </g>

    <!-- 主动轮转动方向（逆时针） -->
    <path d="M 284 78 A 24 24 0 0 0 260.4 97.5" fill="none" stroke="var(--c-accent)" stroke-width="2.6" stroke-linecap="round" />
    <polygon points="255.4,96 265.4,96 260.4,107" fill="var(--c-accent)" />

    <text x="96" y="168" text-anchor="middle" font-size="13" fill="var(--c-physics)">从动轮</text>
    <text x="284" y="168" text-anchor="middle" font-size="13" fill="var(--c-accent-2)">主动轮</text>
  </svg>
</template>

<style scoped>
/* 轮辐随带传动转动（逆时针，屏幕坐标取负角）；小轮半径小、转得快，与同一线速度一致 */
.bdw-spin {
  transform-box: view-box;
}

.bdw-spin-b-big {
  transform-origin: 284px 102px;
  animation: bdw-b-big 8s linear infinite;
}

.bdw-spin-b-small {
  transform-origin: 96px 102px;
  animation: bdw-b-small 5.7s linear infinite;
}

@keyframes bdw-b-big {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(-360deg);
  }
}

@keyframes bdw-b-small {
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
