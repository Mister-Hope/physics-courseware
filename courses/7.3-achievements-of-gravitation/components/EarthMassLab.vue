<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 第 3 页交互：把地球放上"引力秤"。
 *
 * 不计地球自转时，地面上质量为 m 的物体所受重力就等于地球对它的万有引力： mg = G·m·m地/R²，两边的 m 约掉，得 m地 = gR²/G。 拖动 g、R
 * 两个滑块（都是能在地面上测出来的量），实时算出地球质量， 并与公认值 5.98×10²⁴ kg 对照——这就是卡文迪什"称量地球的重量"的含义。
 */

/** 万有引力常量，按教材取 6.67×10⁻¹¹ N·m²/kg² */
const G = 6.67e-11;
/** 公认的地球质量，用来对照（教材与天文年历的取值） */
const REFERENCE = 5.98e24;

/** 地面重力加速度 g（m/s²）：赤道附近约 9.78，两极附近约 9.83 */
const g = ref(9.8);
/** 地球半径 R（10⁶ m）：约 6.37×10⁶ m */
const radius = ref(6.4);

/** 由 mg = Gm m地/R² 解出 m地 = gR²/G —— 真实公式，数值随两个滑块变化 */
const mass = computed(() => (g.value * (radius.value * 1e6) ** 2) / G);
/** 地球半径读数：6.40×10⁶ m（整段交给 KaTeX，数字与量级之间不会有 HTML 空格） */
const radiusTex = computed(() => `${radius.value.toFixed(2)}\\times10^{6}\\ \\text{m}`);
/** 算出的地球质量读数：6.02×10²⁴ kg */
const massTex = computed(() => `${(mass.value / 1e24).toFixed(2)}\\times10^{24}\\ \\text{kg}`);
/** 与公认值的相对偏差（%） */
const deviation = computed(() => ((mass.value - REFERENCE) / REFERENCE) * 100);
/** 偏差文字：正负号用 Unicode 减号才不会看成连字符 */
const deviationText = computed(
  () => `${deviation.value >= 0 ? "+" : "−"}${Math.abs(deviation.value).toFixed(2)}`,
);
</script>

<template>
  <div class="em">
    <div class="em-panel">
      <div class="em-grid">
        <div class="em-cell">
          <div class="em-row">
            <Latex tex="g" /> = <b class="em-num">{{ g.toFixed(2) }}</b>
            <Latex tex="\text{m/s}^2" />
          </div>
          <input
            v-model.number="g"
            class="em-slider"
            type="range"
            min="9.7"
            max="9.9"
            step="0.01"
          />
        </div>
        <div class="em-cell">
          <div class="em-row">
            <Latex tex="R" /> = <b class="em-num"><Latex :tex="radiusTex" /></b>
          </div>
          <input
            v-model.number="radius"
            class="em-slider"
            type="range"
            min="6.2"
            max="6.6"
            step="0.02"
          />
        </div>
      </div>
      <div class="em-out">
        <Latex tex="m_{\text{地}} = \frac{gR^2}{G}" /> =
        <b class="em-num"><Latex :tex="massTex" /></b>
      </div>
      <div class="em-cmp">
        公认值 <Latex tex="5.98\times10^{24}\ \text{kg}" />，相差
        <b class="em-num">{{ deviationText }}</b>%
      </div>
    </div>
    <div class="em-fig">
      <svg
        viewBox="0 0 240 200"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="地球与地面上质量为 m 的物体所受的重力"
      >
        <defs>
          <radialGradient id="em-bg" cx="42%" cy="54%" r="78%">
            <stop offset="0" stop-color="#172c4e" />
            <stop offset="0.6" stop-color="#0b1529" />
            <stop offset="1" stop-color="#070c18" />
          </radialGradient>
          <radialGradient id="em-atmosphere" cx="50%" cy="50%" r="50%">
            <stop offset="0.55" stop-color="#60a5fa" stop-opacity="0.32" />
            <stop offset="0.82" stop-color="#3b82f6" stop-opacity="0.12" />
            <stop offset="1" stop-color="#3b82f6" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="em-block" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fef3c7" />
            <stop offset="0.5" stop-color="#fbbf24" />
            <stop offset="1" stop-color="#b45309" />
          </linearGradient>
          <filter id="em-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="em-glow" x="-45%" y="-45%" width="190%" height="190%">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <!-- 深空观测窗与星点 -->
        <rect
          x="1"
          y="1"
          width="238"
          height="198"
          rx="20"
          fill="url(#em-bg)"
          stroke="#ffffff"
          stroke-opacity="0.09"
          stroke-width="1.1"
        />
        <g fill="#e2e8f0">
          <circle cx="24" cy="32" r="1.2" opacity="0.42" />
          <circle cx="212" cy="30" r="1.1" opacity="0.4" />
          <circle cx="224" cy="92" r="1.3" opacity="0.34" />
          <circle cx="212" cy="176" r="1.2" opacity="0.32" />
          <circle cx="26" cy="176" r="1.1" opacity="0.3" />
          <circle cx="184" cy="118" r="1" opacity="0.34" />
          <circle cx="22" cy="104" r="1" opacity="0.3" />
          <circle cx="76" cy="18" r="1" opacity="0.32" />
          <circle cx="196" cy="56" r="1" opacity="0.3" />
        </g>

        <!-- 地球：大气辉光、环绕柔光与本体 -->
        <circle cx="104" cy="122" r="78" fill="url(#em-atmosphere)" />
        <circle
          cx="104"
          cy="122"
          r="66"
          fill="#3b82f6"
          opacity="0.28"
          filter="url(#em-soft)"
          class="em-atmo"
        />
        <circle
          cx="104"
          cy="122"
          r="62"
          fill="none"
          stroke="#93c5fd"
          stroke-width="1.1"
          opacity="0.36"
          stroke-dasharray="2 9"
          stroke-linecap="round"
        />
        <CelestialEarth :x="104" :y="122" :r="56" />

        <!-- 地面上的物体 m -->
        <circle
          cx="104"
          cy="60"
          r="19"
          fill="#fbbf24"
          opacity="0.22"
          filter="url(#em-soft)"
          class="em-pulse"
        />
        <rect
          x="95"
          y="53"
          width="18"
          height="13"
          rx="3.5"
          fill="url(#em-block)"
          stroke="#fde68a"
          stroke-width="1.4"
        />
        <line
          x1="98.5"
          y1="56"
          x2="109.5"
          y2="56"
          stroke="#fff7d6"
          stroke-width="1.1"
          opacity="0.75"
          stroke-linecap="round"
        />
        <text
          x="104"
          y="44.5"
          text-anchor="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="17"
          fill="#fef3c7"
          stroke="#0b1529"
          stroke-width="3.6"
          paint-order="stroke"
          stroke-linejoin="round"
        >
          m
        </text>

        <!-- 重力 mg 与地球半径 R -->
        <g filter="url(#em-glow)">
          <CourseArrow
            :from="{ x: 104, y: 76 }"
            :to="{ x: 104, y: 103 }"
            stroke="#fb7185"
            stroke-width="3"
            label="mg"
            :label-dx="14"
            :label-dy="3"
          />
        </g>
        <g filter="url(#em-glow)">
          <CourseArrow
            :from="{ x: 104, y: 122 }"
            :to="{ x: 160, y: 122 }"
            stroke="#93c5fd"
            stroke-width="2.8"
            label="R"
            :label-dx="-4"
            :label-dy="-9"
          />
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.em {
  display: flex;
  gap: 1.2rem;
  align-items: center;
  justify-content: center;

  width: 100%;
}

.em-panel {
  display: flex;
  flex: 0 0 56%;
  flex-direction: column;
  gap: 0.5rem;

  min-width: 0;
}

.em-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
}

.em-cell {
  min-width: 0;
}

.em-row {
  color: var(--c-text);
  font-size: 0.95rem;
}

.em-slider {
  width: 100%;
  accent-color: var(--c-accent);
}

.em-num {
  padding: 0 0.15rem;
  color: var(--c-accent);
  font-size: 1.1rem;
}

.em-out {
  padding-top: 0.3rem;
  border-top: 1px solid var(--c-border);
  font-size: 1.05rem;
}

.em-cmp {
  color: var(--c-text-dim);
  font-size: 0.9rem;
}

.em-fig {
  display: flex;
  flex: 0 0 30%;
  align-items: center;
  justify-content: center;

  min-width: 0;
}

.em-fig svg {
  display: block;
  width: auto;
  max-width: 100%;
  height: 8.8rem;
}

.em-atmo {
  animation: em-breathe 3.6s ease-in-out infinite;
}

.em-pulse {
  animation: em-pulse 3.6s ease-in-out infinite;
}

@keyframes em-breathe {
  0%,
  100% {
    opacity: 0.18;
  }

  50% {
    opacity: 0.42;
  }
}

@keyframes em-pulse {
  0%,
  100% {
    opacity: 0.18;
  }

  50% {
    opacity: 0.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .em-atmo,
  .em-pulse {
    animation: none;
  }
}
</style>
