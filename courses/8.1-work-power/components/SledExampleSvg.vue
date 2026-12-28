<script setup lang="ts">
/** 第 7 页例题图（教材图 8.1-3）：水平地面上的雪橇，受与水平成 37° 的拉力 F 与阻力 F_阻。 干净版只画题干给出的量（F、37°、F_阻、位移 l）；点击后再补上重力 G、支持力 F_N 与拉力的两个分力。 */
const { showForces = false } = defineProps<{
  /** 点击后出现：G、F_N 与拉力的水平分力 F_x、竖直分力 F_y */
  showForces?: boolean;
}>();

/** 雪橇的几何中心：三个力与两个分力都从这里出发 */
const C = { x: 210, y: 224 };
const F_TIP = { x: 362, y: 110 };
const FOOT = { x: 362, y: 224 };
</script>

<template>
  <svg viewBox="20 80 520 230" width="340" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雪橇受斜向拉力与阻力在水平地面上移动">
    <defs>
      <linearGradient id="sd-snow" x1="30" y1="250" x2="530" y2="250" gradientUnits="userSpaceOnUse">
        <stop stop-color="#475569" />
        <stop offset="0.35" stop-color="#94a3b8" />
        <stop offset="0.72" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <linearGradient id="sd-body" x1="150" y1="198" x2="270" y2="250" gradientUnits="userSpaceOnUse">
        <stop stop-color="#fdba74" />
        <stop offset="0.42" stop-color="#c2410c" />
        <stop offset="1" stop-color="#7c2d12" />
      </linearGradient>
      <linearGradient id="sd-runner" x1="140" y1="250" x2="280" y2="250" gradientUnits="userSpaceOnUse">
        <stop stop-color="#64748b" />
        <stop offset="0.5" stop-color="#f1f5f9" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <radialGradient id="sd-aura" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#e2a846" stop-opacity="0.2" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter id="sd-shadow" x="-20%" y="-30%" width="140%" height="160%">
        <feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#020617" flood-opacity="0.5" />
      </filter>
    </defs>
    <ellipse cx="210" cy="180" rx="152" ry="118" fill="url(#sd-aura)" opacity="0.5" />
    <SurfaceHatch :from="{ x: 24, y: 250 }" :to="{ x: 536, y: 250 }" side="below" :thickness="14" :gap="23" />
    <line x1="30" y1="250" x2="530" y2="250" stroke="url(#sd-snow)" stroke-width="3" />
    <path d="M 148 249 H 264 Q 274 249 278 241 L 282 229" fill="none" stroke="url(#sd-runner)" stroke-width="4" stroke-linecap="round" />
    <path d="M 158 241 H 258" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" opacity="0.75" />
    <g filter="url(#sd-shadow)">
      <path
        d="M 153 198 H 265 Q 270 198 270 203 V 243 Q 270 250 263 250 H 155 Q 148 250 148 243 V 203 Q 148 198 153 198 Z"
        fill="url(#sd-body)"
        stroke="#fdba74"
        stroke-width="1.8"
      />
    </g>
    <path d="M 155 203 H 263" stroke="#ffedd5" stroke-width="1.6" stroke-linecap="round" opacity="0.58" />
    <path d="M 166 201 V 247 M 246 201 V 247" stroke="#7c2d12" stroke-width="2" opacity="0.45" />
    <path d="M 172 205 L 240 242 M 180 205 L 246 238" stroke="#fdba74" stroke-width="1" opacity="0.3" />
    <circle cx="160" cy="238" r="2.2" fill="#fde68a" opacity="0.8" />
    <circle cx="160" cy="218" r="2.2" fill="#fde68a" opacity="0.8" />
    <path d="M 193 204 Q 220 197 250 202 L 250 209 Q 224 205 197 211 Z" fill="#0f172a" opacity="0.32" />
    <path d="M 268 224 A 58 58 0 0 0 256.3 189.1" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" />
    <path d="M 300 224 A 58 58 0 0 1 294.7 210.8" fill="none" stroke="#f6c65b" stroke-width="1.6" stroke-linecap="round" opacity="0.7" />
    <text x="274" y="203" font-family="KaTeX_Main" font-size="17" fill="#e2e8f0" class="sel-lbl">37<tspan font-size="12" dy="-7">∘</tspan></text>
    <CourseArrow :from="{ x: 300, y: 300 }" :to="{ x: 520, y: 300 }" stroke="#60a5fa" :stroke-width="2.8" stroke-dasharray="8 6" label="x" :label-dy="-11" />
    <CourseArrow :from="C" :to="F_TIP" stroke="#e2a846" :stroke-width="3.6" label="F" :label-dx="10" :label-dy="-12" />
    <CourseArrow :from="C" :to="{ x: 60, y: 224 }" stroke="var(--c-force)" :stroke-width="3" />
    <text x="128" y="208" font-size="19" fill="var(--c-force)" class="sel-lbl">
      <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
      <tspan font-family="KaTeX_Main" font-size="13" dy="5">阻</tspan>
    </text>
    <g v-if="showForces">
      <CourseArrow :from="C" :to="{ x: 210, y: 308 }" stroke="var(--c-force)" :stroke-width="3" />
      <CourseArrow :from="C" :to="{ x: 210, y: 140 }" stroke="var(--c-physics)" :stroke-width="3" />
      <CourseArrow :from="C" :to="FOOT" stroke="var(--c-accent)" :stroke-width="2.8" stroke-dasharray="9 6" />
      <CourseArrow :from="FOOT" :to="F_TIP" stroke="var(--c-accent)" :stroke-width="2.8" stroke-dasharray="9 6" />
      <path d="M 340 224 L 340 202 L 362 202" fill="none" stroke="var(--c-text-dim)" stroke-width="1.8" />
      <text x="222" y="302" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-force)" class="sel-lbl">G</text>
      <text x="222" y="152" font-size="19" fill="var(--c-physics)" class="sel-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="13" dy="5">N</tspan>
      </text>
      <text x="272" y="248" font-size="19" fill="var(--c-accent)" class="sel-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="13" dy="5">x</tspan>
      </text>
      <text x="374" y="176" font-size="19" fill="var(--c-accent)" class="sel-lbl">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="13" dy="5">y</tspan>
      </text>
    </g>
  </svg>
</template>

<style scoped>
.sel-lbl {
  paint-order: stroke;
  stroke: var(--c-bg-soft);
  stroke-width: 3.4px;
}
</style>
