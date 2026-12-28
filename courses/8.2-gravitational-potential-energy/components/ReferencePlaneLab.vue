<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 第 12 页交互：换零势能面，看哪些量变、哪些量不变。
 *
 * 物体 A 在 h_A = 4.0 m 高处，落到地面上的 B 点（h_B = 0）；零势能面高度 h₀ 由滑块给出（−2 m ～ 8 m）。 E_pA = mg(h_A − h₀)、E_pB =
 * mg(h_B − h₀)、W_G = mg(h_A − h_B)、ΔE_p = E_pB − E_pA = −W_G。 取 m = 1.0 kg、g = 10 m/s²：E_p 的读数随 h₀
 * 变，W_G 与 ΔE_p 始终不变。
 *
 * 版面：图 viewBox 600×160，按 380px 宽渲染（≈101px 高）。 读数一律走 <Latex>（含单位 m / J），滑块的读数也用 #value 槽写成 h₀ = 0.00
 * m。
 */

const M = 1;
const G = 10;
const H_A = 4;
const H_B = 0;
const H_MIN = -2;
const H_MAX = 8;
const TOP = 34;
const BOTTOM = 146;

/** 零势能面的高度（m） */
const h0 = ref(0);

const epA = computed(() => M * G * (H_A - h0.value));
const epB = computed(() => M * G * (H_B - h0.value));
const wG = computed(() => M * G * (H_A - H_B));
const dEp = computed(() => epB.value - epA.value);

/** 高度 → 图上的 y 坐标 */
const y = (h: number): number => BOTTOM - ((h - H_MIN) / (H_MAX - H_MIN)) * (BOTTOM - TOP);

const jTex = (lhs: string, value: number): string => `${lhs} = ${value.toFixed(1)}\\ \\text{J}`;
const epATex = computed(() => jTex("E_{pA}", epA.value));
const epBTex = computed(() => jTex("E_{pB}", epB.value));
const wGTex = computed(() => jTex("W_G", wG.value));
const dEpTex = computed(() => jTex(String.raw`\Delta E_p`, dEp.value));

/** 滑块的读数：带单位 */
const h0Tex = computed(() => `${h0.value.toFixed(2)}\\ \\text{m}`);

/** 零势能面标注胶囊的基线，避免滑到最高处时出框 */
const labelY = computed(() => Math.max(y(h0.value) - 9, 19));
</script>

<template>
  <div class="rpl">
    <svg
      viewBox="0 0 600 162"
      width="100%"
      style="flex-shrink: 0; max-width: 560px"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="改变零势能面高度时两点重力势能与重力做功的变化"
    >
      <defs>
        <linearGradient id="rpl-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0c1934" />
          <stop offset="0.52" stop-color="#13294b" />
          <stop offset="1" stop-color="#0b1730" />
        </linearGradient>
        <linearGradient id="rpl-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#93c5fd" stop-opacity="0.55" />
          <stop offset="0.5" stop-color="#e2a846" stop-opacity="0.3" />
          <stop offset="1" stop-color="#60a5fa" stop-opacity="0.14" />
        </linearGradient>
        <radialGradient id="rpl-halo-a" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#fde68a" stop-opacity="0.7" />
          <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.22" />
          <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="rpl-halo-b" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#bfdbfe" stop-opacity="0.7" />
          <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.24" />
          <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="rpl-ball-a" cx="0.34" cy="0.28" r="0.8">
          <stop offset="0" stop-color="#fffbe8" />
          <stop offset="0.34" stop-color="#fbd66f" />
          <stop offset="0.72" stop-color="#e2a846" />
          <stop offset="1" stop-color="#8a5210" />
        </radialGradient>
        <radialGradient id="rpl-ball-b" cx="0.34" cy="0.28" r="0.8">
          <stop offset="0" stop-color="#eff6ff" />
          <stop offset="0.34" stop-color="#93c5fd" />
          <stop offset="0.72" stop-color="#3b82f6" />
          <stop offset="1" stop-color="#1e3a8a" />
        </radialGradient>
        <linearGradient
          id="rpl-plane"
          gradientUnits="userSpaceOnUse"
          x1="60"
          y1="0"
          x2="540"
          y2="0"
        >
          <stop offset="0" stop-color="#e2a846" stop-opacity="0.15" />
          <stop offset="0.22" stop-color="#fcd34d" stop-opacity="0.95" />
          <stop offset="0.78" stop-color="#fcd34d" stop-opacity="0.95" />
          <stop offset="1" stop-color="#e2a846" stop-opacity="0.15" />
        </linearGradient>
        <linearGradient id="rpl-drop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fcd34d" stop-opacity="0.95" />
          <stop offset="1" stop-color="#f472b6" stop-opacity="0.5" />
        </linearGradient>
        <filter id="rpl-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="rpl-soft" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <clipPath id="rpl-clip"><rect x="1" y="1" width="598" height="160" rx="22" /></clipPath>
      </defs>

      <g clip-path="url(#rpl-clip)">
        <rect x="1" y="1" width="598" height="160" rx="22" fill="url(#rpl-bg)" />
        <ellipse
          cx="330"
          cy="84"
          rx="150"
          ry="58"
          fill="url(#rpl-halo-b)"
          opacity="0.2"
          filter="url(#rpl-soft)"
        />
        <g fill="#dbeafe">
          <circle cx="58" cy="30" r="1.2" opacity="0.55" />
          <circle cx="112" cy="58" r="0.9" opacity="0.4" />
          <circle cx="512" cy="38" r="1.3" opacity="0.55" />
          <circle cx="548" cy="92" r="1" opacity="0.38" />
          <circle cx="452" cy="24" r="0.9" opacity="0.45" />
          <circle cx="72" cy="112" r="1" opacity="0.34" />
        </g>

        <SurfaceHatch
          :from="{ x: 60, y: y(0) }"
          :to="{ x: 540, y: y(0) }"
          side="below"
          :thickness="10"
          :gap="18"
        />
        <line
          x1="68"
          :y1="y(0)"
          x2="532"
          :y2="y(0)"
          stroke="#93c5fd"
          stroke-opacity="0.38"
          stroke-width="1.2"
        />

        <line
          :x1="330"
          :y1="y(H_A)"
          :x2="330"
          :y2="y(H_B)"
          stroke="url(#rpl-drop)"
          stroke-width="2"
          stroke-dasharray="5 5"
          opacity="0.9"
        />
        <line
          x1="330"
          :y1="y(H_B)"
          x2="330"
          :y2="y(H_A)"
          stroke="#fcd34d"
          stroke-width="6"
          stroke-linecap="round"
          opacity="0.12"
          filter="url(#rpl-soft)"
        />

        <line
          :x1="58"
          :y1="y(h0)"
          :x2="542"
          :y2="y(h0)"
          stroke="#fbbf24"
          stroke-width="11"
          stroke-linecap="round"
          opacity="0.24"
          filter="url(#rpl-soft)"
        />
        <line
          :x1="60"
          :y1="y(h0)"
          :x2="540"
          :y2="y(h0)"
          stroke="url(#rpl-plane)"
          stroke-width="2.6"
          stroke-dasharray="12 7"
          stroke-linecap="round"
        />
        <rect
          x="62"
          :y="labelY - 17"
          width="178"
          height="23"
          rx="11.5"
          fill="#0a1630"
          fill-opacity="0.95"
          stroke="#e2a846"
          stroke-opacity="0.55"
        />
        <circle cx="77" :cy="labelY - 5.5" r="3" fill="#fcd34d" />
        <text
          :x="150"
          :y="labelY + 0.5"
          font-size="15"
          fill="#fde68a"
          text-anchor="middle"
          class="rpl-lbl rpl-plane-txt"
        >
          <tspan font-family="KaTeX_Main">零势能面</tspan>
          <tspan font-family="KaTeX_Math" font-style="italic" dx="6">h</tspan>
          <tspan font-family="KaTeX_Main" font-size="11" dy="4">0</tspan>
          <tspan dy="-4" font-family="KaTeX_Main">= {{ h0.toFixed(2) }} m</tspan>
        </text>

        <circle :cx="330" :cy="y(H_A)" r="31" fill="url(#rpl-halo-a)" class="rpl-aura" />
        <circle :cx="330" :cy="y(H_B)" r="31" fill="url(#rpl-halo-b)" class="rpl-aura" />
        <circle
          :cx="330"
          :cy="y(H_A)"
          r="11.5"
          fill="url(#rpl-ball-a)"
          stroke="#fff7d6"
          stroke-opacity="0.62"
          stroke-width="1.2"
        />
        <circle :cx="326.5" :cy="y(H_A) - 3.5" r="2.4" fill="#ffffff" opacity="0.52" />
        <circle
          :cx="330"
          :cy="y(H_B)"
          r="11.5"
          fill="url(#rpl-ball-b)"
          stroke="#dbeafe"
          stroke-opacity="0.62"
          stroke-width="1.2"
        />
        <circle :cx="326.5" :cy="y(H_B) - 3.5" r="2.4" fill="#ffffff" opacity="0.52" />

        <text
          :x="306"
          :y="y(H_A) + 5.5"
          font-size="15"
          font-family="KaTeX_Main"
          fill="#cfe3ff"
          text-anchor="end"
          class="rpl-lbl"
        >
          {{ H_A.toFixed(2) }} m
        </text>
        <text
          :x="306"
          :y="y(H_B) + 5.5"
          font-size="15"
          font-family="KaTeX_Main"
          fill="#cfe3ff"
          text-anchor="end"
          class="rpl-lbl"
        >
          {{ H_B.toFixed(2) }} m
        </text>
        <text
          :x="350"
          :y="y(H_A) + 6"
          font-size="20"
          font-weight="700"
          font-family="KaTeX_Main"
          fill="#fde68a"
          class="rpl-lbl"
        >
          A
        </text>
        <text
          :x="350"
          :y="y(H_B) + 6"
          font-size="20"
          font-weight="700"
          font-family="KaTeX_Main"
          fill="#bfdbfe"
          class="rpl-lbl"
        >
          B
        </text>
      </g>
      <rect
        x="1"
        y="1"
        width="598"
        height="160"
        rx="22"
        fill="none"
        stroke="url(#rpl-rim)"
        stroke-width="1.6"
      />
    </svg>

    <div class="rpl-slider">
      <CourseSlider
        v-model="h0"
        :min="H_MIN"
        :max="H_MAX"
        :step="0.25"
        label="零势能面高度"
        label-tex="h_0"
        accent="gold"
      >
        <template #value>
          <Latex :tex="h0Tex" />
        </template>
      </CourseSlider>
    </div>

    <div class="rpl-out">
      <div class="rpl-chip rpl-chip-a"><Latex :tex="epATex" /></div>
      <div class="rpl-chip rpl-chip-b"><Latex :tex="epBTex" /></div>
      <div class="rpl-chip rpl-chip-w"><Latex :tex="wGTex" /></div>
      <div class="rpl-chip rpl-chip-d"><Latex :tex="dEpTex" /></div>
    </div>
  </div>
</template>

<style scoped>
.rpl {
  position: relative;

  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;

  overflow: hidden;

  width: 100%;
  padding: 0.6rem 1rem 0.65rem;
  border: 1px solid rgb(147 197 253 / 24%);
  border-radius: var(--radius-lg);

  background: linear-gradient(160deg, #0b1630 0%, #0f2342 48%, #0a1428 100%);
  box-shadow:
    0 18px 42px rgb(2 6 23 / 42%),
    inset 0 1px 0 rgb(255 255 255 / 8%);
}

.rpl::before {
  content: "";

  position: absolute;
  inset: 0;

  background:
    radial-gradient(ellipse at 18% 0%, rgb(96 165 250 / 14%), transparent 46%),
    radial-gradient(ellipse at 88% 100%, rgb(226 168 70 / 12%), transparent 46%);

  pointer-events: none;
}

.rpl > * {
  position: relative;
}

.rpl-lbl {
  paint-order: stroke;
  stroke: #0b1830;
  stroke-linejoin: round;
  stroke-width: 3.2px;
}

.rpl-plane-txt {
  stroke-width: 0;
}

.rpl-aura {
  transform-origin: center;
  transform-box: fill-box;
  animation: rpl-breathe 3.8s ease-in-out infinite;
}

.rpl-aura:nth-of-type(2) {
  animation-delay: -1.9s;
}

.rpl-slider {
  width: 100%;
  max-width: 560px;
  margin-top: 0.1rem;
}

.rpl-out {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.5rem;

  width: 100%;
  max-width: 600px;
  margin-top: 0.1rem;

  text-align: center;
}

.rpl-chip {
  display: flex;
  align-items: center;
  justify-content: center;

  min-width: 0;
  padding: 0.24rem 0.3rem;
  border: 1px solid rgb(148 163 184 / 22%);
  border-radius: 0.7rem;

  background: rgb(15 23 42 / 55%);

  font-size: 0.9rem;
  white-space: nowrap;
}

.rpl-chip :deep(.katex) {
  font-size: 1em;
}

.rpl-chip-a {
  border-color: rgb(251 191 36 / 42%);
  background: linear-gradient(180deg, rgb(251 191 36 / 16%), rgb(251 191 36 / 6%));
}

.rpl-chip-b {
  border-color: rgb(96 165 250 / 42%);
  background: linear-gradient(180deg, rgb(96 165 250 / 16%), rgb(96 165 250 / 6%));
}

.rpl-chip-w {
  border-color: rgb(74 222 128 / 38%);
  background: linear-gradient(180deg, rgb(74 222 128 / 14%), rgb(74 222 128 / 5%));
}

.rpl-chip-d {
  border-color: rgb(244 114 182 / 36%);
  background: linear-gradient(180deg, rgb(244 114 182 / 14%), rgb(244 114 182 / 5%));
}

@keyframes rpl-breathe {
  0%,
  100% {
    opacity: 0.72;
    transform: scale(0.94);
  }

  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rpl-aura {
    animation: none;
  }
}
</style>
