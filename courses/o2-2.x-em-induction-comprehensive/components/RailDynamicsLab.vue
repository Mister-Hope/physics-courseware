<!--
  o2 电磁感应综合 P6–P8：光滑水平导轨上的导体棒，在恒定外力 F 作用下从静止启动。
  数值按真实方程计算：v(t)=v_m(1-e^{-t/τ})，τ=mR/(B²L²)，v_m=FR/(B²L²)。
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";

const uid = useId().replaceAll(":", "");
const F = ref(0.1);
const t = ref(0);
const playing = ref(true);

const m = 0.2;
const B = 0.5;
const L = 0.4;
const R = 1;

const coef = computed(() => (B * B * L * L) / R);
const vmax = computed(() => F.value / coef.value);
const tau = computed(() => m / coef.value);
const v = computed(() => vmax.value * (1 - Math.exp(-t.value / tau.value)));
const current = computed(() => (B * L * v.value) / R);
const ampere = computed(() => coef.value * v.value);
const accel = computed(() => (F.value - ampere.value) / m);
const rodX = computed(() => 160 + 290 * (v.value / vmax.value));

let raf = 0;
let last = 0;
const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (playing.value) {
    t.value = Math.min(22, t.value + dt * 1.3);
    if (t.value >= 22) playing.value = false;
  }
  raf = requestAnimationFrame(tick);
};

const toggle = (): void => {
  if (!playing.value && t.value >= 22) t.value = 0;
  playing.value = !playing.value;
};

watch(F, () => {
  t.value = 0;
  playing.value = true;
});

onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div class="rail-lab">
    <svg viewBox="0 0 560 310" xmlns="http://www.w3.org/2000/svg" class="w-full">
      <defs>
        <linearGradient :id="`rl-${uid}-bg`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#16233f" />
          <stop offset="55%" stop-color="var(--c-bg-soft)" />
          <stop offset="100%" stop-color="#0a1122" />
        </linearGradient>
        <radialGradient :id="`rl-${uid}-warm`" cx="46%" cy="54%" r="55%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.13" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
        </radialGradient>
        <linearGradient
          :id="`rl-${uid}-rail`"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="62"
          x2="0"
          y2="274"
        >
          <stop offset="0%" stop-color="#f1f5f9" />
          <stop offset="38%" stop-color="#cbd5e1" />
          <stop offset="72%" stop-color="#94a3b8" />
          <stop offset="100%" stop-color="#64748b" />
        </linearGradient>
        <linearGradient :id="`rl-${uid}-rod`" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#fde68a" />
          <stop offset="35%" stop-color="var(--c-accent)" />
          <stop offset="68%" stop-color="#d97706" />
          <stop offset="100%" stop-color="#fbbf24" />
        </linearGradient>
        <filter
          :id="`rl-${uid}-metal`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="560"
          height="310"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="1.4"
            flood-color="#93c5fd"
            flood-opacity="0.42"
          />
        </filter>
        <filter
          :id="`rl-${uid}-gold`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="560"
          height="310"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.6"
            flood-color="var(--c-accent)"
            flood-opacity="0.72"
          />
        </filter>
        <filter
          :id="`rl-${uid}-red`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="560"
          height="310"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.2"
            flood-color="var(--c-danger)"
            flood-opacity="0.72"
          />
        </filter>
        <filter
          :id="`rl-${uid}-teal`"
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="560"
          height="310"
        >
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2"
            flood-color="var(--c-physics)"
            flood-opacity="0.72"
          />
        </filter>
      </defs>
      <rect
        x="1"
        y="1"
        width="558"
        height="308"
        rx="18"
        :fill="`url(#rl-${uid}-bg)`"
        stroke="var(--c-border)"
        stroke-width="1.2"
      />
      <rect x="1" y="1" width="558" height="308" rx="18" :fill="`url(#rl-${uid}-warm)`" />
      <FieldDots
        :x="188"
        :y="132"
        :cols="10"
        :rows="4"
        :spacing="30"
        :size="2.8"
        :opacity="0.5"
        dir="out"
      />
      <!-- 光滑导轨：左端经定值电阻 R 闭合 -->
      <g
        fill="none"
        stroke="#94a3b8"
        stroke-opacity="0.2"
        stroke-width="10"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M 100 112 H 505" />
        <path d="M 100 112 V 150" />
        <path d="M 100 200 V 240 H 505" />
      </g>
      <g
        fill="none"
        :stroke="`url(#rl-${uid}-rail)`"
        stroke-width="3.1"
        stroke-linecap="round"
        stroke-linejoin="round"
        :filter="`url(#rl-${uid}-metal)`"
      >
        <path d="M 100 112 H 505" />
        <path d="M 100 112 V 150" />
        <path d="M 100 200 V 240 H 505" />
      </g>
      <CircuitResistor
        :x="100"
        :y="175"
        orientation="vertical"
        :length="50"
        :thickness="16"
        label="R"
      />
      <!-- 导体棒 -->
      <line
        :x1="rodX"
        y1="108"
        :x2="rodX"
        y2="244"
        stroke="var(--c-accent)"
        stroke-opacity="0.24"
        stroke-width="17"
        stroke-linecap="round"
      />
      <line
        :x1="rodX"
        y1="108"
        :x2="rodX"
        y2="244"
        stroke="var(--c-accent)"
        stroke-width="7.4"
        stroke-linecap="round"
        :filter="`url(#rl-${uid}-gold)`"
      />
      <line
        :x1="rodX - 2"
        y1="113"
        :x2="rodX - 2"
        y2="239"
        stroke="#fffbeb"
        stroke-opacity="0.55"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <!-- 恒定外力 F -->
      <g :filter="`url(#rl-${uid}-red)`">
        <CourseArrow
          :from="{ x: rodX, y: 176 }"
          :to="{ x: rodX + 74, y: 176 }"
          stroke="var(--c-danger)"
          :stroke-width="3.4"
        />
      </g>
      <text
        :x="rodX + 84"
        :y="183"
        font-family="KaTeX_Math, serif"
        font-style="italic"
        font-size="21"
        fill="var(--c-danger)"
      >
        F
      </text>
      <!-- 电流方向（俯视：棒下端为正极，经外电路回到上端） -->
      <g :filter="`url(#rl-${uid}-teal)`">
        <CourseArrow
          :from="{ x: 70, y: 194 }"
          :to="{ x: 70, y: 156 }"
          stroke="var(--c-physics)"
          :stroke-width="2.6"
        />
      </g>
      <text
        x="48"
        y="182"
        font-family="KaTeX_Math, serif"
        font-style="italic"
        font-size="19"
        fill="var(--c-physics)"
      >
        I
      </text>
      <!-- 速度读数标在棒旁 -->
      <text
        :x="rodX + 10"
        y="82"
        font-family="KaTeX_Math, serif"
        font-style="italic"
        font-size="20"
        fill="var(--c-accent)"
      >
        v
      </text>
      <text x="505" y="282" text-anchor="end" font-size="14" fill="var(--c-text-dim)">
        光滑导轨　B 竖直向上（俯视 ⊙）
      </text>
    </svg>
    <div class="rail-panel">
      <div class="rail-row">
        <span class="rail-label">恒力 <Latex tex="F" /></span>
        <input
          v-model.number="F"
          type="range"
          min="0.05"
          max="0.25"
          step="0.01"
          aria-label="恒力 F"
        />
        <span class="rail-val">{{ F.toFixed(2) }}<Latex tex="\text{ N}" /></span>
      </div>
      <div class="rail-read">
        <div>
          <span>速度 <Latex tex="v" /></span><b>{{ v.toFixed(2) }}</b
          ><i><Latex tex="\text{m/s}" /></i>
        </div>
        <div>
          <span>电流 <Latex tex="I" /></span><b>{{ current.toFixed(2) }}</b
          ><i><Latex tex="\text{A}" /></i>
        </div>
        <div>
          <span>安培力 <Latex tex="F_A" /></span><b>{{ ampere.toFixed(3) }}</b
          ><i><Latex tex="\text{N}" /></i>
        </div>
        <div>
          <span>加速度 <Latex tex="a" /></span><b>{{ accel.toFixed(2) }}</b
          ><i><Latex tex="\text{m/s}^2" /></i>
        </div>
      </div>
      <button class="rail-btn" type="button" @click="toggle">
        {{ playing ? "暂停" : t >= 22 ? "重新开始" : "继续" }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.rail-lab {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
  gap: 1rem;
  align-items: center;

  min-height: 0;
}

.rail-panel {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;

  min-width: 0;
  padding: 0.9rem 1rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-lg);

  background: var(--c-surface);
}

.rail-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.55rem;
  align-items: center;

  font-size: 0.82rem;
}

.rail-row input {
  width: 100%;
  accent-color: var(--c-accent);
}

.rail-val {
  min-width: 4.2em;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.rail-read {
  display: grid;
  gap: 0.36rem;
}

.rail-read > div {
  display: grid;
  grid-template-columns: 4.3em 4.4em 3.4em;
  gap: 0.3rem;
  align-items: baseline;

  font-size: 0.82rem;
  line-height: 1.35;
}

.rail-read span {
  color: var(--c-text-dim);
}

.rail-read b {
  color: var(--c-accent);
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.rail-read i {
  color: var(--c-text-dim);
  font-style: normal;
}

.rail-btn {
  align-self: stretch;

  padding: 0.35rem 0.7rem;
  border: 1px solid var(--c-border-glow);
  border-radius: var(--radius-md);

  background: var(--c-accent-soft);
  color: var(--c-accent);

  font: inherit;
  font-size: 0.82rem;

  cursor: pointer;
}
</style>
