<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 小船渡河动画：船对水的运动 + 水对岸的运动 → 船对岸的合运动。
 *
 * Mode="time" 船头垂直河岸：渡河时间最短，与水流速度无关； mode="displacement" v船 > v水：船头偏向上游、让合速度垂直河岸，位移最短（= 河宽 d）； v船 <
 * v水：合速度垂直河岸已不可能，此时最短位移要靠"合速度与船头垂直"， 得 s_min = d·v水/v船、cosθ = v船/v水（θ 为船头与上游河岸的夹角）； v船 =
 * v水：船头正对上游时合速度为零，船过不去。 全部读数由真实公式算出。
 */
const {
  mode = "time",
  showVectors = true,
  showPanel = true,
} = defineProps<{
  mode?: "time" | "displacement";
  /** 是否画速度矢量（题目页先给干净图，点开后再出分析） */
  showVectors?: boolean;
  /** 是否显示参数滑杆 */
  showPanel?: boolean;
}>();

const VIEW_W = 760;
const VIEW_H = 340;
/** 两岸与河面的像素位置 */
const BANK_TOP = 80;
const BANK_BOTTOM = 290;
const RIVER_H = BANK_BOTTOM - BANK_TOP;
const START_X = 120;
/** 箭头比例：每 1 m/s 画多长 */
const ARROW = 34;

const vBoat = ref(1.5);
const vWater = ref(1);
const width = ref(40);

/** 水速大于船速：垂直到达对岸不可能，需按"最短位移"构形画 */
const waterFaster = computed(() => mode === "displacement" && vWater.value > vBoat.value);
/** 水速恰好等于船速：最短位移方案退化成"停在原地" */
const stuck = computed(
  () => mode === "displacement" && Math.abs(vWater.value - vBoat.value) < 1e-6,
);

/** 船头方向（m/s 分量）。 合速度 = 船头方向 + 水流方向；v船 > v水 时让合速度垂直河岸， v船 < v水 时让合速度与船头垂直（此时位移最短）。 */
const heading = computed(() => {
  if (mode === "time") return { x: 0, y: vBoat.value };
  if (waterFaster.value || stuck.value) {
    // cos α = −v船/v水（α 为船头与水流方向的夹角）
    const ratio = vBoat.value / vWater.value;
    return {
      x: -vBoat.value * ratio,
      y: vBoat.value * Math.sqrt(Math.max(0, 1 - ratio * ratio)),
    };
  }
  const cosT = vWater.value / vBoat.value;
  return { x: -vBoat.value * cosT, y: vBoat.value * Math.sqrt(Math.max(0, 1 - cosT * cosT)) };
});
const result = computed(() => ({
  x: heading.value.x + vWater.value,
  y: heading.value.y,
}));

const scale = computed(() => RIVER_H / width.value);
/** Stuck（合速度为零）时不给时间，动画停在原点 */
const timeTotal = computed(() => (result.value.y < 0.02 ? 0 : width.value / result.value.y));
const drift = computed(() => result.value.x * timeTotal.value);
/** 最短位移（v船 < v水 时为 d·v水/v船，否则就是河宽） */
const minDisplacement = computed(() =>
  waterFaster.value ? (width.value * vWater.value) / vBoat.value : width.value,
);
const boatAngle = computed(() => (Math.atan2(-heading.value.y, heading.value.x) * 180) / Math.PI);
/** 船头与上游河岸的夹角 θ */
const thetaDeg = computed(() => {
  if (mode === "time") return 90;
  const ratio = waterFaster.value ? vBoat.value / vWater.value : vWater.value / vBoat.value;
  return (Math.acos(Math.min(1, ratio)) * 180) / Math.PI;
});

const progress = ref(0);
const flowPhase = ref(0);
let raf = 0;
let started = 0;
const T_ANIM = 3.2;
const HOLD = 1.2;

const loop = (now: number): void => {
  if (!started) started = now;
  const elapsed = (now - started) / 1000;
  progress.value = Math.min(1, (elapsed % (T_ANIM + HOLD)) / T_ANIM);
  flowPhase.value = (elapsed % 3) / 3;
  raf = requestAnimationFrame(loop);
};

onMounted(() => {
  raf = requestAnimationFrame(loop);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
});

const boat = computed(() => ({
  x: START_X + result.value.x * timeTotal.value * progress.value * scale.value,
  y: BANK_BOTTOM - result.value.y * timeTotal.value * progress.value * scale.value,
}));
const landing = computed(() => ({
  x: START_X + drift.value * scale.value,
  y: BANK_TOP,
}));

const flowXs = computed(() =>
  [0, 1, 2, 3, 4].map((i) => ((i * 150 + flowPhase.value * 150) % 760) + 10),
);

const tip = (
  from: { x: number; y: number },
  vec: { x: number; y: number },
): { x: number; y: number } => ({
  x: from.x + vec.x * ARROW,
  y: from.y - vec.y * ARROW,
});
const waterTip = computed(() => ({ x: boat.value.x + vWater.value * ARROW, y: boat.value.y }));
const headTip = computed(() => tip(boat.value, heading.value));
const resultTip = computed(() => tip(boat.value, result.value));
</script>

<template>
  <div class="sim">
    <svg
      :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="小船渡河动画"
    >
      <defs>
        <!-- 河道水体：中段微亮、两侧渐深 -->
        <linearGradient id="rcWater" x1="0" y1="80" x2="0" y2="290" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.3" />
          <stop offset="28%" stop-color="var(--c-physics)" stop-opacity="0.14" />
          <stop offset="72%" stop-color="var(--c-velocity)" stop-opacity="0.16" />
          <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0.34" />
        </linearGradient>
        <!-- 河岸：由岸线向外的土壤/草地分层 -->
        <linearGradient id="rcBankTop" x1="0" y1="0" x2="0" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="var(--c-neutral-700)" stop-opacity="0.55" />
          <stop offset="70%" stop-color="var(--c-neutral-600)" stop-opacity="0.5" />
          <stop offset="100%" stop-color="var(--c-neutral-500)" stop-opacity="0.62" />
        </linearGradient>
        <linearGradient
          id="rcBankBottom"
          x1="0"
          y1="290"
          x2="0"
          y2="340"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="var(--c-neutral-500)" stop-opacity="0.6" />
          <stop offset="30%" stop-color="var(--c-neutral-600)" stop-opacity="0.5" />
          <stop offset="100%" stop-color="var(--c-neutral-700)" stop-opacity="0.55" />
        </linearGradient>
        <!-- 船体：蓝钢渐变 + 上沿高光 -->
        <linearGradient
          id="rcHull"
          x1="-30"
          y1="-11"
          x2="34"
          y2="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stop-color="var(--c-velocity)" />
          <stop offset="52%" stop-color="var(--c-velocity-light)" />
          <stop offset="100%" stop-color="#1d4ed8" />
        </linearGradient>
        <linearGradient id="rcDeck" x1="-24" y1="-8" x2="26" y2="8" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.06" />
        </linearGradient>
        <radialGradient id="rcLanding" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.45" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- 河道水面与两岸 -->
      <rect x="0" :y="BANK_TOP" width="760" :height="RIVER_H" fill="url(#rcWater)" />
      <rect x="0" y="0" width="760" height="96" fill="url(#rcBankTop)" />
      <rect x="0" y="290" width="760" height="50" fill="url(#rcBankBottom)" />
      <!-- 岸线柔光与高光 -->
      <line
        x1="0"
        y1="96"
        x2="760"
        y2="96"
        stroke="var(--c-neutral-200)"
        stroke-width="5"
        opacity="0.2"
      />
      <line
        x1="0"
        y1="96"
        x2="760"
        y2="96"
        stroke="var(--c-neutral-200)"
        stroke-width="2.2"
        opacity="0.9"
      />
      <line
        x1="0"
        y1="290"
        x2="760"
        y2="290"
        stroke="var(--c-neutral-200)"
        stroke-width="5"
        opacity="0.16"
      />
      <line
        x1="0"
        y1="290"
        x2="760"
        y2="290"
        stroke="var(--c-neutral-200)"
        stroke-width="2.2"
        opacity="0.8"
      />
      <line
        x1="0"
        y1="336"
        x2="760"
        y2="336"
        stroke="var(--c-neutral-300)"
        stroke-width="2"
        opacity="0.5"
      />
      <!-- 岸上短草/砂砾纹理 -->
      <g stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-linecap="round" opacity="0.35">
        <path
          d="M 300 92 l 4 -7 M 310 92 l 1 -9 M 320 92 l -3 -7 M 470 92 l 4 -7 M 480 92 l 1 -9 M 490 92 l -3 -7 M 640 92 l 4 -7 M 650 92 l 1 -9"
        />
        <path
          d="M 250 300 l 4 -6 M 260 300 l 1 -8 M 270 300 l -3 -6 M 420 300 l 4 -6 M 430 300 l 1 -8 M 440 300 l -3 -6 M 600 300 l 4 -6 M 610 300 l 1 -8"
        />
      </g>
      <text
        x="24"
        y="48"
        font-family="KaTeX_Main"
        font-size="19"
        font-weight="600"
        fill="var(--c-neutral-200)"
      >
        对岸
      </text>
      <text
        x="24"
        y="322"
        font-family="KaTeX_Main"
        font-size="19"
        font-weight="600"
        fill="var(--c-neutral-200)"
      >
        出发岸
      </text>

      <!-- 水流：顺流漂移的流速线（相位由 rAF 驱动） -->
      <g opacity="0.62">
        <path
          v-for="(y, i) in [122, 172, 222, 266]"
          :key="i"
          :d="flowXs.map((x) => `M ${x} ${y} l 18 0 M ${x + 12} ${y - 5} l 8 5 l -8 5`).join(' ')"
          fill="none"
          stroke="var(--c-velocity-light)"
          :stroke-width="i % 2 === 0 ? 1.9 : 1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          :opacity="i % 2 === 0 ? 0.8 : 0.55"
        />
      </g>

      <!-- 河宽 d 的尺寸线 -->
      <g opacity="0.95">
        <line
          x1="62"
          y1="108"
          x2="62"
          y2="326"
          stroke="var(--c-accent)"
          stroke-width="2"
          stroke-dasharray="2 5"
        />
        <polygon points="62,96 55,112 69,112" fill="var(--c-accent)" />
        <polygon points="62,336 55,320 69,320" fill="var(--c-accent)" />
        <rect x="70" y="206" width="22" height="28" rx="7" fill="var(--c-bg-soft)" opacity="0.7" />
        <text
          x="74"
          y="228"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="24"
          fill="var(--c-accent-light)"
        >
          d
        </text>
      </g>

      <!-- 预计轨迹（到岸点）与实际航迹 -->
      <line
        :x1="START_X"
        :y1="BANK_BOTTOM"
        :x2="landing.x"
        :y2="landing.y"
        stroke="var(--c-text-dim)"
        stroke-width="2"
        stroke-dasharray="8 6"
        opacity="0.7"
      />
      <circle :cx="landing.x" :cy="landing.y" r="24" fill="url(#rcLanding)" />
      <circle
        :cx="landing.x"
        :cy="landing.y"
        r="9"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2.6"
      />
      <circle :cx="landing.x" :cy="landing.y" r="3.4" fill="var(--c-accent-light)" />

      <!-- 实际航迹：外发光 + 暖金主线 + 流动亮段 -->
      <line
        :x1="START_X"
        :y1="BANK_BOTTOM"
        :x2="boat.x"
        :y2="boat.y"
        stroke="var(--c-accent)"
        stroke-width="12"
        opacity="0.16"
        stroke-linecap="round"
      />
      <line
        :x1="START_X"
        :y1="BANK_BOTTOM"
        :x2="boat.x"
        :y2="boat.y"
        stroke="var(--c-accent)"
        stroke-width="3.4"
        stroke-linecap="round"
      />
      <line
        class="rc-trail"
        :x1="START_X"
        :y1="BANK_BOTTOM"
        :x2="boat.x"
        :y2="boat.y"
        stroke="#fff7d6"
        stroke-width="3.4"
        stroke-dasharray="2 16"
        stroke-linecap="round"
        opacity="0.85"
      />

      <!-- 漂移量标注 -->
      <line
        v-if="drift > 0.01"
        :x1="START_X"
        :y1="312"
        :x2="landing.x"
        :y2="312"
        stroke="var(--c-velocity-light)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
        opacity="0.9"
      />

      <!-- 船的柔影 -->
      <ellipse :cx="boat.x + 2" :cy="boat.y + 7" rx="31" ry="10" fill="#020617" opacity="0.34" />

      <!-- 木质/钢质小船的俯视：尖艏、收艉、内甲板高光、舱盖 -->
      <g :transform="`translate(${boat.x} ${boat.y}) rotate(${boatAngle})`">
        <!-- 艉部 V 形尾迹 -->
        <path
          d="M -30 -6 L -56 -17 M -30 6 L -56 17"
          fill="none"
          stroke="var(--c-velocity-light)"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.4"
        />
        <path
          d="M -30 -1 L -44 -3 M -30 1 L -44 3"
          fill="none"
          stroke="var(--c-velocity-light)"
          stroke-width="1.4"
          stroke-linecap="round"
          opacity="0.3"
        />
        <!-- 船体 -->
        <path
          d="M 35 0 C 25 -8.4, 12 -11.5, -3 -11 L -24 -9.6 Q -31 -9.4, -31 -3.4 L -31 3.4 Q -31 9.4, -24 9.6 L -3 11 C 12 11.5, 25 8.4, 35 0 Z"
          fill="url(#rcHull)"
          stroke="var(--c-velocity-light)"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <!-- 甲板内层 -->
        <path
          d="M 27 0 C 19 -5.8, 9 -8.4, -3 -8 L -22 -7 Q -26 -6.8, -26 -3 L -26 3 Q -26 6.8, -22 7 L -3 8 C 9 8.4, 19 5.8, 27 0 Z"
          fill="url(#rcDeck)"
          stroke="#ffffff"
          stroke-width="0.9"
          stroke-opacity="0.5"
        />
        <!-- 船头高光 -->
        <path
          d="M 31 -1.6 C 24 -6.4, 13 -9, 2 -9.2"
          fill="none"
          stroke="#ffffff"
          stroke-width="1.6"
          stroke-linecap="round"
          opacity="0.75"
        />
        <!-- 舱盖 -->
        <rect
          x="-8"
          y="-5.4"
          width="17"
          height="10.8"
          rx="3.4"
          fill="var(--c-bg-soft)"
          opacity="0.88"
          stroke="var(--c-velocity-light)"
          stroke-width="1.1"
        />
        <line
          x1="-3"
          y1="-5"
          x2="-3"
          y2="5"
          stroke="var(--c-velocity-light)"
          stroke-width="0.9"
          opacity="0.6"
        />
        <line
          x1="3"
          y1="-5"
          x2="3"
          y2="5"
          stroke="var(--c-velocity-light)"
          stroke-width="0.9"
          opacity="0.6"
        />
        <!-- 船艏号灯 -->
        <circle cx="26" cy="0" r="2.2" fill="#fff7d6" />
      </g>

      <!-- 速度矢量（从船心出发，仍在最上层保证可读） -->
      <g v-if="showVectors">
        <CourseArrow
          v-if="vWater > 0.02"
          :from="boat"
          :to="waterTip"
          stroke="var(--c-velocity-light)"
          :stroke-width="3"
        />
        <CourseArrow :from="boat" :to="headTip" stroke="var(--c-accent)" :stroke-width="3.2" />
        <CourseArrow
          v-if="!stuck"
          :from="boat"
          :to="resultTip"
          stroke="var(--c-force)"
          :stroke-width="3"
          stroke-dasharray="10 5"
        />
        <g
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="20"
          stroke="var(--c-bg-soft)"
          stroke-width="4"
          paint-order="stroke"
        >
          <text :x="waterTip.x + 8" :y="waterTip.y + 6" fill="var(--c-velocity-light)">
            v
            <tspan font-family="KaTeX_Main" font-style="normal" font-size="13" dy="4">水</tspan>
          </text>
          <text :x="headTip.x - 26" :y="headTip.y - 10" fill="var(--c-accent-light)">
            v
            <tspan font-family="KaTeX_Main" font-style="normal" font-size="13" dy="4">船</tspan>
          </text>
          <text v-if="!stuck" :x="resultTip.x + 10" :y="resultTip.y + 8" fill="var(--c-force)">
            v
            <tspan font-family="KaTeX_Main" font-style="normal" font-size="13" dy="4">合</tspan>
          </text>
        </g>
      </g>
    </svg>
    <div v-if="showPanel" class="sim-panel">
      <CourseSlider
        v-model="vBoat"
        :min="1"
        :max="3"
        :step="0.1"
        label="船在静水中的速度"
        label-width="6rem"
        layout="tight"
      >
        <template #value>{{ vBoat.toFixed(1) }}<Latex tex="\text{ m/s}" /></template>
      </CourseSlider>
      <CourseSlider
        v-model="vWater"
        :min="0"
        :max="2"
        :step="0.1"
        label="水流速度"
        label-width="6rem"
        layout="tight"
        accent="blue"
      >
        <template #value>{{ vWater.toFixed(1) }}<Latex tex="\text{ m/s}" /></template>
      </CourseSlider>
      <CourseSlider
        v-model="width"
        :min="30"
        :max="60"
        :step="5"
        label="河宽"
        label-width="6rem"
        layout="tight"
        accent="teal"
      >
        <template #value>{{ width }}<Latex tex="\text{ m}" /></template>
      </CourseSlider>
    </div>
    <div class="sim-readout">
      <span v-if="mode === 'time'"
        >船头垂直河岸：t = d / v<sub>船</sub> = {{ timeTotal.toFixed(1) }} s，漂移
        {{ drift.toFixed(1) }} m</span
      >
      <span v-else-if="stuck"
        >v<sub>水</sub> = v<sub>船</sub>：船头正对上游时合速度为零，船过不去</span
      >
      <span v-else-if="waterFaster"
        >水比船快：到不了正对岸。最短位移 s = d·v<sub>水</sub>/v<sub>船</sub> =
        {{ minDisplacement.toFixed(1) }} m（船头与上游河岸成 θ = {{ thetaDeg.toFixed(1) }}°，cos θ =
        v<sub>船</sub>/v<sub>水</sub>）</span
      >
      <span v-else
        >船头偏向上游 θ = {{ thetaDeg.toFixed(1) }}°（cos θ = v<sub>水</sub>/v<sub>船</sub>）：t =
        {{ timeTotal.toFixed(1) }} s</span
      >
    </div>
  </div>
</template>

<style scoped>
.sim {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
}

.sim svg {
  display: block;
  width: 100%;
  height: auto;
}

.sim-panel {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 1.4rem;
}

/* 每个滑块只占半行（共享组件的 .cs-row 是块级、默认独占一行），面板高度才收得住 */
.sim-panel > * {
  flex: 1 1 18rem;
  min-width: 0;
}

.sim-readout {
  color: var(--c-text);
  font-size: 0.86rem;
  line-height: 1.35;
  text-align: center;
}

.rc-trail {
  animation: rc-flow 1.2s linear infinite;
}

@keyframes rc-flow {
  from {
    stroke-dashoffset: 18;
  }

  to {
    stroke-dashoffset: -18;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rc-trail {
    animation: none;
  }
}
</style>
