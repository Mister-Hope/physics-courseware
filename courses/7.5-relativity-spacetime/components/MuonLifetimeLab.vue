<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 第 7 页：μ 子实验——从高空（取 10 km）产生、以 v 飞向地面的一批 μ 子，能到达地面的有多少？
 *
 * 两个预言都用真实公式算： 经典：寿命恒为 τ₀ = 2.2 μs，到达地面的比例 = e^(−h/vτ₀)； 相对论：地面上测得寿命 Δt = γτ₀（γ =
 * 1/√(1−(v/c)²)），到达比例 = e^(−h/(vΔt))。 点阵里点亮的个数 = 40 × 到达比例（四舍五入），随速度滑块真实变化。
 */

/** μ 子低速运动时的平均寿命 τ₀（s） */
const TAU0 = 2.2e-6;
/** 真空中的光速（m/s） */
const C = 3e8;
/** μ 子产生的高度（m） */
const H = 1e4;
/** 点阵里假设的 μ 子个数 */
const N = 40;

/** 当前 v/c */
const beta = ref(0.99);
/** γ = 1/√(1−(v/c)²) */
const gamma = computed(() => 1 / Math.sqrt(1 - beta.value ** 2));
/** 地面上测得的平均寿命 Δt = γτ₀（s） */
const tauRel = computed(() => gamma.value * TAU0);
/** 经典预言的平均飞行距离 vτ₀（m） */
const dClassic = computed(() => beta.value * C * TAU0);
/** 相对论预言的平均飞行距离 vΔt（m） */
const dRel = computed(() => beta.value * C * tauRel.value);
/** 从 10 km 高空落到地面的时间（s） */
const fallTime = computed(() => H / (beta.value * C));
/** 到达地面的比例 */
const pClassic = computed(() => Math.exp(-fallTime.value / TAU0));
const pRel = computed(() => Math.exp(-fallTime.value / tauRel.value));
/** 40 个 μ 子里平均能到达地面的个数 */
const nClassic = computed(() => N * pClassic.value);
const nRel = computed(() => N * pRel.value);

/**
 * 把存活的那几个点在 40 个位置里均匀铺开，避免全挤在一头
 *
 * @param count - 平均能到达地面的个数
 * @returns 长度 N 的布尔数组（true = 该位置画成"到达地面"）
 */
const spreadDots = (count: number): boolean[] => {
  const alive = new Set<number>();

  for (let index = 0; index < count; index += 1)
    alive.add(Math.min(N - 1, Math.round((index + 0.5) * (N / count))));

  return Array.from({ length: N }, (_, index) => alive.has(index));
};

/** 两种预言下"到达地面"的点阵 */
const dots = computed(() => ({
  classic: spreadDots(Math.round(nClassic.value)),
  rel: spreadDots(Math.round(nRel.value)),
}));
</script>

<template>
  <div class="mu">
    <div class="mu-row">
      <div class="mu-text">
        <div class="mu-head">
          <span class="mu-tag">经典预言</span>寿命始终是 <Latex tex="\tau_0 = 2.2\ \mu\text{s}" />
        </div>
        <div class="mu-stat">
          到达地面：平均 <b class="mu-bad">{{ Math.round(nClassic) }}</b> / {{ N }} 个（{{
            (pClassic * 100).toFixed(3)
          }}%）· 平均飞行 <Latex :tex="`${dClassic.toFixed(0)}\\ \\text{m}`" />
        </div>
      </div>
      <div class="mu-dots">
        <span
          v-for="(alive, index) in dots.classic"
          :key="index"
          class="mu-dot"
          :class="{ 'is-alive': alive }"
          :style="alive ? { animationDelay: `-${(index % 9) * 0.27}s` } : undefined"
        />
      </div>
    </div>

    <div class="mu-row">
      <div class="mu-text">
        <div class="mu-head">
          <span class="mu-tag mu-tag-2">相对论预言</span>地面上测得寿命
          <Latex
            :tex="`\\Delta t = \\gamma\\tau_0 = ${(tauRel * 1e6).toFixed(1)}\\ \\mu\\text{s}`"
          />
        </div>
        <div class="mu-stat">
          到达地面：平均 <b class="mu-ok">{{ Math.round(nRel) }}</b> / {{ N }} 个（{{
            (pRel * 100).toFixed(1)
          }}%）· 平均飞行 <Latex :tex="`${dRel.toFixed(0)}\\ \\text{m}`" />
        </div>
      </div>
      <div class="mu-dots">
        <span
          v-for="(alive, index) in dots.rel"
          :key="index"
          class="mu-dot"
          :class="{ 'is-alive': alive }"
          :style="alive ? { animationDelay: `-${(index % 9) * 0.27}s` } : undefined"
        />
      </div>
    </div>

    <div class="mu-ctrl">
      <CourseSlider
        v-model="beta"
        class="mu-slider"
        layout="bare"
        :min="0.95"
        :max="0.9999"
        :step="0.0001"
        aria-label="μ 子速度与光速的比值"
      />
      <div class="mu-read">
        <Latex :tex="`v = ${beta.toFixed(4)}c`" />
        <span class="mu-sep">·</span>
        <Latex :tex="`\\gamma = ${gamma.toFixed(2)}`" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.mu {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;

  width: 100%;
  min-width: 0;
}

.mu-row {
  position: relative;

  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
  align-items: center;

  overflow: hidden;

  padding: 0.22rem 0.55rem 0.22rem 0.8rem;
  border: 1px solid rgb(248 113 113 / 22%);
  border-radius: 0.92rem;

  background:
    radial-gradient(ellipse at 88% 50%, rgb(248 113 113 / 8%), transparent 52%),
    linear-gradient(120deg, rgb(15 23 42 / 88%), rgb(10 17 32 / 58%));
  box-shadow:
    inset 0 1px rgb(255 255 255 / 4%),
    0 5px 14px rgb(2 6 23 / 22%);
}

.mu-row + .mu-row {
  border-color: rgb(226 168 70 / 26%);
  background:
    radial-gradient(ellipse at 88% 50%, rgb(251 191 36 / 10%), transparent 52%),
    linear-gradient(120deg, rgb(15 23 42 / 88%), rgb(10 17 32 / 58%));
}

.mu-row::before {
  content: "";

  position: absolute;
  top: 16%;
  bottom: 16%;
  left: 0;

  width: 3px;
  border-radius: 0 3px 3px 0;

  background: linear-gradient(180deg, #fca5a5, #ef4444);
  box-shadow: 0 0 8px rgb(248 113 113 / 65%);
}

.mu-row + .mu-row::before {
  background: linear-gradient(180deg, #fde68a, #d97706);
  box-shadow: 0 0 8px rgb(251 191 36 / 70%);
}

.mu-text {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
  min-width: 0;
}

.mu-head {
  color: #cbd5e1;
  font-size: 0.8rem;
  line-height: 1.4;
}

.mu-tag {
  margin-right: 0.42rem;
  padding: 0.025rem 0.46rem;
  border: 1px solid rgb(248 113 113 / 42%);
  border-radius: 999px;

  background: rgb(248 113 113 / 11%);
  color: #fca5a5;

  font-weight: 700;
  font-size: 0.74rem;
  letter-spacing: 0.02em;
  white-space: nowrap;
}

.mu-tag-2 {
  border-color: rgb(251 191 36 / 52%);
  background: rgb(251 191 36 / 12%);
  color: #fcd34d;
}

.mu-dots {
  display: grid;
  grid-template-columns: repeat(20, 0.68rem);
  gap: 0.16rem;

  padding: 0.16rem 0.3rem;
  border: 1px solid rgb(148 163 184 / 11%);
  border-radius: 0.62rem;

  background: rgb(2 6 23 / 48%);
  box-shadow: inset 0 1px 3px rgb(0 0 0 / 35%);
}

.mu-dot {
  width: 0.68rem;
  height: 0.68rem;
  border: 1px solid rgb(71 85 105 / 72%);
  border-radius: 50%;

  background: radial-gradient(circle at 38% 34%, rgb(51 65 85 / 90%), rgb(15 23 42 / 95%));

  transition:
    background 0.2s ease,
    box-shadow 0.2s ease;
}

.mu-dot.is-alive {
  border-color: #fde68a;
  background: radial-gradient(circle at 35% 32%, #fffbeb 0, #fbbf24 44%, #d97706 100%);
  box-shadow: 0 0 8px rgb(251 191 36 / 78%);
  animation: mu-pulse-gold 2.3s ease-in-out infinite;
}

.mu-row:first-child .mu-dot.is-alive {
  border-color: #fca5a5;
  background: radial-gradient(circle at 35% 32%, #fff1f2 0, #f87171 44%, #b91c1c 100%);
  box-shadow: 0 0 7px rgb(248 113 113 / 72%);
  animation: mu-pulse-red 2.3s ease-in-out infinite;
}

.mu-stat {
  color: #cbd5e1;
  font-size: 0.78rem;
  line-height: 1.45;
  white-space: nowrap;
}

.mu-ok {
  color: #fcd34d;
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 9px rgb(251 191 36 / 40%);
}

.mu-bad {
  color: #f87171;
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 9px rgb(248 113 113 / 34%);
}

.mu-ctrl {
  display: flex;
  gap: 0.8rem;
  align-items: center;

  min-width: 0;
  padding-top: 0.03rem;
}

.mu-slider {
  flex: 1;
  min-width: 0;
}

.mu-read {
  display: flex;
  gap: 0.4rem;
  align-items: baseline;

  padding: 0.07rem 0.62rem;
  border: 1px solid rgb(226 168 70 / 25%);
  border-radius: 999px;

  background: linear-gradient(180deg, rgb(226 168 70 / 11%), rgb(226 168 70 / 4%));
  color: #fcd34d;

  white-space: nowrap;
}

.mu-sep {
  color: rgb(253 230 138 / 55%);
}

@keyframes mu-pulse-gold {
  0%,
  100% {
    box-shadow: 0 0 6px rgb(251 191 36 / 58%);
  }

  50% {
    box-shadow:
      0 0 12px rgb(251 191 36 / 92%),
      0 0 4px rgb(254 243 199 / 80%);
  }
}

@keyframes mu-pulse-red {
  0%,
  100% {
    box-shadow: 0 0 6px rgb(248 113 113 / 54%);
  }

  50% {
    box-shadow: 0 0 12px rgb(248 113 113 / 88%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mu-dot.is-alive {
    animation: none;
  }
}
</style>
