<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 第 4 页：车厢中央的光源闪一下光——左图是车上观察者（车厢参考系），右图是地面观察者（地面参考系）。
 *
 * 动画用**真实相对论关系**算：取 c = 1、车厢固有长度 L = 1、β = v/c = 0.5（γ = 1.1547）。 车上：光向前后速率相同、光源在中央 ⇒ 两壁**同时**被照到（β
 * 无关，恒在 t = L/2c）。 地面：光对地速率仍是 c，但车厢在光传播的时间里向前走 ⇒ 后壁迎光、前壁追光， t后 = (L/2γ)/(c+v)、t前 = (L/2γ)/(c−v)，β =
 * 0.5 时 t后 : t前 = 1 : 3（先到后壁）。 两条时间线都从同一次闪光算起，动画按地面系的前壁到达时刻归一化。
 */

const BETA = 0.5;
const GAMMA = 1 / Math.sqrt(1 - BETA ** 2);
/** 前壁（追光）被照到的时刻——最晚的那个事件，动画到它结束 */
const T_FRONT = 1 / GAMMA / 2 / (1 - BETA);
/** 后壁（迎光）被照到的时刻 */
const T_REAR = 1 / GAMMA / 2 / (1 + BETA);
/** 像素 / 车厢固有长度（两幅图同一比例，地面系里车厢长度才看得出收缩） */
const SCALE = 230;
/** 车厢在车厢系里的长度（px）与中线高度 */
const CAR_LEN = SCALE;
const CAR_CENTER_A = 190;
const MID_Y = 74;
/** 地面系里闪光发出点的横坐标（此后不再移动） */
const EMIT_X = 120;
/** 地面线高度 */
const GROUND_Y = 120;

const p = ref(0);
let rafId = 0;
let startedAt = 0;
const DURATION = 2600;

/**
 * 推进动画：把真实经过的时间映射成 0→1 的播放进度
 *
 * @param now - RequestAnimationFrame 给的时间戳（ms）
 */
const tick = (now: number): void => {
  if (!startedAt) startedAt = now;
  const k = Math.min(1, (now - startedAt) / DURATION);
  p.value = k;
  if (k < 1) rafId = requestAnimationFrame(tick);
};

/** 播放（进页面自动播一次，点一下重播） */
const play = (): void => {
  cancelAnimationFrame(rafId);
  startedAt = 0;
  p.value = 0;
  rafId = requestAnimationFrame(tick);
};

onMounted(play);
onBeforeUnmount(() => cancelAnimationFrame(rafId));

/** 当前时刻（以车厢固有长度 L = 1、光速 c = 1 为单位） */
const time = computed(() => p.value * T_FRONT);

/* ── 车厢参考系（左图） ── */
/** 车厢系里光已经走过的路程（px）：到达两壁的时刻是 L/2c，之后不再前进 */
const carFrameReach = computed(() => Math.min(time.value, 0.5) * SCALE);
const carFrameWallLeft = CAR_CENTER_A - CAR_LEN / 2;
const carFrameWallRight = CAR_CENTER_A + CAR_LEN / 2;
/** 是否已经同时到达前后壁 */
const carFrameHit = computed(() => time.value >= 0.5 - 1e-9);

/* ── 地面参考系（右图） ── */
/** 地面系里车厢中心的横坐标（随 v 右移） */
const carCenter = computed(() => EMIT_X + BETA * time.value * SCALE);
/** 地面系里车厢的半长（长度收缩后的半长） */
const halfCar = (1 / GAMMA / 2) * SCALE;
const rearWall = computed(() => carCenter.value - halfCar);
const frontWall = computed(() => carCenter.value + halfCar);
/** 光向后的波前 / 向前的波前（对地速率都是 c）；碰到壁就被吸收，射线不再前进 */
const lightBack = computed(() => Math.max(EMIT_X - time.value * SCALE, rearWall.value));
const lightFront = computed(() => Math.min(EMIT_X + time.value * SCALE, frontWall.value));
const hitRear = computed(() => time.value >= T_REAR - 1e-9);
const hitFront = computed(() => time.value >= T_FRONT - 1e-9);
</script>

<template>
  <div class="tf" @click="play">
    <div class="tf-grid">
      <div class="tf-cell">
        <div class="tf-cap"><span class="tf-cap-dot" />车厢参考系（车上观察者）</div>
        <svg
          class="tf-svg"
          viewBox="0 0 380 136"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="车厢参考系：闪光同时到达车厢前壁和后壁"
        >
          <defs>
            <linearGradient id="tf-bg-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#14294a" />
              <stop offset="100%" stop-color="#081121" />
            </linearGradient>
            <linearGradient id="tf-car-a" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1c3e6b" />
              <stop offset="52%" stop-color="#132d51" />
              <stop offset="100%" stop-color="#0c1c35" />
            </linearGradient>
            <linearGradient id="tf-beam-a" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#f59e0b" />
              <stop offset="50%" stop-color="#fff7d6" />
              <stop offset="100%" stop-color="#f59e0b" />
            </linearGradient>
            <radialGradient id="tf-src-a" cx="42%" cy="38%" r="64%">
              <stop offset="0%" stop-color="#fffbe8" />
              <stop offset="48%" stop-color="#fde047" />
              <stop offset="100%" stop-color="#d97706" />
            </radialGradient>
            <filter id="tf-glow-a" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="tf-soft-a" x="-50%" y="-200%" width="200%" height="500%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          <rect x="1" y="1" width="378" height="134" rx="17" fill="url(#tf-bg-a)" />
          <rect
            x="1"
            y="1"
            width="378"
            height="134"
            rx="17"
            fill="none"
            stroke="#60a5fa"
            stroke-opacity="0.3"
            stroke-width="1.3"
          />

          <!-- 车外的世界正向后掠过：用流光短线表现相对运动 -->
          <g
            class="tf-streaks"
            stroke="#60a5fa"
            stroke-width="2"
            stroke-linecap="round"
            opacity="0.34"
          >
            <line x1="10" y1="50" x2="50" y2="50" />
            <line x1="22" y1="67" x2="48" y2="67" />
            <line x1="4" y1="86" x2="54" y2="86" />
            <line x1="26" y1="103" x2="56" y2="103" />
            <line x1="318" y1="52" x2="362" y2="52" />
            <line x1="326" y1="70" x2="348" y2="70" />
            <line x1="320" y1="89" x2="368" y2="89" />
            <line x1="330" y1="104" x2="354" y2="104" />
          </g>

          <!-- 车厢壳体 -->
          <rect
            :x="carFrameWallLeft"
            y="30"
            :width="CAR_LEN"
            height="88"
            rx="16"
            fill="url(#tf-car-a)"
            stroke="#3b82f6"
            stroke-width="1.8"
          />
          <path
            :d="`M ${carFrameWallLeft + 16} 34.5 H ${carFrameWallRight - 16}`"
            stroke="#bfdbfe"
            stroke-opacity="0.3"
            stroke-width="1.3"
            stroke-linecap="round"
          />
          <path
            :d="`M ${carFrameWallLeft + 16} 111.5 H ${carFrameWallRight - 16}`"
            stroke="#60a5fa"
            stroke-opacity="0.24"
            stroke-width="1.3"
            stroke-linecap="round"
          />
          <!-- 车窗 -->
          <g fill="#08172c" stroke="#60a5fa" stroke-opacity="0.42" stroke-width="1.2">
            <rect x="94" y="38" width="34" height="14" rx="4" />
            <rect x="142" y="38" width="30" height="14" rx="4" />
            <rect x="208" y="38" width="30" height="14" rx="4" />
            <rect x="252" y="38" width="34" height="14" rx="4" />
          </g>
          <g stroke="#93c5fd" stroke-opacity="0.34" stroke-width="1.1" stroke-linecap="round">
            <line x1="100" y1="42" x2="116" y2="42" />
            <line x1="148" y1="42" x2="164" y2="42" />
            <line x1="214" y1="42" x2="230" y2="42" />
            <line x1="258" y1="42" x2="276" y2="42" />
          </g>

          <!-- 前后壁：光到达后亮成暖金 -->
          <line
            :x1="carFrameWallLeft"
            y1="26"
            :x2="carFrameWallLeft"
            y2="122"
            stroke="#fde68a"
            stroke-width="11"
            :opacity="carFrameHit ? 0.32 : 0"
            filter="url(#tf-soft-a)"
          />
          <line
            :x1="carFrameWallRight"
            y1="26"
            :x2="carFrameWallRight"
            y2="122"
            stroke="#fde68a"
            stroke-width="11"
            :opacity="carFrameHit ? 0.32 : 0"
            filter="url(#tf-soft-a)"
          />
          <line
            :x1="carFrameWallLeft"
            y1="26"
            :x2="carFrameWallLeft"
            y2="122"
            :stroke="carFrameHit ? '#fde68a' : '#93c5fd'"
            stroke-width="4.2"
            stroke-linecap="round"
          />
          <line
            :x1="carFrameWallRight"
            y1="26"
            :x2="carFrameWallRight"
            y2="122"
            :stroke="carFrameHit ? '#fde68a' : '#93c5fd'"
            stroke-width="4.2"
            stroke-linecap="round"
          />

          <!-- 两束光：柔光层 + 亮芯层，同时向两侧推进 -->
          <g opacity="0.34" filter="url(#tf-soft-a)">
            <line
              :x1="CAR_CENTER_A"
              :y1="MID_Y"
              :x2="CAR_CENTER_A - carFrameReach"
              :y2="MID_Y"
              stroke="#fbbf24"
              stroke-width="8"
            />
            <line
              :x1="CAR_CENTER_A"
              :y1="MID_Y"
              :x2="CAR_CENTER_A + carFrameReach"
              :y2="MID_Y"
              stroke="#fbbf24"
              stroke-width="8"
            />
          </g>
          <line
            :x1="CAR_CENTER_A - carFrameReach"
            :y1="MID_Y"
            :x2="CAR_CENTER_A + carFrameReach"
            :y2="MID_Y"
            stroke="url(#tf-beam-a)"
            stroke-width="2.8"
            stroke-linecap="round"
          />
          <circle
            :cx="CAR_CENTER_A - carFrameReach"
            :cy="MID_Y"
            r="5"
            fill="#fff7d6"
            filter="url(#tf-glow-a)"
            :opacity="carFrameHit ? 0 : 1"
          />
          <circle
            :cx="CAR_CENTER_A + carFrameReach"
            :cy="MID_Y"
            r="5"
            fill="#fff7d6"
            filter="url(#tf-glow-a)"
            :opacity="carFrameHit ? 0 : 1"
          />

          <!-- 到达瞬间：两壁各亮起一枚光斑 -->
          <g :opacity="carFrameHit ? 1 : 0">
            <circle
              :cx="carFrameWallLeft"
              :cy="MID_Y"
              r="9.5"
              fill="#fde68a"
              opacity="0.3"
              filter="url(#tf-soft-a)"
            />
            <circle
              :cx="carFrameWallRight"
              :cy="MID_Y"
              r="9.5"
              fill="#fde68a"
              opacity="0.3"
              filter="url(#tf-soft-a)"
            />
            <circle
              :cx="carFrameWallLeft"
              :cy="MID_Y"
              r="4"
              fill="#fffbe8"
              filter="url(#tf-glow-a)"
            />
            <circle
              :cx="carFrameWallRight"
              :cy="MID_Y"
              r="4"
              fill="#fffbe8"
              filter="url(#tf-glow-a)"
            />
          </g>

          <!-- 中央光源 -->
          <circle
            class="tf-source-pulse"
            :cx="CAR_CENTER_A"
            :cy="MID_Y"
            r="12"
            fill="none"
            stroke="#fbbf24"
            stroke-width="1.3"
          />
          <circle
            :cx="CAR_CENTER_A"
            :cy="MID_Y"
            r="5.2"
            fill="url(#tf-src-a)"
            stroke="#fffbe8"
            stroke-width="0.9"
            filter="url(#tf-glow-a)"
          />

          <text
            :x="carFrameWallLeft"
            y="19"
            fill="#bfdbfe"
            stroke="#071120"
            stroke-width="4"
            paint-order="stroke"
            stroke-linejoin="round"
            font-size="14.5"
            font-weight="600"
            text-anchor="middle"
          >
            后壁
          </text>
          <text
            :x="carFrameWallRight"
            y="19"
            fill="#bfdbfe"
            stroke="#071120"
            stroke-width="4"
            paint-order="stroke"
            stroke-linejoin="round"
            font-size="14.5"
            font-weight="600"
            text-anchor="middle"
          >
            前壁
          </text>
        </svg>
      </div>

      <div class="tf-cell">
        <div class="tf-cap tf-cap-ground"><span class="tf-cap-dot" />地面参考系（车下观察者）</div>
        <svg
          class="tf-svg"
          viewBox="0 0 380 136"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="地面参考系：闪光先到达车厢后壁、后到达前壁"
        >
          <defs>
            <linearGradient id="tf-bg-b" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#10233f" />
              <stop offset="100%" stop-color="#070f1d" />
            </linearGradient>
            <linearGradient id="tf-car-b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1e446f" />
              <stop offset="52%" stop-color="#143158" />
              <stop offset="100%" stop-color="#0c1d38" />
            </linearGradient>
            <linearGradient id="tf-beam-b" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#f59e0b" />
              <stop offset="50%" stop-color="#fff7d6" />
              <stop offset="100%" stop-color="#f59e0b" />
            </linearGradient>
            <radialGradient id="tf-src-b" cx="42%" cy="38%" r="64%">
              <stop offset="0%" stop-color="#fffbe8" />
              <stop offset="48%" stop-color="#fde047" />
              <stop offset="100%" stop-color="#d97706" />
            </radialGradient>
            <filter id="tf-glow-b" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="2.4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="tf-soft-b" x="-50%" y="-200%" width="200%" height="500%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>

          <rect x="1" y="1" width="378" height="134" rx="17" fill="url(#tf-bg-b)" />
          <rect
            x="1"
            y="1"
            width="378"
            height="134"
            rx="17"
            fill="none"
            stroke="#2dd4bf"
            stroke-opacity="0.24"
            stroke-width="1.3"
          />
          <ellipse cx="190" cy="120" rx="176" ry="7" fill="#2dd4bf" opacity="0.08" />

          <SurfaceHatch
            :from="{ x: 6, y: GROUND_Y }"
            :to="{ x: 374, y: GROUND_Y }"
            side="below"
            :thickness="11"
            :gap="22"
          />

          <!-- 车厢轮廓：随 v 右移，长度同时收缩 -->
          <rect
            :x="rearWall"
            y="30"
            :width="halfCar * 2"
            height="88"
            rx="16"
            fill="url(#tf-car-b)"
            stroke="#3b82f6"
            stroke-width="1.8"
          />
          <path
            :d="`M ${rearWall + 16} 34.5 H ${frontWall - 16}`"
            stroke="#bfdbfe"
            stroke-opacity="0.3"
            stroke-width="1.3"
            stroke-linecap="round"
          />
          <path
            :d="`M ${rearWall + 16} 111.5 H ${frontWall - 16}`"
            stroke="#60a5fa"
            stroke-opacity="0.24"
            stroke-width="1.3"
            stroke-linecap="round"
          />
          <g fill="#08172c" stroke="#60a5fa" stroke-opacity="0.42" stroke-width="1.2">
            <rect :x="rearWall + 17" y="39" width="28" height="13" rx="4" />
            <rect :x="carCenter - 14" y="39" width="28" height="13" rx="4" />
            <rect :x="frontWall - 45" y="39" width="28" height="13" rx="4" />
          </g>
          <g stroke="#93c5fd" stroke-opacity="0.34" stroke-width="1.1" stroke-linecap="round">
            <line :x1="rearWall + 22" y1="42.5" :x2="rearWall + 38" y2="42.5" />
            <line :x1="carCenter - 9" y1="42.5" :x2="carCenter + 7" y2="42.5" />
            <line :x1="frontWall - 40" y1="42.5" :x2="frontWall - 24" y2="42.5" />
          </g>

          <CourseArrow
            :from="{ x: carCenter - 46, y: 18 }"
            :to="{ x: carCenter + 46, y: 18 }"
            stroke="#2dd4bf"
            stroke-width="2.8"
            label="v"
            :label-dy="-8"
          />

          <!-- 前后壁 -->
          <line
            :x1="rearWall"
            y1="26"
            :x2="rearWall"
            y2="122"
            stroke="#fde68a"
            stroke-width="11"
            :opacity="hitRear ? 0.32 : 0"
            filter="url(#tf-soft-b)"
          />
          <line
            :x1="frontWall"
            y1="26"
            :x2="frontWall"
            y2="122"
            stroke="#fde68a"
            stroke-width="11"
            :opacity="hitFront ? 0.32 : 0"
            filter="url(#tf-soft-b)"
          />
          <line
            :x1="rearWall"
            y1="26"
            :x2="rearWall"
            y2="122"
            :stroke="hitRear ? '#fde68a' : '#93c5fd'"
            stroke-width="4.2"
            stroke-linecap="round"
          />
          <line
            :x1="frontWall"
            y1="26"
            :x2="frontWall"
            y2="122"
            :stroke="hitFront ? '#fde68a' : '#93c5fd'"
            stroke-width="4.2"
            stroke-linecap="round"
          />

          <!-- 光对地仍以 c 向两侧传播；左束先到后壁，右束后到前壁 -->
          <g opacity="0.34" filter="url(#tf-soft-b)">
            <line
              :x1="EMIT_X"
              :y1="MID_Y"
              :x2="lightBack"
              :y2="MID_Y"
              stroke="#fbbf24"
              stroke-width="8"
            />
            <line
              :x1="EMIT_X"
              :y1="MID_Y"
              :x2="lightFront"
              :y2="MID_Y"
              stroke="#fbbf24"
              stroke-width="8"
            />
          </g>
          <line
            :x1="EMIT_X"
            :y1="MID_Y"
            :x2="lightBack"
            :y2="MID_Y"
            stroke="#fbbf24"
            stroke-width="2.8"
            stroke-linecap="round"
          />
          <line
            :x1="EMIT_X"
            :y1="MID_Y"
            :x2="lightFront"
            :y2="MID_Y"
            stroke="#fbbf24"
            stroke-width="2.8"
            stroke-linecap="round"
          />

          <!-- 闪光发出点 -->
          <circle
            class="tf-source-pulse"
            :cx="EMIT_X"
            :cy="MID_Y"
            r="11"
            fill="none"
            stroke="#fbbf24"
            stroke-width="1.3"
          />
          <circle
            :cx="EMIT_X"
            :cy="MID_Y"
            r="4.6"
            fill="url(#tf-src-b)"
            stroke="#fffbe8"
            stroke-width="0.8"
            filter="url(#tf-glow-b)"
          />

          <!-- 波前；到达壁后消失 -->
          <circle
            :cx="lightBack"
            :cy="MID_Y"
            r="5"
            fill="#fff7d6"
            filter="url(#tf-glow-b)"
            :opacity="hitRear ? 0 : 1"
          />
          <circle
            :cx="lightFront"
            :cy="MID_Y"
            r="5"
            fill="#fff7d6"
            filter="url(#tf-glow-b)"
            :opacity="hitFront ? 0 : 1"
          />

          <!-- 到达瞬间的壁面光斑 -->
          <g :opacity="hitRear ? 1 : 0">
            <circle
              :cx="rearWall"
              :cy="MID_Y"
              r="9.5"
              fill="#fde68a"
              opacity="0.3"
              filter="url(#tf-soft-b)"
            />
            <circle :cx="rearWall" :cy="MID_Y" r="4" fill="#fffbe8" filter="url(#tf-glow-b)" />
          </g>
          <g :opacity="hitFront ? 1 : 0">
            <circle
              :cx="frontWall"
              :cy="MID_Y"
              r="9.5"
              fill="#fde68a"
              opacity="0.3"
              filter="url(#tf-soft-b)"
            />
            <circle :cx="frontWall" :cy="MID_Y" r="4" fill="#fffbe8" filter="url(#tf-glow-b)" />
          </g>

          <text
            :x="rearWall + 6"
            y="22"
            fill="#bfdbfe"
            stroke="#071120"
            stroke-width="4"
            paint-order="stroke"
            stroke-linejoin="round"
            font-size="14.5"
            font-weight="600"
          >
            后壁
          </text>
          <text
            :x="frontWall - 6"
            y="22"
            fill="#bfdbfe"
            stroke="#071120"
            stroke-width="4"
            paint-order="stroke"
            stroke-linejoin="round"
            font-size="14.5"
            font-weight="600"
            text-anchor="end"
          >
            前壁
          </text>
        </svg>
      </div>
    </div>

    <button class="tf-btn" type="button" aria-label="重播闪光动画" @click.stop="play">
      <mdi-replay /> 重播
    </button>
  </div>
</template>

<style scoped>
.tf {
  display: flex;
  flex-direction: column;
  gap: 0.26rem;

  width: 100%;
  min-width: 0;

  cursor: pointer;
}

.tf-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.tf-cell {
  min-width: 0;
}

.tf-cap {
  display: flex;
  gap: 0.32rem;
  align-items: center;
  justify-content: center;

  margin-bottom: 0.06rem;

  color: #bfdbfe;

  font-weight: 700;
  font-size: 0.84rem;
  letter-spacing: 0.01em;
}

.tf-cap-ground {
  color: #99f6e4;
}

.tf-cap-dot {
  width: 0.34rem;
  height: 0.34rem;
  border-radius: 50%;

  background: #60a5fa;
  box-shadow: 0 0 6px rgb(96 165 250 / 80%);
}

.tf-cap-ground .tf-cap-dot {
  background: #2dd4bf;
  box-shadow: 0 0 6px rgb(45 212 191 / 80%);
}

.tf-svg {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 8px 16px rgb(2 6 23 / 55%));
}

.tf-streaks {
  animation: tf-whiz 1.5s linear infinite;
}

.tf-source-pulse {
  transform-origin: center;
  transform-box: fill-box;
  animation: tf-ping 2.2s ease-out infinite;
}

.tf-btn {
  display: flex;
  gap: 0.3rem;
  align-items: center;
  align-self: center;

  padding: 0.08rem 0.75rem;
  border: 1px solid rgb(148 163 184 / 32%);
  border-radius: 999px;

  background: linear-gradient(180deg, rgb(30 41 59 / 82%), rgb(15 23 42 / 82%));
  color: #cbd5e1;
  box-shadow: inset 0 1px rgb(255 255 255 / 6%);

  font-size: 0.76rem;
  font-family: inherit;

  cursor: pointer;

  transition:
    border-color 0.2s ease,
    color 0.2s ease;
}

.tf-btn:hover {
  border-color: rgb(226 168 70 / 55%);
  color: #fde68a;
}

@keyframes tf-whiz {
  0% {
    opacity: 0.12;
    transform: translateX(8px);
  }

  35% {
    opacity: 0.4;
  }

  100% {
    opacity: 0.12;
    transform: translateX(-14px);
  }
}

@keyframes tf-ping {
  0% {
    opacity: 0.8;
    transform: scale(0.55);
  }

  100% {
    opacity: 0;
    transform: scale(1.7);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tf-streaks,
  .tf-source-pulse {
    animation: none;
  }
}
</style>
