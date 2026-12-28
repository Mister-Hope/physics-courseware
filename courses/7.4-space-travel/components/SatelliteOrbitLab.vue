<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 人造地球卫星轨道实验台（7.4）：拖动滑块改变轨道半径 r，实时按真实公式算出线速度与周期—— v = √(GM/r)，T = 2π√(r³/GM)
 * 并画出轨道（含地球同步卫星的参照轨道）。近地卫星 r ≈ 6.6×10³ km 对应 v ≈ 7.9 km/s、T ≈ 87 min； 移到 4.22×10⁴ km（离地约 3.6×10⁴
 * km）时 T 正好是 24 h，就是地球同步卫星。
 */
const GM = 3.986e14; // 地球引力常量 Gm地（m³/s²）
const R_EARTH = 6400; // 地球半径（km）
const T_DAY = 86400; // 地球自转周期（s）
/** 同步轨道半径：由 T = 2π√(r³/GM) 反解出 r = ∛(GM·T²/4π²)，约 4.22×10⁴ km */
const SYNC_R = Math.cbrt((GM * T_DAY ** 2) / (4 * Math.PI ** 2)) / 1000;

const VIEW = { width: 1000, height: 400 };
/** 地心在画布上的位置 */
const C = { x: 500, y: 200 };
/** 1 km = 多少用户单位（同步轨道的整圆正好落在画布里） */
const PER_KM = 190 / SYNC_R;
/** 卫星画在轨道的 35° 方向（视线清晰，速度箭头也不会压住地球） */
const THETA = (35 * Math.PI) / 180;

const radius = ref(6600);

const altitude = computed(() => radius.value - R_EARTH);
/** 线速度 v = √(GM/r)（km/s） */
const speed = computed(() => Math.sqrt(GM / (radius.value * 1000)) / 1000);
/** 周期 T = 2π√(r³/GM)（min） */
const period = computed(() => (2 * Math.PI * Math.sqrt((radius.value * 1000) ** 3 / GM)) / 60);
/** 是否落在同步轨道上 */
const isSync = computed(() => Math.abs(radius.value - SYNC_R) < 200);

const periodTex = computed(() => {
  const minutes = period.value;

  return minutes >= 120
    ? `${(minutes / 60).toFixed(1)}\\ \\text{h}`
    : `${minutes.toFixed(0)}\\ \\text{min}`;
});

/**
 * 轨道半径（用户单位）：地球用同一个比例尺画，所以低轨会贴着球面——这正是真实的样子
 *
 * @param km - 距离地心的千米数
 * @returns 画布用户单位
 */
const unitOf = (km: number): number => km * PER_KM;

const orbitR = computed(() => unitOf(radius.value));
const earthR = computed(() => unitOf(R_EARTH));
const syncR = computed(() => unitOf(SYNC_R));

/** 卫星当前位置与速度方向（沿轨道逆时针运动，速度与半径垂直） */
const sat = computed(() => ({
  x: C.x + orbitR.value * Math.cos(THETA),
  y: C.y - orbitR.value * Math.sin(THETA),
}));
const velTip = computed(() => ({
  x: sat.value.x - 62 * Math.sin(THETA),
  y: sat.value.y - 62 * Math.cos(THETA),
}));
/** 卫星本体的朝向 = 速度方向（SVG 的 rotate 以屏幕坐标为准） */
const satDeg = computed(() => {
  const deg = (Math.atan2(-Math.cos(THETA), -Math.sin(THETA)) * 180) / Math.PI;

  return deg.toFixed(1);
});
/** 半径 r 的标号：沿半径方向放在卫星外侧，低轨时也不会埋进地球 */
const radiusMid = computed(() => ({
  x: C.x + (orbitR.value + 22) * Math.cos(THETA),
  y: C.y - (orbitR.value + 22) * Math.sin(THETA),
}));
/** 卫星身后的几粒运动余迹（纯装饰） */
const trail = computed(() =>
  [0.1, 0.19, 0.28].map((offset, index) => ({
    x: C.x + orbitR.value * Math.cos(THETA - offset),
    y: C.y - orbitR.value * Math.sin(THETA - offset),
    r: 3.4 - index * 0.7,
    opacity: 0.55 - index * 0.15,
  })),
);
</script>

<template>
  <div class="sol">
    <div class="sol-panel">
      <div class="sol-line">轨道半径 <Latex :tex="`r = ${radius}\\ \\text{km}`" /></div>
      <div class="sol-line dim">
        离地高度 <Latex :tex="`h = ${Math.round(altitude)}\\ \\text{km}`" />
      </div>
      <input
        v-model.number="radius"
        class="sol-slider"
        type="range"
        min="6500"
        :max="42400"
        step="100"
        :aria-label="`轨道半径 ${radius} 千米`"
      />
      <div class="sol-chips">
        <button class="sol-chip" type="button" @click="radius = 6600">近地卫星</button>
        <button class="sol-chip sync" type="button" @click="radius = Math.round(SYNC_R)">
          同步卫星
        </button>
      </div>
      <div class="sol-line">线速度 <Latex :tex="`v = ${speed.toFixed(2)}\\ \\text{km/s}`" /></div>
      <div class="sol-line">周期 <Latex :tex="`T = ${periodTex}`" /></div>
      <div v-if="isSync" class="sol-sync">轨道平面与赤道平面重合，相对地面静止</div>
    </div>
    <div class="sol-fig">
      <svg
        :viewBox="`0 0 ${VIEW.width} ${VIEW.height}`"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="卫星在不同轨道半径上的线速度与周期"
      >
        <defs>
          <radialGradient id="so-bg" cx="0.5" cy="0.48" r="0.72">
            <stop offset="0" stop-color="#122347" />
            <stop offset="0.56" stop-color="#0b1630" />
            <stop offset="1" stop-color="#060b18" />
          </radialGradient>
          <linearGradient
            id="so-rim"
            gradientUnits="userSpaceOnUse"
            x1="1"
            y1="1"
            x2="999"
            y2="399"
          >
            <stop stop-color="#60a5fa" stop-opacity="0.46" />
            <stop offset="1" stop-color="#60a5fa" stop-opacity="0.3" />
          </linearGradient>
          <radialGradient id="so-atmo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0.5" stop-color="#38bdf8" stop-opacity="0" />
            <stop offset="0.72" stop-color="#38bdf8" stop-opacity="0.22" />
            <stop offset="1" stop-color="#38bdf8" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="so-orbit" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#93c5fd" />
            <stop offset="0.5" stop-color="#60a5fa" />
            <stop offset="1" stop-color="#3b82f6" />
          </linearGradient>
          <linearGradient id="so-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#fde68a" />
            <stop offset="1" stop-color="#e2a846" />
          </linearGradient>
          <linearGradient id="so-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#7dd3fc" />
            <stop offset="1" stop-color="#1d4ed8" />
          </linearGradient>
          <linearGradient id="so-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff" />
            <stop offset="0.55" stop-color="#cbd5e1" />
            <stop offset="1" stop-color="#64748b" />
          </linearGradient>
          <radialGradient id="so-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#93c5fd" stop-opacity="0.46" />
            <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
          </radialGradient>
          <filter id="so-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        <rect x="1" y="1" width="998" height="398" rx="26" fill="url(#so-bg)" />
        <rect
          x="1"
          y="1"
          width="998"
          height="398"
          rx="26"
          fill="none"
          stroke="url(#so-rim)"
          stroke-width="1.5"
        />
        <g fill="#cbd5e1">
          <circle class="so-star" cx="62" cy="58" r="1.5" opacity="0.52" />
          <circle class="so-star so-tw2" cx="132" cy="302" r="1.2" opacity="0.44" />
          <circle class="so-star so-tw3" cx="212" cy="82" r="1.1" opacity="0.38" />
          <circle class="so-star so-tw3" cx="884" cy="76" r="1.6" opacity="0.5" />
          <circle class="so-star so-tw3" cx="820" cy="286" r="1.3" opacity="0.46" />
          <circle class="so-star" cx="910" cy="224" r="1.2" opacity="0.4" />
          <circle class="so-star so-tw2" cx="96" cy="222" r="1.1" opacity="0.36" />
          <circle class="so-star so-tw3" cx="302" cy="366" r="1.3" opacity="0.4" />
          <circle class="so-star so-tw2" cx="488" cy="360" r="1.2" opacity="0.38" />
          <circle class="so-star so-tw2" cx="742" cy="342" r="1.3" opacity="0.42" />
          <circle class="so-star" cx="856" cy="124" r="1.1" opacity="0.36" />
        </g>
        <circle :cx="C.x" :cy="C.y" :r="earthR + 40" fill="url(#so-atmo)" />
        <circle
          class="so-sync-glow"
          :cx="C.x"
          :cy="C.y"
          :r="syncR"
          fill="none"
          stroke="#e2a846"
          stroke-width="8"
          opacity="0.2"
          filter="url(#so-soft)"
        />
        <circle
          class="so-sync-orbit"
          :cx="C.x"
          :cy="C.y"
          :r="syncR"
          fill="none"
          stroke="url(#so-gold)"
          stroke-width="2.2"
          stroke-dasharray="10 8"
          stroke-linecap="round"
          :opacity="isSync ? 0.95 : 0.52"
        />
        <g>
          <rect
            :x="C.x - syncR * 0.74 - 84"
            :y="C.y - syncR * 0.74 - 27"
            width="90"
            height="26"
            rx="13"
            fill="#0a1530"
            fill-opacity="0.9"
            :stroke="isSync ? '#fde68a' : '#e2a846'"
            stroke-opacity="0.5"
          />
          <text
            :x="C.x - syncR * 0.74 - 39"
            :y="C.y - syncR * 0.74 - 9"
            text-anchor="middle"
            font-size="16"
            font-weight="600"
            fill="#fde68a"
            opacity="0.94"
          >
            同步轨道
          </text>
        </g>
        <CelestialEarth :x="C.x" :y="C.y" :r="earthR" label="地球" :label-size="18" />
        <circle
          class="so-orbit-glow"
          :cx="C.x"
          :cy="C.y"
          :r="orbitR"
          fill="none"
          stroke="#60a5fa"
          stroke-width="9"
          opacity="0.24"
          filter="url(#so-soft)"
        />
        <circle
          :cx="C.x"
          :cy="C.y"
          :r="orbitR"
          fill="none"
          stroke="url(#so-orbit)"
          stroke-width="3"
        />
        <circle
          v-for="(dot, index) in trail"
          :key="index"
          :cx="dot.x"
          :cy="dot.y"
          :r="dot.r"
          fill="#93c5fd"
          :opacity="dot.opacity"
          filter="url(#so-soft)"
        />
        <line
          :x1="C.x"
          :y1="C.y"
          :x2="sat.x"
          :y2="sat.y"
          stroke="#cbd5e1"
          stroke-width="1.7"
          stroke-dasharray="7 5"
          opacity="0.82"
        />
        <circle :cx="C.x" :cy="C.y" r="3.2" fill="#e2e8f0" stroke="#60a5fa" stroke-width="1.4" />
        <text
          :x="radiusMid.x"
          :y="radiusMid.y"
          text-anchor="middle"
          dominant-baseline="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="21"
          font-weight="700"
          fill="#dbeafe"
          stroke="#0b1630"
          stroke-width="4"
          paint-order="stroke"
          stroke-linejoin="round"
        >
          r
        </text>
        <CourseArrow
          :from="sat"
          :to="velTip"
          stroke="#7dd3fc"
          :stroke-width="2.8"
          label="v"
          :label-dx="10"
          :label-dy="-10"
        />
        <circle class="so-sat-halo" :cx="sat.x" :cy="sat.y" r="34" fill="url(#so-halo)" />
        <g :transform="`translate(${sat.x} ${sat.y}) rotate(${satDeg})`">
          <rect
            x="-36"
            y="-6.5"
            width="21"
            height="13"
            rx="2"
            fill="url(#so-panel)"
            stroke="#bfdbfe"
            stroke-width="0.9"
          />
          <rect
            x="15"
            y="-6.5"
            width="21"
            height="13"
            rx="2"
            fill="url(#so-panel)"
            stroke="#bfdbfe"
            stroke-width="0.9"
          />
          <path
            d="M -29 -6.5 V 6.5 M -22 -6.5 V 6.5 M 22 -6.5 V 6.5 M 29 -6.5 V 6.5"
            stroke="#e0f2fe"
            stroke-width="0.6"
            opacity="0.5"
          />
          <line x1="-15" y1="-1.8" x2="-10" y2="-1.8" stroke="#cbd5e1" stroke-width="1.6" />
          <line x1="-15" y1="1.8" x2="-10" y2="1.8" stroke="#94a3b8" stroke-width="1.2" />
          <line x1="10" y1="0" x2="15" y2="0" stroke="#cbd5e1" stroke-width="1.6" />
          <rect
            x="-10.5"
            y="-7"
            width="21"
            height="14"
            rx="3.2"
            fill="url(#so-body)"
            stroke="#f8fafc"
            stroke-width="1"
          />
          <rect x="-6.5" y="-3.6" width="13" height="7.2" rx="1.6" fill="#334155" opacity="0.72" />
          <circle cx="0" cy="0" r="2.1" fill="#7dd3fc" />
          <circle cx="-2.2" cy="-2.2" r="0.9" fill="#ffffff" opacity="0.8" />
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.sol {
  display: flex;
  gap: 1.1rem;
  align-items: center;
  width: 100%;
}

.sol-panel {
  display: flex;
  flex: 0 0 25%;
  flex-direction: column;
  gap: 0.45rem;

  min-width: 0;
}

.sol-line {
  color: var(--c-text);
  font-size: 0.95rem;
}

.sol-line.dim {
  color: var(--c-text-dim);
  font-size: 0.86rem;
}

.sol-slider {
  width: 100%;
  accent-color: var(--c-accent);
}

.sol-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.sol-chip {
  padding: 0.15rem 0.6rem;
  border: 1px solid rgb(96 165 250 / 45%);
  border-radius: 2rem;

  background: rgb(96 165 250 / 12%);
  color: #60a5fa;

  font-size: 0.78rem;

  cursor: pointer;

  transition: all 0.25s ease;
}

.sol-chip.sync {
  border-color: rgb(226 168 70 / 45%);
  background: rgb(226 168 70 / 12%);
  color: #e2a846;
}

.sol-chip:hover {
  filter: brightness(1.18);
}

.sol-sync {
  color: #e2a846;
  font-size: 0.86rem;
  line-height: 1.5;
}

.sol-fig {
  flex: 1 1 auto;
  min-width: 0;
  filter: drop-shadow(0 14px 24px rgb(0 0 0 / 32%));
}

.sol-fig svg {
  display: block;
  width: 100%;
  height: auto;
}

.so-star {
  animation: so-twinkle 3.8s ease-in-out infinite;
}

.so-tw2 {
  animation-delay: -1.4s;
}

.so-tw3 {
  animation-delay: -2.6s;
}

.so-sync-orbit {
  animation: so-sync-flow 5s linear infinite;
}

.so-orbit-glow {
  animation: so-breathe 2.8s ease-in-out infinite;
}

.so-sync-glow {
  animation: so-breathe 3.4s ease-in-out infinite;
}

.so-sat-halo {
  transform-origin: center;
  transform-box: fill-box;
  animation: so-pulse 2.8s ease-in-out infinite;
}

@keyframes so-twinkle {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 0.72;
  }
}

@keyframes so-sync-flow {
  to {
    stroke-dashoffset: -36;
  }
}

@keyframes so-breathe {
  0%,
  100% {
    opacity: 0.16;
  }

  50% {
    opacity: 0.3;
  }
}

@keyframes so-pulse {
  0%,
  100% {
    opacity: 0.72;
    transform: scale(0.88);
  }

  50% {
    opacity: 1;
    transform: scale(1.12);
  }
}

@media (prefers-reduced-motion: reduce) {
  .so-star,
  .so-sync-orbit,
  .so-orbit-glow,
  .so-sync-glow,
  .so-sat-halo {
    animation: none;
  }
}
</style>
