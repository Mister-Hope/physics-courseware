<template>
  <!-- 教材图 8.1-2（660×202）：甲 重力、支持力与位移垂直；乙 拉力与位移成锐角；丙 拉力与位移成钝角。
       三格里位移都从物块的几何中心起笔画（与力的作用点共点），并标出夹角 α 的弧。
       深蓝玻璃观测窗 + 渐变物块 + 发光箭头；角度标注加描边光晕，避免压在箭头上看不清。 -->
  <svg viewBox="12 30 660 202" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="力与位移成不同角度时的三种情形">
    <defs>
      <linearGradient id="ws-card" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stop-color="#132749" />
        <stop offset="0.55" stop-color="#0e1d3a" />
        <stop offset="1" stop-color="#091528" />
      </linearGradient>
      <linearGradient id="ws-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#7aa7ff" stop-opacity="0.55" />
        <stop offset="0.55" stop-color="#3b5b8f" stop-opacity="0.28" />
        <stop offset="1" stop-color="#f6c667" stop-opacity="0.5" />
      </linearGradient>
      <linearGradient id="ws-block" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#60a5fa" />
        <stop offset="0.48" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1d4ed8" />
      </linearGradient>
      <radialGradient id="ws-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.24" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <pattern id="ws-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill="#a9c7ff" opacity="0.16" />
      </pattern>
    </defs>

    <!-- ==================== 甲：α = π/2 ==================== -->
    <g>
      <rect x="14" y="34" width="200" height="192" rx="18" fill="url(#ws-card)" />
      <rect x="14" y="34" width="200" height="192" rx="18" fill="url(#ws-grid)" opacity="0.65" />
      <ellipse cx="113" cy="153" rx="78" ry="66" fill="url(#ws-halo)" />
      <rect x="14" y="34" width="200" height="192" rx="18" fill="none" stroke="url(#ws-rim)" stroke-width="1.4" />
      <rect x="24" y="39" width="38" height="27" rx="13.5" fill="#f6c667" fill-opacity="0.14" stroke="#f6c667" stroke-opacity="0.6" />
      <text x="43" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#ffd98a">甲</text>
      <SurfaceHatch :from="{ x: 18, y: 175 }" :to="{ x: 208, y: 175 }" side="below" :thickness="12" :gap="20" />
      <rect x="79" y="131" width="68" height="44" rx="9" fill="url(#ws-block)" stroke="#93c5fd" stroke-width="1.6" />
      <rect x="87" y="135" width="52" height="3" rx="1.5" fill="#ffffff" opacity="0.3" />
      <rect x="84" y="162" width="58" height="4" rx="2" fill="#1e3a8a" opacity="0.45" />
      <CourseArrow :from="{ x: 113, y: 153 }" :to="{ x: 113, y: 222 }" stroke="var(--c-force)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 113, y: 153 }" :to="{ x: 113, y: 92 }" stroke="var(--c-physics)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: 113, y: 153 }" :to="{ x: 185, y: 153 }" stroke="var(--c-velocity)" :stroke-width="2.8" stroke-dasharray="7 5" />
      <path d="M 147 153 A 34 34 0 0 0 113 119" fill="none" stroke="#dbeafe" stroke-width="1.8" />
      <text x="153" y="122" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#e0edff" class="ws-lbl">α</text>
      <text x="124" y="212" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-force)" class="ws-lbl">G</text>
      <text x="124" y="104" font-size="19" fill="var(--c-physics)" class="ws-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="13" dy="5">N</tspan>
      </text>
      <text x="201" y="150" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="20" font-weight="600" fill="#bfdbfe" class="ws-lbl">
        x
      </text>
    </g>

    <!-- ==================== 乙：锐角 ==================== -->
    <g>
      <rect x="240" y="34" width="200" height="192" rx="18" fill="url(#ws-card)" />
      <rect x="240" y="34" width="200" height="192" rx="18" fill="url(#ws-grid)" opacity="0.65" />
      <ellipse cx="340" cy="153" rx="78" ry="66" fill="url(#ws-halo)" />
      <rect x="240" y="34" width="200" height="192" rx="18" fill="none" stroke="url(#ws-rim)" stroke-width="1.4" />
      <rect x="250" y="39" width="38" height="27" rx="13.5" fill="#f6c667" fill-opacity="0.14" stroke="#f6c667" stroke-opacity="0.6" />
      <text x="269" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#ffd98a">乙</text>
      <SurfaceHatch :from="{ x: 245, y: 175 }" :to="{ x: 435, y: 175 }" side="below" :thickness="12" :gap="20" />
      <rect x="306" y="131" width="68" height="44" rx="9" fill="url(#ws-block)" stroke="#93c5fd" stroke-width="1.6" />
      <rect x="314" y="135" width="52" height="3" rx="1.5" fill="#ffffff" opacity="0.3" />
      <rect x="311" y="162" width="58" height="4" rx="2" fill="#1e3a8a" opacity="0.45" />
      <CourseArrow :from="{ x: 340, y: 153 }" :to="{ x: 387, y: 123 }" stroke="var(--c-accent)" :stroke-width="3.4" label="F" :label-dx="8" :label-dy="-12" />
      <CourseArrow :from="{ x: 340, y: 153 }" :to="{ x: 412, y: 153 }" stroke="var(--c-velocity)" :stroke-width="2.8" stroke-dasharray="7 5" />
      <path d="M 374 153 A 34 34 0 0 0 368.5 134.5" fill="none" stroke="#dbeafe" stroke-width="1.8" />
      <text x="386" y="141" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#e0edff" class="ws-lbl">α</text>
      <text x="426" y="150" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="20" font-weight="600" fill="#bfdbfe" class="ws-lbl">
        x
      </text>
    </g>

    <!-- ==================== 丙：钝角 ==================== -->
    <g>
      <rect x="466" y="34" width="200" height="192" rx="18" fill="url(#ws-card)" />
      <rect x="466" y="34" width="200" height="192" rx="18" fill="url(#ws-grid)" opacity="0.65" />
      <ellipse cx="567" cy="153" rx="78" ry="66" fill="url(#ws-halo)" />
      <rect x="466" y="34" width="200" height="192" rx="18" fill="none" stroke="url(#ws-rim)" stroke-width="1.4" />
      <rect x="476" y="39" width="38" height="27" rx="13.5" fill="#f6c667" fill-opacity="0.14" stroke="#f6c667" stroke-opacity="0.6" />
      <text x="495" y="58" text-anchor="middle" font-size="17" font-weight="700" fill="#ffd98a">丙</text>
      <SurfaceHatch :from="{ x: 472, y: 175 }" :to="{ x: 662, y: 175 }" side="below" :thickness="12" :gap="20" />
      <rect x="533" y="131" width="68" height="44" rx="9" fill="url(#ws-block)" stroke="#93c5fd" stroke-width="1.6" />
      <rect x="541" y="135" width="52" height="3" rx="1.5" fill="#ffffff" opacity="0.3" />
      <rect x="538" y="162" width="58" height="4" rx="2" fill="#1e3a8a" opacity="0.45" />
      <CourseArrow :from="{ x: 567, y: 153 }" :to="{ x: 520, y: 123 }" stroke="var(--c-accent)" :stroke-width="3.4" label="F" :label-dx="-8" :label-dy="-12" />
      <CourseArrow :from="{ x: 567, y: 153 }" :to="{ x: 639, y: 153 }" stroke="var(--c-velocity)" :stroke-width="2.8" stroke-dasharray="7 5" />
      <path d="M 601 153 A 34 34 0 0 0 539.8 132.5" fill="none" stroke="#dbeafe" stroke-width="1.8" />
      <text x="580" y="107" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="#e0edff" class="ws-lbl">α</text>
      <text x="651" y="150" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="20" font-weight="600" fill="#bfdbfe" class="ws-lbl">
        x
      </text>
    </g>
  </svg>
</template>

<style scoped>
.ws-lbl {
  paint-order: stroke;
  stroke: #0d1b36;
  stroke-linejoin: round;
  stroke-width: 3.6px;
}
</style>
