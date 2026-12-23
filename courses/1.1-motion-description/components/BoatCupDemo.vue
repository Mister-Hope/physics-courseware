<!-- 1.1 例题：顺流而下的船与水杯——可切换「地面 / 水」参考系的动画场景 -->
<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";

type Frame = "ground" | "water";

const { interactive = true, compact = false } = defineProps<{
  /** False = 只当静态题目图用：不显示参考系状态、按钮与时间轴，也不播放 */
  interactive?: boolean;
  /** True = 演示舞台（场景 + 时间轴）收窄一档：同页还有推导与结论时给它们腾出高度，标题行保持整宽不折行 */
  compact?: boolean;
}>();

// 场景几何（viewBox 1000 × 300，画面顶部裁掉 24 单位空天）
const BRIDGE_X = 430; // 石拱桥中心（地面坐标）
const U_PX = 150; // 水在一个 T₀ 内相对地面的位移
const V_PX = 260; // 船在一个 T₀ 内相对水的位移
const TAU_MAX = 2; // 落水 → 捡起，共 2T₀
const T0_SEC = 3.4; // 屏幕上一个 T₀ 对应的秒数
const TILE = 1040; // 景物循环周期（芦苇间距 80、波纹间距 40 的公倍数，接缝不跳变）

// 同页/相邻页可能同时存在多个实例：渐变 id 必须唯一，否则第二个实例取不到 paint server
const uid = Math.random().toString(36).slice(2, 8);

const frame = ref<Frame>("ground");
// 静态题目图（interactive=false）默认定格在刚过桥洞落水后的瞬间（tau=0.36），使拱桥、漂流的水杯与顺流小船三者层次分明互不重叠
const tau = ref(interactive ? 0 : 0.36);
const running = ref(false);

let timer: ReturnType<typeof setInterval> | null = null;

const stop = (): void => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  running.value = false;
};

const start = (): void => {
  if (timer) return;
  running.value = true;
  timer = setInterval(() => {
    tau.value += 0.033 / T0_SEC;
    if (tau.value >= TAU_MAX) {
      tau.value = TAU_MAX;
      stop();
    }
  }, 33);
};

const togglePlay = (): void => {
  if (tau.value >= TAU_MAX) {
    tau.value = 0;
    start();
    return;
  }
  if (running.value) stop();
  else start();
};

const seekTo = (targetTau: number): void => {
  stop();
  tau.value = Math.max(0, Math.min(TAU_MAX, targetTau));
};

// 切换参考系时保留同一时刻：同一瞬间，换个"不动的东西"再看一遍
const switchFrame = (): void => {
  frame.value = frame.value === "ground" ? "water" : "ground";
};

if (interactive) start();
onUnmounted(stop);

const atEnd = computed(() => tau.value >= TAU_MAX - 1e-6);
const showTurn = computed(() => interactive && Math.abs(tau.value - 1) < 0.14);

// 水系的画面 = 地面系的画面整体左移（地面相对水向上游退）
const groundShift = computed(() => (frame.value === "water" ? -U_PX * tau.value : 0));
const waterShift = computed(() => (frame.value === "ground" ? U_PX * tau.value : 0));

const bridgeX = computed(() => BRIDGE_X + groundShift.value);
// 水杯随水漂：地面坐标 BRIDGE_X + u·t
const cupGroundX = computed(() => BRIDGE_X + U_PX * tau.value);
const cupX = computed(() => cupGroundX.value + groundShift.value);
// 船：顺流段 (v+u)·t；掉头后逆流段 (v+u)T₀ − (v−u)(t−T₀)
const boatX = computed(() => {
  const t = tau.value;
  const rel = t <= 1 ? (V_PX + U_PX) * t : V_PX + U_PX - (V_PX - U_PX) * (t - 1);
  return BRIDGE_X + rel + groundShift.value;
});
const boatFacing = computed(() => (tau.value <= 1 ? 1 : -1));
// 船夫划桨摆角（随时间轻柔摇橹）
const oarSwing = computed(() => (running.value ? Math.sin(tau.value * Math.PI * 7) * 8 : 0));

const wrap = (x: number, period: number): number => ((x % period) + period) % period;

// 水面波纹：地面系下向右漂，水系下静止
const RIPPLE_ROWS = [
  { y: 190, len: 24, phase: 0 },
  { y: 214, len: 34, phase: 18 },
  { y: 240, len: 20, phase: 6 },
  { y: 268, len: 38, phase: 26 },
];
const RIPPLES = RIPPLE_ROWS.flatMap((row) =>
  Array.from({ length: 26 }, (_, i) => ({ y: row.y, len: row.len, x: i * 40 + row.phase })),
);
const ripples = computed(() =>
  RIPPLES.map((r) => ({ y: r.y, len: r.len, sx: wrap(r.x + waterShift.value, TILE) })),
);

// 对岸芦苇：地面系下静止，水系下向左退
const REED_BASES = Array.from({ length: 15 }, (_, i) => -80 + i * 80);
const reeds = computed(() => REED_BASES.map((x) => wrap(x + groundShift.value + 80, TILE) - 80));
</script>

<template>
  <div class="bcd-wrap" :class="{ compact }">
    <div v-if="interactive" class="bcd-header">
      <div class="bcd-state">
        <span class="bcd-dot" :class="frame" />
        <span>参考系：{{ frame === "ground" ? "地面（石拱桥静止）" : "水（水杯静止）" }}</span>
        <span class="bcd-hint">
          ·
          {{
            frame === "ground"
              ? "水杯随水流漂走，船顺流快、逆流慢"
              : "水杯停在原处，船以等速 v 去而复返"
          }}
        </span>
      </div>
      <div class="bcd-right">
        <span class="bcd-time"> <Latex tex="t" /> = {{ tau.toFixed(2) }}<Latex tex="T_0" /> </span>
        <button class="bcd-btn" type="button" @click="switchFrame">切换参考系</button>
        <button class="bcd-btn ghost" type="button" @click="togglePlay">
          {{ atEnd ? "重播" : running ? "暂停" : "继续" }}
        </button>
      </div>
    </div>

    <svg
      viewBox="0 24 1000 276"
      class="bcd-svg"
      role="img"
      :aria-label="`小船与水杯：以${frame === 'ground' ? '地面' : '水'}为参考系`"
    >
      <defs>
        <linearGradient :id="`bcd-${uid}-sky`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#070b16" />
          <stop offset="65%" stop-color="#131f36" />
          <stop offset="100%" stop-color="#1e2f4d" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-water`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1a385e" />
          <stop offset="55%" stop-color="#102542" />
          <stop offset="100%" stop-color="#091324" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-bank`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#2b3b54" />
          <stop offset="100%" stop-color="#151f30" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-stone`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8b97a8" />
          <stop offset="55%" stop-color="#5d697a" />
          <stop offset="100%" stop-color="#3c4554" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-hull`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c68a4b" />
          <stop offset="55%" stop-color="#96602c" />
          <stop offset="100%" stop-color="#5c3614" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-robe`" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="52%" stop-color="#d97706" />
          <stop offset="100%" stop-color="#92400e" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-hat`" x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0%" stop-color="#f3d59b" />
          <stop offset="55%" stop-color="#c8934d" />
          <stop offset="100%" stop-color="#8b5e34" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-oar`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="100%" stop-color="#b45309" />
        </linearGradient>
        <linearGradient :id="`bcd-${uid}-glass`" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.92" />
          <stop offset="45%" stop-color="#7dd3fc" stop-opacity="0.52" />
          <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.72" />
        </linearGradient>
      </defs>

      <!-- ==================== 1. 夜空与远山层峦 ==================== -->
      <rect x="0" y="0" width="1000" height="150" :fill="`url(#bcd-${uid}-sky)`" />
      <!-- 远山剪影（随地面缓慢移动，增强空间纵深） -->
      <path
        :transform="`translate(${groundShift * 0.35}, 0)`"
        d="M -200 142 Q -60 92 90 126 Q 240 84 410 128 Q 560 88 730 124 Q 890 86 1060 128 Q 1180 98 1320 142 Z"
        fill="color-mix(in srgb, var(--c-surface-solid) 55%, transparent)"
      />

      <!-- ==================== 2. 远岸青石驳岸与芦苇丛（随地面一起动） ==================== -->
      <rect x="0" y="140" width="1000" height="28" :fill="`url(#bcd-${uid}-bank)`" />
      <line
        x1="0"
        y1="140"
        x2="1000"
        y2="140"
        stroke="color-mix(in srgb, var(--c-text-dim) 35%, transparent)"
        stroke-width="1.4"
      />
      <line
        x1="0"
        y1="154"
        x2="1000"
        y2="154"
        stroke="color-mix(in srgb, var(--c-neutral-900) 40%, transparent)"
        stroke-width="1.2"
        stroke-dasharray="18 8"
      />
      <g
        v-for="(rx, i) in reeds"
        :key="i"
        :transform="`translate(${rx}, 0)`"
        fill="none"
        stroke="#5c8d61"
        stroke-width="1.7"
        stroke-linecap="round"
      >
        <path d="M -3 140 Q -6 131 -8 124" />
        <path d="M 0 140 Q 1 129 2 121" />
        <path d="M 3 140 Q 7 132 10 126" />
        <!-- 芦苇蒲棒穗头 -->
        <ellipse cx="1.8" cy="123" rx="1.3" ry="3.2" fill="#a3b18a" stroke="none" />
      </g>

      <!-- ==================== 3. 河水与流向/后退方向指示 ==================== -->
      <rect x="0" y="168" width="1000" height="132" :fill="`url(#bcd-${uid}-water)`" />
      <line
        x1="0"
        y1="168"
        x2="1000"
        y2="168"
        stroke="color-mix(in srgb, var(--c-velocity-light) 55%, transparent)"
        stroke-width="1.6"
      />
      <g
        stroke="color-mix(in srgb, var(--c-velocity-light) 28%, transparent)"
        stroke-width="1.6"
        stroke-linecap="round"
      >
        <line
          v-for="(r, i) in ripples"
          :key="i"
          :x1="r.sx"
          :y1="r.y"
          :x2="r.sx + r.len"
          :y2="r.y"
        />
      </g>

      <!-- 左上角流向/桥岸运动方向提示胶囊 -->
      <g>
        <rect
          x="22"
          y="36"
          width="136"
          height="36"
          rx="8"
          fill="color-mix(in srgb, var(--c-neutral-900) 62%, transparent)"
          stroke="color-mix(in srgb, var(--c-velocity-light) 28%, transparent)"
          stroke-width="1"
        />
        <text
          x="90"
          y="50"
          text-anchor="middle"
          style="font-size: 10.5px"
          fill="var(--c-velocity-light)"
        >
          {{ frame === "ground" ? "水流方向 (u)" : "桥与河岸后退方向 (−u)" }}
        </text>
        <g
          fill="none"
          stroke="var(--c-velocity-light)"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path
            :d="
              frame === 'ground'
                ? 'M 52 62 H 126 M 118 57 L 127 62 L 118 67'
                : 'M 128 62 H 54 M 62 57 L 53 62 L 62 67'
            "
          />
        </g>
      </g>

      <!-- ==================== 4. 水下参考系位移标尺（帮助一眼看懂水参考系下为什么去返时间相等！） ==================== -->
      <g v-if="interactive && tau > 0.02">
        <!-- 水参考系下：以落水处 (BRIDGE_X=430) 为不动原点，去程与返程对称等于 v·T₀ -->
        <template v-if="frame === 'water'">
          <line
            :x1="BRIDGE_X"
            y1="264"
            :x2="BRIDGE_X + V_PX"
            y2="264"
            stroke="color-mix(in srgb, var(--c-velocity) 45%, transparent)"
            stroke-width="1.6"
            stroke-dasharray="5 4"
          />
          <circle :cx="BRIDGE_X" cy="264" r="3" fill="var(--c-velocity)" />
          <circle :cx="BRIDGE_X + V_PX" cy="264" r="3" fill="var(--c-accent)" />
          <text
            :x="BRIDGE_X + V_PX / 2"
            y="280"
            text-anchor="middle"
            style="font-size: 11px"
            fill="var(--c-velocity-light)"
          >
            相对水：水杯不动，去程与返程距离均为
            <tspan font-family="KaTeX_Math" font-style="italic">vT</tspan>
            <tspan font-family="KaTeX_Main" font-size="8.5" dy="2.5">0</tspan>
            <tspan dy="-2.5">，速率均为</tspan>
            <tspan font-family="KaTeX_Math" font-style="italic">v</tspan>
          </text>
        </template>
        <!-- 地面参考系下：标出桥基准线、水杯漂移与小船折返轨迹 -->
        <template v-else>
          <line
            :x1="BRIDGE_X"
            y1="264"
            :x2="cupX"
            y2="264"
            stroke="color-mix(in srgb, var(--c-physics-light) 55%, transparent)"
            stroke-width="2"
          />
          <circle :cx="BRIDGE_X" cy="264" r="2.8" fill="var(--c-text-dim)" />
          <circle :cx="cupX" cy="264" r="3" fill="var(--c-physics-light)" />
        </template>
      </g>

      <!-- ==================== 5. 轻舟与戴斗笠船夫（先画船，过桥洞时从拱洞中透出） ==================== -->
      <g :transform="`translate(${boatX}, 0) scale(${boatFacing}, 1)`">
        <!-- 船身拖出的细碎尾流、吃水线与船侧浪花 -->
        <g fill="none" stroke="#bae6fd" stroke-linecap="round">
          <path d="M -104 164 Q -92 161 -79 164" stroke-width="1.1" stroke-opacity="0.22" />
          <path d="M -92 169 Q -79 166 -67 169" stroke-width="1.3" stroke-opacity="0.3" />
          <path
            d="M -57 165 Q -35 170 -14 167 M 23 167 Q 44 170 62 164"
            stroke-width="1.5"
            stroke-opacity="0.6"
          />
        </g>
        <ellipse
          cx="0"
          cy="166"
          rx="53"
          ry="5"
          fill="color-mix(in srgb, var(--c-velocity-light) 18%, transparent)"
        />

        <!-- 船夫：斗笠、面部、交领短衫与腰带（下半身由船舷自然遮住） -->
        <path
          d="M -24 151 C -25 137 -18 128 -10 127 C -2 126 6 133 9 150 Z"
          :fill="`url(#bcd-${uid}-robe)`"
          stroke="#fde68a"
          stroke-width="1.1"
          stroke-linejoin="round"
        />
        <path
          d="M -17 131 Q -9 139 -1 130"
          fill="none"
          stroke="#fef3c7"
          stroke-width="1.3"
          stroke-linecap="round"
        />
        <path
          d="M -21 142 Q -9 146 4 141"
          fill="none"
          stroke="#78350f"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          d="M -13 135 Q -11 140 -13 145"
          fill="none"
          stroke="#78350f"
          stroke-linecap="round"
          stroke-opacity="0.7"
          stroke-width="0.9"
        />
        <circle cx="-12" cy="119.5" r="6.4" fill="#f2c6a0" stroke="#7c2d12" stroke-width="0.8" />
        <path
          d="M -18 119 Q -16 124 -12 126"
          fill="none"
          stroke="#7c2d12"
          stroke-width="0.9"
          stroke-linecap="round"
        />
        <!-- 竹编斗笠：锥面渐变、帽檐与编纹 -->
        <path
          d="M -27 118 Q -12 101 3 118 Q -7 116.5 -12 116.5 Q -18 116.5 -27 118 Z"
          :fill="`url(#bcd-${uid}-hat)`"
          stroke="#fde68a"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
        <path
          d="M -22 115 Q -12 110.5 -2 115 M -17 120 Q -12 118.3 -7 120"
          fill="none"
          stroke="#7c4a1e"
          stroke-linecap="round"
          stroke-opacity="0.65"
          stroke-width="0.8"
        />
        <path
          d="M -28 118 Q -12 121.5 4 118"
          fill="none"
          stroke="#fef3c7"
          stroke-width="1.4"
          stroke-linecap="round"
        />

        <!-- 船夫握桨：斜襟长袖 + 顺势摆动的手与木桨 -->
        <g :transform="`rotate(${oarSwing}, 4, 138)`">
          <path
            d="M -4 130 C 4 131 13 136 19 142 L 12 147 C 7 142 1 140 -4 140 Z"
            fill="#b45309"
            stroke="#fcd34d"
            stroke-width="0.9"
            stroke-linejoin="round"
          />
          <circle cx="15.5" cy="142" r="2.8" fill="#f2c6a0" stroke="#7c2d12" stroke-width="0.7" />
          <line
            x1="4"
            y1="137"
            x2="49"
            y2="169"
            stroke="var(--c-neutral-300)"
            stroke-width="2.6"
            stroke-linecap="round"
          />
          <path
            d="M 43 165 L 55 172 L 51 179 L 40 174 Z"
            :fill="`url(#bcd-${uid}-oar)`"
            stroke="#fde68a"
            stroke-width="1"
            stroke-linejoin="round"
          />
          <path d="M 45 169 L 51 175" fill="none" stroke="#78350f" stroke-width="0.8" />
        </g>

        <!-- 传统翘首木船：深色船腹、上翘船头与浅金船舷 -->
        <path
          d="M -61 140 C -56 147 -50 150 -42 151 L 34 151 C 48 147 58 139 66 130 C 64 145 56 157 45 164 C 29 170 10 171 -24 170 C -41 169 -54 157 -61 140 Z"
          :fill="`url(#bcd-${uid}-hull)`"
          stroke="#f5c35b"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <path
          d="M -56 141 C -49 148 -43 149 34 149 C 48 145 58 138 64 132"
          fill="none"
          stroke="#ffe2a0"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-opacity="0.9"
        />
        <!-- 船板拼缝与暗部，给木船一点体积 -->
        <path
          d="M -51 157 C -39 164 -19 165 23 164 C 38 162 49 154 57 146"
          fill="none"
          stroke="#3b210d"
          stroke-width="1.2"
          stroke-linecap="round"
          stroke-opacity="0.6"
        />
        <path
          d="M -37 153 Q -10 157 29 152 M -10 170 Q 11 166 35 164"
          fill="none"
          stroke="#f8d48a"
          stroke-linecap="round"
          stroke-opacity="0.3"
          stroke-width="0.9"
        />
        <path
          d="M 46 164 Q 57 156 65 135"
          fill="none"
          stroke="#3b210d"
          stroke-width="1.4"
          stroke-opacity="0.5"
        />
        <circle cx="44" cy="145" r="1.3" fill="#ffe2a0" />
        <circle cx="40" cy="145" r="1.3" fill="#ffe2a0" />
        <circle cx="36" cy="145" r="1.3" fill="#ffe2a0" />
      </g>

      <!-- ==================== 6. 漂流的水杯（位于近景水面 y≈178，与船身错开绝不互相遮挡） ==================== -->
      <g :transform="`translate(${cupX}, 0)`">
        <!-- 水杯投在水面的投影与两圈渐淡的同心涟漪 -->
        <ellipse
          cx="0"
          cy="181"
          rx="26"
          ry="6.5"
          fill="none"
          stroke="#7dd3fc"
          stroke-opacity="0.22"
          stroke-width="1.1"
        />
        <ellipse
          cx="0"
          cy="181"
          rx="18"
          ry="4.8"
          fill="none"
          stroke="#7dd3fc"
          stroke-opacity="0.4"
          stroke-width="1.2"
        />
        <ellipse
          cx="0"
          cy="181"
          rx="11"
          ry="3.2"
          fill="color-mix(in srgb, var(--c-physics-light) 22%, transparent)"
        />
        <!-- 玻璃水杯：透明杯身、杯内水面、高光与弧形把手 -->
        <g transform="rotate(8 0 172)">
          <path
            d="M -9 157 L -7.4 180 Q -4.8 184.8 0 185 Q 4.8 184.8 7.4 180 L 9 157 Z"
            :fill="`url(#bcd-${uid}-glass)`"
            stroke="#bae6fd"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            d="M -8.2 169 Q 0 171.2 8.2 169 L 7.2 180 Q 0 184 -7.2 180 Z"
            fill="#38bdf8"
            fill-opacity="0.38"
          />
          <ellipse
            cx="0"
            cy="157"
            rx="9"
            ry="2.7"
            fill="#e0f2fe"
            stroke="#7dd3fc"
            stroke-width="1.2"
          />
          <ellipse cx="0" cy="169" rx="8" ry="1.8" fill="#7dd3fc" fill-opacity="0.5" />
          <path
            d="M -5.5 161 Q -5.3 171 -3.7 179"
            fill="none"
            stroke="#ffffff"
            stroke-linecap="round"
            stroke-opacity="0.88"
            stroke-width="1.4"
          />
          <path
            d="M 8 160 Q 16 162.5 14 170 Q 13 175 7.4 177"
            fill="none"
            stroke="#bae6fd"
            stroke-linecap="round"
            stroke-width="2.3"
          />
          <circle cx="-2.5" cy="180.5" r="1.2" fill="#e0f2fe" fill-opacity="0.8" />
        </g>
      </g>

      <!-- ==================== 7. 关键时刻浮动提示气泡 ==================== -->
      <!-- 掉头提示 (t = T₀) -->
      <g v-if="showTurn" :transform="`translate(${boatX}, 0)`">
        <rect
          x="-98"
          y="198"
          width="196"
          height="28"
          rx="14"
          fill="color-mix(in srgb, var(--c-neutral-900) 88%, transparent)"
          stroke="color-mix(in srgb, var(--c-accent) 75%, transparent)"
          stroke-width="1.3"
        />
        <text
          x="0"
          y="216.5"
          text-anchor="middle"
          style="font-weight: 600; font-size: 12px"
          fill="var(--c-accent-light)"
        >
          发现水杯丢了，立即掉头
        </text>
      </g>

      <!-- 结果提示 (t = 2T₀)：又经过一个 T₀ 追上水杯 -->
      <g v-if="atEnd" :transform="`translate(${boatX}, 0)`">
        <rect
          x="-106"
          y="198"
          width="212"
          height="28"
          rx="14"
          fill="color-mix(in srgb, var(--c-neutral-900) 88%, transparent)"
          stroke="color-mix(in srgb, var(--c-velocity) 75%, transparent)"
          stroke-width="1.3"
        />
        <text
          x="0"
          y="216.5"
          text-anchor="middle"
          style="font-weight: 600; font-size: 12px"
          fill="var(--c-velocity-light)"
        >
          又经过
          <tspan font-family="KaTeX_Math" font-style="italic">T</tspan>
          <tspan font-family="KaTeX_Main" font-size="9" dy="3">0</tspan>
          <tspan dy="-3">，追上水杯</tspan>
        </text>
      </g>

      <!-- ==================== 8. 江南青石拱桥（随地面移动；高拱洞让船与水杯从洞中清晰穿过） ==================== -->
      <g :transform="`translate(${bridgeX}, 0)`">
        <!-- 桥墩水中倒影 -->
        <rect
          x="-80"
          y="236"
          width="30"
          height="20"
          fill="color-mix(in srgb, var(--c-neutral-900) 32%, transparent)"
        />
        <rect
          x="50"
          y="236"
          width="30"
          height="20"
          fill="color-mix(in srgb, var(--c-neutral-900) 32%, transparent)"
        />

        <!-- 石拱桥主体（微拱桥面 + 半圆高拱洞 -52..52） -->
        <path
          d="M -82 60 Q 0 48 82 60 V 236 H 52 V 166 A 52 70 0 0 0 -52 166 V 236 H -82 Z"
          :fill="`url(#bcd-${uid}-stone)`"
          stroke="var(--c-neutral-700)"
          stroke-width="1.6"
          stroke-linejoin="round"
        />

        <!-- 拱券石圈（拱洞边缘厚石块包边） -->
        <path
          d="M -52 236 V 166 A 52 70 0 0 1 52 166 V 236"
          fill="none"
          stroke="var(--c-surface-solid)"
          stroke-width="5.5"
          stroke-linecap="round"
        />
        <path
          d="M -55 166 A 55 73 0 0 1 55 166"
          fill="none"
          stroke="color-mix(in srgb, var(--c-neutral-200) 35%, transparent)"
          stroke-width="1.4"
          stroke-dasharray="8 4"
        />

        <!-- 桥身青石砖缝纹理 -->
        <g stroke="color-mix(in srgb, var(--c-neutral-900) 32%, transparent)" stroke-width="1.1">
          <line
            v-for="py in [82, 108, 134, 162, 192, 218]"
            :key="`l${py}`"
            x1="-81"
            :y1="py"
            x2="-53"
            :y2="py"
          />
          <line
            v-for="py in [82, 108, 134, 162, 192, 218]"
            :key="`r${py}`"
            x1="53"
            :y1="py"
            x2="81"
            :y2="py"
          />
          <line x1="-67" y1="82" x2="-67" y2="108" />
          <line x1="-67" y1="134" x2="-67" y2="162" />
          <line x1="67" y1="82" x2="67" y2="108" />
          <line x1="67" y1="134" x2="67" y2="162" />
        </g>

        <!-- 桥墩底部防冲石座 -->
        <rect
          x="-85"
          y="228"
          width="36"
          height="9"
          rx="2"
          fill="var(--c-neutral-600)"
          stroke="var(--c-surface-solid)"
          stroke-width="1.2"
        />
        <rect
          x="49"
          y="228"
          width="36"
          height="9"
          rx="2"
          fill="var(--c-neutral-600)"
          stroke="var(--c-surface-solid)"
          stroke-width="1.2"
        />

        <!-- 弧形桥面压顶石与中式石栏杆、望柱 -->
        <path
          d="M -88 50 Q 0 38 88 50 L 86 61 Q 0 49 -86 61 Z"
          fill="var(--c-neutral-500)"
          stroke="var(--c-text-dim)"
          stroke-width="1.2"
        />
        <!-- 栏杆扶手横梁 -->
        <path
          d="M -86 37 Q 0 26 86 37"
          fill="none"
          stroke="var(--c-neutral-300)"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <!-- 栏杆望柱与柱头 -->
        <g v-for="px in [-78, -52, -26, 0, 26, 52, 78]" :key="px">
          <line
            :x1="px"
            :y1="32 + (px * px) / 1200"
            :x2="px"
            :y2="49 + (px * px) / 1200"
            stroke="var(--c-neutral-300)"
            stroke-width="2.2"
          />
          <circle :cx="px" :cy="31 + (px * px) / 1200" r="2.2" fill="var(--c-neutral-200)" />
        </g>
      </g>
    </svg>

    <div v-if="interactive" class="bcd-timeline" aria-hidden="true">
      <div class="bcd-track">
        <span class="bcd-track-fill" :style="{ width: `${(tau / TAU_MAX) * 100}%` }" />
        <span class="bcd-track-thumb" :style="{ left: `${(tau / TAU_MAX) * 100}%` }" />
        <span class="bcd-track-tick" />
      </div>
      <div class="bcd-labels">
        <span class="bcd-step-link" @click="seekTo(0)">0 · 水杯落水</span>
        <span class="bcd-step-link" @click="seekTo(1)"><Latex tex="T_0" /> · 发现并掉头</span>
        <span class="bcd-step-link" @click="seekTo(2)"><Latex tex="2T_0" /> · 捡起水杯</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bcd-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  width: 100%;
}

.bcd-svg {
  display: block;

  width: 100%;
  height: auto;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-lg);

  background: color-mix(in srgb, var(--c-bg-soft) 40%, transparent);
}

.bcd-timeline {
  display: flex;
  flex-direction: column;
  gap: 0.22rem;
}

/* 收窄变体（compact）：只收场景与时间轴、不收标题行——标题行给的是状态与开关，
   整宽时不会折行；场景按 1000 : 276 的比例等比缩小，不会有左右留白托底。
   宽度 35rem → 30rem：该变体只被第 16 页用，那一页下方还有两栏文字与结论气泡，
   底部余量只剩 3px（全部展开、980×552 判据），收窄场景后回到 33px。 */
.bcd-wrap.compact .bcd-svg,
.bcd-wrap.compact .bcd-timeline {
  width: 100%;
  max-width: 30rem;
  margin-inline: auto;
}

/* 第 16 页（compact 态）专用：标题行右侧的「切换参考系 / 暂停 / 继续」按钮会顶进
   顶栏校徽带（校徽 y≈14–54，按钮原本 y=46 起）→ 整体下移 0.75rem 让开校徽。
   该页「全部展开」态还剩约 30px 底部余量，下移后仍有余量（改完已复跑 e2e）。 */
.bcd-wrap.compact {
  padding-top: 0.75rem;
}

.bcd-header {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.8rem;
  align-items: center;
  justify-content: space-between;
}

.bcd-state {
  display: inline-flex;
  gap: 0.45rem;
  align-items: center;

  color: #cbd5e1;

  font-weight: 600;
  font-size: 0.78rem;
}

.bcd-dot {
  flex-shrink: 0;

  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;

  background: var(--c-accent);
  box-shadow: 0 0 8px color-mix(in srgb, var(--c-accent) 60%, transparent);
}

.bcd-dot.water {
  background: var(--c-accent-2);
  box-shadow: 0 0 8px color-mix(in srgb, var(--c-accent-2) 60%, transparent);
}

.bcd-hint {
  color: var(--c-text-dim);
  font-weight: 500;
}

.bcd-right {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.55rem;
  align-items: center;
}

.bcd-time {
  color: var(--c-text-dim);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}

.bcd-math {
  font-style: italic;
  font-family: "KaTeX_Math", "Times New Roman", serif;
}

.bcd-math sub {
  font-style: normal;
  font-size: 0.75em;
  font-family: "KaTeX_Main", sans-serif;
}

.bcd-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 0.22rem 0.75rem;
  border: 1px solid color-mix(in srgb, var(--c-accent) 50%, transparent);
  border-radius: 999px;

  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--c-accent) 24%, transparent),
    color-mix(in srgb, var(--c-accent) 8%, transparent)
  );
  color: var(--c-accent);
  box-shadow: 0 2px 8px color-mix(in srgb, var(--c-accent) 12%, transparent);

  font-weight: 700;
  font-size: 0.7rem;
  letter-spacing: 0.02em;

  cursor: pointer;

  transition: all 0.25s ease;
}

.bcd-btn.ghost {
  border-color: color-mix(in srgb, var(--c-text-dim) 40%, transparent);
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--c-text-dim) 18%, transparent),
    color-mix(in srgb, var(--c-text-dim) 6%, transparent)
  );
  color: #cbd5e1;
  box-shadow: 0 2px 8px color-mix(in srgb, var(--c-bg) 20%, transparent);
}

.bcd-btn:hover {
  box-shadow: 0 4px 12px color-mix(in srgb, var(--c-accent) 22%, transparent);
  filter: brightness(1.15);
}

.bcd-btn:active {
  filter: brightness(0.98);
}

.bcd-track {
  position: relative;

  height: 6px;
  margin-block: 2px;
  border: 1px solid color-mix(in srgb, var(--c-text-dim) 20%, transparent);
  border-radius: 999px;

  background: color-mix(in srgb, var(--c-text-dim) 12%, transparent);
  box-shadow: inset 0 1px 2px color-mix(in srgb, var(--c-neutral-900) 45%, transparent);
}

.bcd-track-fill {
  position: absolute;
  inset: 0 auto 0 0;

  border-radius: 999px;

  background: linear-gradient(90deg, var(--c-accent), var(--c-accent-2));
  box-shadow: 0 0 8px color-mix(in srgb, var(--c-accent) 30%, transparent);
}

.bcd-track-thumb {
  position: absolute;
  top: 50%;

  width: 0.46rem;
  height: 0.46rem;
  border: 2px solid var(--c-neutral-900);
  border-radius: 50%;

  background: var(--c-accent-light);
  box-shadow: 0 0 8px color-mix(in srgb, var(--c-accent) 65%, transparent);

  transform: translate(-50%, -50%);
}

.bcd-track-tick {
  position: absolute;
  top: -3px;
  left: 50%;

  width: 1px;
  height: 10px;
  border-radius: 999px;

  background: color-mix(in srgb, var(--c-text) 45%, transparent);

  transform: translateX(-50%);
}

.bcd-labels {
  display: grid;
  grid-template-columns: repeat(3, 1fr);

  margin-top: -0.12rem;

  color: #8fa1b8;

  font-weight: 500;
  font-size: 0.72rem;
  letter-spacing: 0.01em;
}

.bcd-step-link {
  cursor: pointer;
  transition:
    color 0.15s ease,
    text-shadow 0.15s ease;
}

.bcd-step-link:hover {
  color: var(--c-text);
  text-shadow: 0 0 10px color-mix(in srgb, var(--c-accent) 45%, transparent);
}

.bcd-labels > span:nth-child(2) {
  text-align: center;
}

.bcd-labels > span:last-child {
  text-align: right;
}
</style>
