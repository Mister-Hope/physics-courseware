<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 第 5 页：时间延缓实验——两只完全一样的钟，一只静止（地面），一只随物体以 v 运动。
 *
 * 真实公式：γ = 1/√(1−(v/c)²)，Δt = γ·Δτ。运动钟的指针转速取地面钟的 1/γ， 于是任一时刻两只钟的读数之比都等于 γ：越接近光速，运动钟走得越慢（时间延缓越显著）。
 * 右侧的 γ 表按同一公式逐行算出，只把最接近当前 v/c 的那一行高亮。
 */

/** 当前 v/c */
const beta = ref(0.9);
/** γ = 1/√(1−(v/c)²) —— 全部读数由它算出 */
const gamma = computed(() => 1 / Math.sqrt(1 - beta.value ** 2));

/** γ 表用的取样点 */
const SAMPLES = [0.5, 0.9, 0.99, 0.999];
/** 最接近当前 v/c 的取样点（用于高亮） */
const nearest = computed(() =>
  SAMPLES.reduce(
    (best, cur) => (Math.abs(cur - beta.value) < Math.abs(best - beta.value) ? cur : best),
    SAMPLES[0],
  ),
);
const rows = computed(() =>
  SAMPLES.map((sample) => ({
    beta: sample,
    gamma: 1 / Math.sqrt(1 - sample ** 2),
    active: sample === nearest.value,
  })),
);

/* ── 两钟对走：地面钟 4 s 转一圈，运动钟 4γ s 转一圈 ── */
const PERIOD = 4;
const elapsed = ref(0);
let rafId = 0;
let last = 0;

/**
 * 累计真实经过的时间（s），让两只钟的指针各自按自己的速率走
 *
 * @param now - RequestAnimationFrame 给的时间戳（ms）
 */
const tick = (now: number): void => {
  if (!last) last = now;
  elapsed.value += (now - last) / 1000;
  last = now;
  rafId = requestAnimationFrame(tick);
};

onMounted(() => {
  rafId = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(rafId));

/**
 * 指针端点：转一周用 period 秒，从 12 点方向顺时针
 *
 * @param period - 转一周所需的时间（s）——地面钟取 PERIOD，运动钟取 PERIOD × γ
 * @returns 指针末端在钟面 viewBox 里的坐标
 */
const handAt = (period: number): { x: number; y: number } => {
  const angle = ((-90 + 360 * ((elapsed.value / period) % 1)) * Math.PI) / 180;

  return { x: 55 + 33 * Math.cos(angle), y: 55 + 33 * Math.sin(angle) };
};
const groundHand = computed(() => handAt(PERIOD));
const movingHand = computed(() => handAt(PERIOD * gamma.value));

/** 地面钟读数（s）与运动钟读数（s） */
const groundReading = computed(() => elapsed.value);
const movingReading = computed(() => elapsed.value / gamma.value);

/** 钟面刻度的角度（12 个） */
const TICKS = Array.from({ length: 12 }, (_, index) => index * 30);
/** 每分钟小刻度（去掉与整点大刻度重合的方向） */
const FINE_TICKS = Array.from({ length: 60 }, (_, index) => index * 6).filter(
  (angle) => angle % 30 !== 0,
);
</script>

<template>
  <div class="td">
    <div class="td-grid">
      <div class="td-clocks">
        <div class="td-clock td-clock-ground">
          <div class="td-cap">地面上的钟</div>
          <svg
            class="td-face td-face-ground"
            viewBox="0 0 110 110"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="td-dial-gold" cx="38%" cy="30%" r="76%">
                <stop offset="0%" stop-color="#1d3354" />
                <stop offset="54%" stop-color="#0f1f3a" />
                <stop offset="100%" stop-color="#07101f" />
              </radialGradient>
              <radialGradient id="td-warm-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="td-rim-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#fef3c7" />
                <stop offset="46%" stop-color="#e2a846" />
                <stop offset="100%" stop-color="#f59e0b" />
              </linearGradient>
              <radialGradient id="td-hub-gold" cx="38%" cy="34%" r="70%">
                <stop offset="0%" stop-color="#fffbe8" />
                <stop offset="46%" stop-color="#fbbf24" />
                <stop offset="100%" stop-color="#92400e" />
              </radialGradient>
              <filter id="td-soft-gold" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="2.1" />
              </filter>
            </defs>
            <circle cx="55" cy="55" r="47" fill="url(#td-dial-gold)" />
            <circle cx="55" cy="55" r="33" fill="url(#td-warm-glow)" />
            <circle
              cx="55"
              cy="55"
              r="48"
              fill="none"
              stroke="url(#td-rim-gold)"
              stroke-width="3"
            />
            <circle
              cx="55"
              cy="55"
              r="43"
              fill="none"
              stroke="#fbbf24"
              stroke-opacity="0.14"
              stroke-width="0.9"
            />
            <circle
              cx="55"
              cy="55"
              r="33"
              fill="none"
              stroke="#fcd34d"
              stroke-opacity="0.13"
              stroke-width="0.9"
              stroke-dasharray="1.4 3.2"
            />
            <line
              v-for="item in FINE_TICKS"
              :key="`fine-${item}`"
              :x1="55 + 44.6 * Math.cos((item * Math.PI) / 180)"
              :y1="55 + 44.6 * Math.sin((item * Math.PI) / 180)"
              :x2="55 + 42.1 * Math.cos((item * Math.PI) / 180)"
              :y2="55 + 42.1 * Math.sin((item * Math.PI) / 180)"
              stroke="#cbd5e1"
              stroke-width="1.15"
              stroke-linecap="round"
              opacity="0.48"
            />
            <line
              v-for="item in TICKS"
              :key="`major-${item}`"
              :x1="55 + 44 * Math.cos(((item - 90) * Math.PI) / 180)"
              :y1="55 + 44 * Math.sin(((item - 90) * Math.PI) / 180)"
              :x2="55 + 37.5 * Math.cos(((item - 90) * Math.PI) / 180)"
              :y2="55 + 37.5 * Math.sin(((item - 90) * Math.PI) / 180)"
              stroke="#fcd34d"
              stroke-width="2.2"
              stroke-linecap="round"
              opacity="0.9"
            />
            <line
              :x1="55 - (groundHand.x - 55) * 0.2"
              :y1="55 - (groundHand.y - 55) * 0.2"
              :x2="groundHand.x"
              :y2="groundHand.y"
              stroke="#fbbf24"
              stroke-width="6.4"
              stroke-linecap="round"
              opacity="0.38"
              filter="url(#td-soft-gold)"
            />
            <line
              :x1="55 - (groundHand.x - 55) * 0.2"
              :y1="55 - (groundHand.y - 55) * 0.2"
              :x2="groundHand.x"
              :y2="groundHand.y"
              stroke="#fcd34d"
              stroke-width="3.2"
              stroke-linecap="round"
            />
            <circle
              cx="55"
              cy="55"
              r="5.1"
              fill="url(#td-hub-gold)"
              stroke="#fff7d6"
              stroke-opacity="0.55"
              stroke-width="0.8"
            />
          </svg>
          <div class="td-read">
            <Latex :tex="`\\Delta t = ${groundReading.toFixed(1)}\\ \\text{s}`" />
          </div>
        </div>

        <div class="td-clock td-clock-moving">
          <div class="td-cap">运动的钟</div>
          <svg
            class="td-face td-face-moving"
            viewBox="0 0 110 110"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="td-dial-blue" cx="38%" cy="30%" r="76%">
                <stop offset="0%" stop-color="#1a3a66" />
                <stop offset="54%" stop-color="#0d2142" />
                <stop offset="100%" stop-color="#060f21" />
              </radialGradient>
              <radialGradient id="td-cool-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.16" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="td-rim-blue" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#e0f2fe" />
                <stop offset="46%" stop-color="#60a5fa" />
                <stop offset="100%" stop-color="#2563eb" />
              </linearGradient>
              <radialGradient id="td-hub-blue" cx="38%" cy="34%" r="70%">
                <stop offset="0%" stop-color="#eff6ff" />
                <stop offset="46%" stop-color="#60a5fa" />
                <stop offset="100%" stop-color="#1e40af" />
              </radialGradient>
              <filter id="td-soft-blue" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="2.1" />
              </filter>
            </defs>
            <circle cx="55" cy="55" r="47" fill="url(#td-dial-blue)" />
            <circle cx="55" cy="55" r="33" fill="url(#td-cool-glow)" />
            <circle
              cx="55"
              cy="55"
              r="48"
              fill="none"
              stroke="url(#td-rim-blue)"
              stroke-width="3"
            />
            <circle
              cx="55"
              cy="55"
              r="43"
              fill="none"
              stroke="#60a5fa"
              stroke-opacity="0.14"
              stroke-width="0.9"
            />
            <circle
              cx="55"
              cy="55"
              r="33"
              fill="none"
              stroke="#93c5fd"
              stroke-opacity="0.13"
              stroke-width="0.9"
              stroke-dasharray="1.4 3.2"
            />
            <line
              v-for="item in FINE_TICKS"
              :key="`fine-${item}`"
              :x1="55 + 44.6 * Math.cos((item * Math.PI) / 180)"
              :y1="55 + 44.6 * Math.sin((item * Math.PI) / 180)"
              :x2="55 + 42.1 * Math.cos((item * Math.PI) / 180)"
              :y2="55 + 42.1 * Math.sin((item * Math.PI) / 180)"
              stroke="#cbd5e1"
              stroke-width="1.15"
              stroke-linecap="round"
              opacity="0.42"
            />
            <line
              v-for="item in TICKS"
              :key="`major-${item}`"
              :x1="55 + 44 * Math.cos(((item - 90) * Math.PI) / 180)"
              :y1="55 + 44 * Math.sin(((item - 90) * Math.PI) / 180)"
              :x2="55 + 37.5 * Math.cos(((item - 90) * Math.PI) / 180)"
              :y2="55 + 37.5 * Math.sin(((item - 90) * Math.PI) / 180)"
              stroke="#93c5fd"
              stroke-width="2.2"
              stroke-linecap="round"
              opacity="0.9"
            />
            <line
              :x1="55 - (movingHand.x - 55) * 0.2"
              :y1="55 - (movingHand.y - 55) * 0.2"
              :x2="movingHand.x"
              :y2="movingHand.y"
              stroke="#60a5fa"
              stroke-width="6.4"
              stroke-linecap="round"
              opacity="0.4"
              filter="url(#td-soft-blue)"
            />
            <line
              :x1="55 - (movingHand.x - 55) * 0.2"
              :y1="55 - (movingHand.y - 55) * 0.2"
              :x2="movingHand.x"
              :y2="movingHand.y"
              stroke="#93c5fd"
              stroke-width="3.2"
              stroke-linecap="round"
            />
            <circle
              cx="55"
              cy="55"
              r="5.1"
              fill="url(#td-hub-blue)"
              stroke="#e0f2fe"
              stroke-opacity="0.55"
              stroke-width="0.8"
            />
          </svg>
          <div class="td-read td-read-2">
            <Latex :tex="`\\Delta\\tau = ${movingReading.toFixed(1)}\\ \\text{s}`" />
          </div>
        </div>
      </div>

      <div class="td-side">
        <div class="td-slider">
          <CourseSlider
            v-model="beta"
            layout="bare"
            :min="0.1"
            :max="0.999"
            :step="0.001"
            aria-label="速度与光速的比值"
          />
          <div class="td-now">
            <Latex :tex="`v = ${beta.toFixed(3)}c`" />
            <span class="td-sep">→</span>
            <span class="td-gamma"><Latex :tex="`\\gamma = ${gamma.toFixed(3)}`" /></span>
          </div>
        </div>

        <div class="td-rows">
          <div
            v-for="row in rows"
            :key="row.beta"
            class="td-row"
            :class="{ 'is-active': row.active }"
          >
            <Latex :tex="`v = ${row.beta}c`" />
            <Latex :tex="`\\gamma = ${row.gamma.toFixed(row.gamma < 2 ? 3 : 2)}`" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.td {
  width: 100%;
  min-width: 0;
}

.td-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.99fr) minmax(0, 1.01fr);
  gap: 0.78rem;
  align-items: center;
}

.td-clocks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.38rem;
  min-width: 0;
}

.td-clock {
  position: relative;

  min-width: 0;
  padding: 0.3rem 0.06rem 0.24rem;
  border: 1px solid rgb(226 168 70 / 24%);
  border-radius: 1rem;

  background:
    radial-gradient(circle at 50% 30%, rgb(251 191 36 / 9%), transparent 58%),
    linear-gradient(160deg, rgb(30 41 59 / 76%), rgb(8 15 30 / 76%));
  box-shadow:
    inset 0 1px rgb(255 255 255 / 6%),
    0 8px 18px rgb(2 6 23 / 32%);

  text-align: center;
}

.td-clock-moving {
  border-color: rgb(96 165 250 / 26%);
  background:
    radial-gradient(circle at 50% 30%, rgb(56 189 248 / 10%), transparent 58%),
    linear-gradient(160deg, rgb(23 37 84 / 62%), rgb(7 13 28 / 78%));
}

.td-cap {
  margin-bottom: 0.12rem;

  color: #fde68a;

  font-weight: 700;
  font-size: 0.73rem;
  line-height: 1.32;
  letter-spacing: 0;
  white-space: nowrap;
}

.td-cap::before {
  content: "";

  display: inline-block;
  vertical-align: 0.05rem;

  width: 0.24rem;
  height: 0.24rem;
  margin-right: 0.14rem;
  border-radius: 50%;

  background: currentcolor;
  box-shadow: 0 0 6px currentcolor;
}

.td-clock-moving .td-cap {
  color: #93c5fd;
}

.td-face {
  display: block;

  width: 3.9rem;
  max-width: 100%;
  height: auto;
  margin: 0 auto;
}

.td-face-ground {
  filter: drop-shadow(0 0 5px rgb(251 191 36 / 26%)) drop-shadow(0 5px 7px rgb(2 6 23 / 45%));
}

.td-face-moving {
  filter: drop-shadow(0 0 5px rgb(96 165 250 / 30%)) drop-shadow(0 5px 7px rgb(2 6 23 / 45%));
}

.td-read {
  margin-top: 0.04rem;

  color: #fcd34d;

  font-weight: 600;
  font-size: 0.82rem;
  white-space: nowrap;
}

.td-read-2 {
  color: #93c5fd;
}

.td-side {
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
  min-width: 0;
}

.td-now {
  display: flex;
  flex-wrap: nowrap;
  gap: 0.4rem;
  align-items: baseline;
  justify-content: center;

  color: var(--c-text);

  font-size: 0.9rem;
  white-space: nowrap;
}

.td-sep {
  color: var(--c-text-dim);
}

.td-gamma {
  color: #fcd34d;
  font-weight: 600;
}

.td-rows {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
}

.td-row {
  display: flex;
  justify-content: space-between;

  padding: 0.035rem 0.5rem;
  border: 1px solid transparent;
  border-radius: 0.5rem;

  color: var(--c-text-dim);

  font-size: 0.8rem;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.td-row.is-active {
  border-color: rgb(226 168 70 / 28%);
  background: linear-gradient(90deg, rgb(226 168 70 / 18%), rgb(226 168 70 / 5%));
  color: #f8fafc;
  box-shadow: inset 2px 0 #e2a846;
}
</style>
