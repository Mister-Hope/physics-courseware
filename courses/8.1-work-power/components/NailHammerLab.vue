<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from "vue";

/**
 * 第二课时「钉钉子」问题页：锤子砸一下、钉子进一截——连砸几次，每次进得越来越少。 页面每点一次（`step` 加 1）砸一锤：锤头由抬起的 15° 摆到 0° 击中钉帽，再弹回抬起位；
 * 钉子带着缓冲滑入一截；右侧同时补上一段"这一次前进的距离"的括号，长度一锤比一锤短。 深度按 √n 的真实比例画（每次做功相同、阻力 F = kx ⇒ x_n = √n·x₁）。
 */
const { step = 0 } = defineProps<{
  /** 当前点击步数（页面传 $clicks），最多 4 次 */
  step?: number;
}>();
const MAX_HITS = 4;
const UNIT = 30; // 一个"单位深度"的像素，放大后一锤比一锤短的节奏更清楚
/** 每次锤击前进的距离（单位 x₁）：√n − √(n−1) */
const ADV = Array.from({ length: MAX_HITS }, (_, i) => Math.sqrt(i + 1) - Math.sqrt(i));
/** 累计深度（单位 x₁） */
const CUM = Array.from({ length: MAX_HITS }, (_, i) => Math.sqrt(i + 1));

const hits = computed(() => Math.max(0, Math.min(MAX_HITS, step)));
/** 当前钉帽下移的像素 */
const sink = computed(() => (hits.value === 0 ? 0 : CUM[hits.value - 1] * UNIT));

/** 锤头角度：抬起 +15°，砸下 0°（锤头中心正好落到钉帽上），抬手由定时器弹回 */
const REST_ANGLE = 15;
const angle = ref(REST_ANGLE);
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  () => step,
  (next, prev) => {
    if (next === 0 || next <= (prev ?? 0)) {
      angle.value = REST_ANGLE;
      return;
    }
    angle.value = 0;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      angle.value = REST_ANGLE;
    }, 170);
  },
);
onUnmounted(() => {
  if (timer) clearTimeout(timer);
});

/** 转轴（握持处）：位于钉子的右上方 */
const PIVOT = { x: 382, y: 30 };
/** 锤子的 CSS transform：先平移到转轴，再绕轴旋转 */
const hammerStyle = computed(() => ({
  transform: `translate(${PIVOT.x}px, ${PIVOT.y + sink.value}px) rotate(${angle.value}deg)`,
}));
const WOOD = { x: 46, y: 148, w: 448, h: 82 };
const NAIL_X = 268;
const HEAD_0 = 44; // 钉帽初始高度

/** 距离括号的横坐标：放在钉子左侧（锤头扫过的左缘约在 x=234 以外） */
const GX = 222;
/** 四段距离的文字基线：把挤在一起的小括号拉开，用细引线指向各自的中点 */
const LABEL_Y = [65, 86, 107, 128];
</script>

<template>
  <div class="nail-lab">
    <svg
      viewBox="0 0 700 250"
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="锤子逐次敲击钉子，每次钉入的距离越来越短"
    >
      <defs>
        <linearGradient id="nh-stage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0d1a33" />
          <stop offset="0.55" stop-color="#112143" />
          <stop offset="1" stop-color="#0a1529" />
        </linearGradient>
        <linearGradient id="nh-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#7aa7ff" stop-opacity="0.5" />
          <stop offset="0.55" stop-color="#3b5b8f" stop-opacity="0.25" />
          <stop offset="1" stop-color="#f6c667" stop-opacity="0.45" />
        </linearGradient>
        <radialGradient id="nh-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#f6c667" stop-opacity="0.17" />
          <stop offset="1" stop-color="#f6c667" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="nh-spark" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#fff1c2" stop-opacity="0.95" />
          <stop offset="0.45" stop-color="#ffd166" stop-opacity="0.55" />
          <stop offset="1" stop-color="#ffd166" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="nh-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#8a5f3c" />
          <stop offset="0.18" stop-color="#6f4a2c" />
          <stop offset="1" stop-color="#3a2417" />
        </linearGradient>
        <linearGradient id="nh-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#7d8fa3" />
          <stop offset="0.35" stop-color="#f1f5f9" />
          <stop offset="0.62" stop-color="#b5c3d3" />
          <stop offset="1" stop-color="#5b6b7d" />
        </linearGradient>
        <linearGradient id="nh-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="0.4" stop-color="#dbe4ee" />
          <stop offset="1" stop-color="#8494a8" />
        </linearGradient>
        <linearGradient id="nh-handle" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#f2c47e" />
          <stop offset="0.5" stop-color="#c98b4b" />
          <stop offset="1" stop-color="#8d562c" />
        </linearGradient>
        <linearGradient id="nh-mallet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#f8fafc" />
          <stop offset="0.28" stop-color="#cbd5e1" />
          <stop offset="0.62" stop-color="#8493a6" />
          <stop offset="1" stop-color="#3f4c5e" />
        </linearGradient>
        <pattern id="nh-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#a9c7ff" opacity="0.16" />
        </pattern>
      </defs>

      <!-- 深蓝观测窗 -->
      <rect x="1" y="1" width="698" height="248" rx="24" fill="url(#nh-stage)" />
      <rect x="1" y="1" width="698" height="248" rx="24" fill="url(#nh-grid)" opacity="0.7" />
      <ellipse cx="318" cy="94" rx="216" ry="96" fill="url(#nh-glow)" />
      <rect
        x="1"
        y="1"
        width="698"
        height="248"
        rx="24"
        fill="none"
        stroke="url(#nh-rim)"
        stroke-width="1.6"
      />
      <!-- 观测窗角落的柔光星点 -->
      <circle cx="62" cy="34" r="1.6" fill="#cfe0ff" opacity="0.55" />
      <circle cx="96" cy="74" r="1.1" fill="#cfe0ff" opacity="0.35" />
      <circle cx="678" cy="42" r="1.4" fill="#ffe2a6" opacity="0.5" />
      <circle cx="604" cy="218" r="1.2" fill="#cfe0ff" opacity="0.34" />
      <circle cx="24" cy="206" r="1.3" fill="#ffe2a6" opacity="0.38" />

      <!-- 钉子：钉帽 + 钉身，随敲击整体下移 -->
      <g :style="{ transform: `translateY(${sink}px)` }" class="nail">
        <path
          d="M 264.4 48 L 271.6 48 L 271.6 138.5 L 268 148 L 264.4 138.5 Z"
          fill="url(#nh-steel)"
          stroke="#e2ecf7"
          stroke-opacity="0.35"
          stroke-width="0.6"
        />
        <rect
          :x="NAIL_X - 26"
          :y="HEAD_0 - 6"
          width="52"
          height="12"
          rx="6"
          fill="url(#nh-head)"
          stroke="#ffffff"
          stroke-opacity="0.55"
          stroke-width="0.8"
        />
        <rect
          :x="NAIL_X - 20"
          :y="HEAD_0 - 3.6"
          width="28"
          height="2.2"
          rx="1.1"
          fill="#ffffff"
          opacity="0.82"
        />
      </g>

      <!-- 木板：深胡桃木渐变 + 木纹，画在钉子之后，钉进板内的部分被板面挡住 -->
      <g>
        <rect
          :x="WOOD.x"
          :y="WOOD.y + 4"
          :width="WOOD.w"
          :height="WOOD.h"
          rx="12"
          fill="#060b17"
          opacity="0.5"
        />
        <rect
          :x="WOOD.x"
          :y="WOOD.y"
          :width="WOOD.w"
          :height="WOOD.h"
          rx="12"
          fill="url(#nh-wood)"
          stroke="#c7905a"
          stroke-opacity="0.85"
          stroke-width="1.6"
        />
        <!-- 木纹 -->
        <g fill="none" stroke="#2d190e" stroke-opacity="0.5" stroke-linecap="round">
          <path
            :d="`M 62 ${WOOD.y + 18} C 168 ${WOOD.y + 10} 280 ${WOOD.y + 27} 480 ${WOOD.y + 16}`"
            stroke-width="1.6"
          />
          <path
            :d="`M 58 ${WOOD.y + 38} C 176 ${WOOD.y + 31} 300 ${WOOD.y + 47} 482 ${WOOD.y + 36}`"
            stroke-width="1.3"
          />
          <path
            :d="`M 72 ${WOOD.y + 60} C 190 ${WOOD.y + 51} 328 ${WOOD.y + 69} 478 ${WOOD.y + 57}`"
            stroke-width="1.4"
          />
          <path
            :d="`M 80 ${WOOD.y + 72} C 210 ${WOOD.y + 67} 330 ${WOOD.y + 79} 430 ${WOOD.y + 72}`"
            stroke-width="1"
          />
        </g>
        <!-- 木节 -->
        <g fill="none" stroke="#2d190e" stroke-opacity="0.5">
          <ellipse cx="118" cy="191" rx="14" ry="6" stroke-width="1.4" />
          <ellipse cx="118" cy="191" rx="7" ry="2.8" stroke-width="1.2" />
          <ellipse cx="430" cy="208" rx="12" ry="5" stroke-width="1.2" />
          <ellipse cx="430" cy="208" rx="5" ry="2" stroke-width="1" />
        </g>
        <!-- 板面高光与钉孔 -->
        <path
          :d="`M 60 ${WOOD.y + 5} L 480 ${WOOD.y + 5}`"
          stroke="#ffe0b5"
          stroke-opacity="0.32"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <ellipse
          v-if="hits > 0"
          :cx="NAIL_X"
          :cy="WOOD.y + 2"
          rx="10"
          ry="2.8"
          fill="#1a0d07"
          opacity="0.85"
        />
      </g>

      <!-- 每次击中的暖金冲击晕（重放动画） -->
      <template v-if="hits > 0">
        <circle
          :key="`glow-${hits}`"
          :cx="NAIL_X"
          :cy="HEAD_0 + sink + 2"
          r="26"
          fill="url(#nh-spark)"
          class="nh-burst"
        />
        <circle
          :key="`ring-${hits}`"
          :cx="NAIL_X"
          :cy="HEAD_0 + sink + 2"
          r="15"
          fill="none"
          stroke="#ffe08a"
          stroke-width="2"
          class="nh-ring"
        />
      </template>

      <!-- 锤子：以 PIVOT 为轴摆动（CSS transform 才能吃到 transition） -->
      <g :style="hammerStyle" class="hammer">
        <!-- 木柄：从握持转轴伸向锤头 -->
        <line
          x1="4"
          y1="-1"
          x2="-114"
          y2="22"
          stroke="url(#nh-handle)"
          stroke-width="11"
          stroke-linecap="round"
        />
        <line
          x1="-6"
          y1="2"
          x2="-106"
          y2="22"
          stroke="#ffe8bc"
          stroke-width="1.8"
          stroke-linecap="round"
          opacity="0.42"
        />
        <line
          x1="8"
          y1="-2.8"
          x2="-2"
          y2="-0.6"
          stroke="#5f3818"
          stroke-width="11"
          stroke-linecap="round"
          opacity="0.42"
        />
        <!-- 锤头：横置金属圆柱，击中位正好压在钉帽上 -->
        <g transform="translate(-114 22)">
          <rect
            x="-32"
            y="-10"
            width="64"
            height="20"
            rx="6.5"
            fill="url(#nh-mallet)"
            stroke="#f8fafc"
            stroke-opacity="0.55"
            stroke-width="0.9"
          />
          <rect x="-31" y="-8.2" width="53" height="2.4" rx="1.2" fill="#ffffff" opacity="0.52" />
          <rect x="-32" y="-8" width="7" height="16" rx="3" fill="#f6c667" opacity="0.92" />
          <rect x="24" y="-8" width="8" height="16" rx="3.4" fill="#334155" opacity="0.85" />
          <circle cx="0" cy="0" r="7.6" fill="#3f4c5e" stroke="#f6c667" stroke-width="1.8" />
          <circle cx="0" cy="0" r="2.6" fill="#fde4a2" />
        </g>
      </g>

      <!-- 每次前进的距离：右侧金色括号，一锤比一锤短（砸过才出现） -->
      <g v-for="(adv, i) in ADV" :key="`adv${i}`">
        <g v-if="i < hits" class="nh-bracket">
          <line
            :x1="GX"
            :y1="HEAD_0 + (i === 0 ? 0 : CUM[i - 1] * UNIT)"
            :x2="GX"
            :y2="HEAD_0 + CUM[i] * UNIT"
            stroke="#f7c96b"
            stroke-width="2.6"
            stroke-linecap="round"
          />
          <line
            :x1="GX - 7"
            :y1="HEAD_0 + (i === 0 ? 0 : CUM[i - 1] * UNIT)"
            :x2="GX + 7"
            :y2="HEAD_0 + (i === 0 ? 0 : CUM[i - 1] * UNIT)"
            stroke="#f7c96b"
            stroke-width="2.6"
            stroke-linecap="round"
          />
          <line
            :x1="GX - 7"
            :y1="HEAD_0 + CUM[i] * UNIT"
            :x2="GX + 7"
            :y2="HEAD_0 + CUM[i] * UNIT"
            stroke="#f7c96b"
            stroke-width="2.6"
            stroke-linecap="round"
          />
          <!-- 细引线把每一段引到错开的标签位置 -->
          <line
            :x1="GX - 9"
            :y1="HEAD_0 + (i === 0 ? 0 : CUM[i - 1] * UNIT) + (adv * UNIT) / 2"
            :x2="GX - 23"
            :y2="LABEL_Y[i] - 6"
            stroke="#f7c96b"
            stroke-opacity="0.55"
            stroke-width="1.2"
            stroke-linecap="round"
          />
          <text
            :x="GX - 28"
            :y="LABEL_Y[i]"
            text-anchor="end"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="19"
            font-weight="600"
            fill="#ffe2a0"
          >
            x
          </text>
        </g>
      </g>

      <!-- 右侧说明：两条前提 + 一条结论气泡 -->
      <g font-size="15.5">
        <circle cx="520" cy="72" r="4" fill="#f7c96b" />
        <text x="531" y="77" fill="#ffe2a0">每次锤击做的功相同</text>
        <circle cx="520" cy="101" r="4" fill="#8fb4ff" />
        <text x="531" y="106" fill="#c9dcff">阻力随钉入深度增大</text>
        <line
          x1="531"
          y1="122"
          x2="682"
          y2="122"
          stroke="#7aa7ff"
          stroke-opacity="0.32"
          stroke-width="1.2"
          stroke-linecap="round"
        />
      </g>
      <g>
        <rect
          x="510"
          y="138"
          width="176"
          height="66"
          rx="15"
          fill="#0c2b30"
          fill-opacity="0.85"
          stroke="#5eead4"
          stroke-opacity="0.45"
          stroke-width="1.4"
        />
        <text x="523" y="164" font-size="15.5" fill="#a7f3d0">⇒ 每次前进的距离</text>
        <text x="523" y="189" font-size="17" font-weight="700" fill="#5eead4" letter-spacing="1">
          越来越小
        </text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.nail {
  transition: transform 0.34s cubic-bezier(0.34, 1.3, 0.64, 1);
  transform-box: fill-box;
}

.hammer {
  transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.3, 1);
  transform-origin: 0 0;
  transform-box: view-box;
}

.nh-burst {
  transform-origin: center;
  transform-box: fill-box;
  animation: nh-burst 0.42s ease-out forwards;
}

.nh-ring {
  transform-origin: center;
  transform-box: fill-box;
  animation: nh-ring 0.46s ease-out forwards;
}

.nh-bracket {
  animation: nh-bracket-in 0.24s ease-out both;
}

.nail-lab {
  width: 100%;
}

@keyframes nh-burst {
  0% {
    opacity: 0.9;
    transform: scale(0.45);
  }

  100% {
    opacity: 0;
    transform: scale(1.8);
  }
}

@keyframes nh-ring {
  0% {
    opacity: 0.85;
    transform: scale(0.55);
  }

  100% {
    opacity: 0;
    transform: scale(2);
  }
}

@keyframes nh-bracket-in {
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hammer,
  .nail {
    transition: none;
  }

  .nh-burst,
  .nh-ring {
    display: none;
    animation: none;
  }
}
</style>
