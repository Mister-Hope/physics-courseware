<!-- 动态电路页：R₁ 与灯、滑动变阻器组成的并联支路 —— 改变 R₃，观察电流表、并联电压和灯的功率怎样变 -->
<script setup lang="ts">
import { computed, ref } from "vue";

defineProps<{ step?: number }>();

const E = 6;
const r = 1;
const R1 = 2;
const R2 = 6;

const R3 = ref(6);

const Rpar = computed(() => 1 / (1 / R2 + 1 / R3.value));
const Rtotal = computed(() => r + R1 + Rpar.value);
const I = computed(() => E / Rtotal.value);
const Upar = computed(() => I.value * Rpar.value);
const P2 = computed(() => Upar.value ** 2 / R2);

/** 灯的功率相对于“支路断开时”的功率的百分比，仅用于亮度条的相对长短 */
const brightness = computed(() => {
  const pmax = (E * R2) ** 2 / (R2 + r + R1) ** 2 / R2;
  return Math.min(100, (P2.value / pmax) * 100);
});
</script>

<template>
  <div class="dpc">
    <div class="dpc-left">
      <svg viewBox="0 0 480 250" xmlns="http://www.w3.org/2000/svg" class="dpc-svg">
        <defs>
          <filter id="dpc-soft" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <g
          fill="none"
          stroke="var(--c-text)"
          stroke-width="5"
          stroke-linecap="round"
          opacity="0.07"
        >
          <path d="M48 52 V 131" />
          <path d="M48 149 V 236" />
          <path d="M48 52 H 116" />
          <path d="M164 52 H 186" />
          <path d="M218 52 H 400" />
          <path d="M290 52 V 115" />
          <path d="M290 145 V 236" />
          <path d="M400 52 V 113" />
          <path d="M400 165 V 236" />
          <path d="M48 236 H 400" />
        </g>
        <path
          class="dpc-flow"
          d="M 52 52 H 116 M 164 52 H 186 M 218 52 H 400 V 113 M 400 165 V 236 H 48 V 149 M 48 131 V 52 M 290 52 V 115 M 290 145 V 236"
          fill="none"
          stroke="var(--c-accent)"
          stroke-width="3.2"
          stroke-linecap="round"
          stroke-dasharray="1 24"
          opacity="0.88"
        />
        <!-- 导线：电阻矩形两端、电表圆周、电池极板处断开 -->
        <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
          <path d="M48 52 V 131" />
          <path d="M48 149 V 236" />
          <path d="M48 52 H 116" />
          <path d="M164 52 H 186" />
          <path d="M218 52 H 400" />
          <path d="M290 52 V 115" />
          <path d="M290 145 V 236" />
          <path d="M400 52 V 113" />
          <path d="M400 165 V 236" />
          <path d="M48 236 H 400" />
        </g>
        <!-- 节点：R₁ 之后分叉到灯与滑动变阻器 -->
        <circle cx="290" cy="52" r="3" fill="var(--c-text)" />
        <circle cx="400" cy="52" r="3" fill="var(--c-text)" />
        <CircuitBattery :x="48" :y="140" orientation="vertical" polarity emf="E" />
        <CircuitResistor :x="140" :y="52" />
        <CircuitMeter :x="202" :y="52" kind="a" />
        <circle
          :cx="290"
          :cy="130"
          :r="22 + brightness * 0.2"
          fill="var(--c-accent)"
          :opacity="0.08 + brightness * 0.002"
          filter="url(#dpc-soft)"
        />
        <CircuitBulb :x="290" :y="130" orientation="vertical" :r="14" label="L" />
        <CircuitRheostat :x="400" :y="139" orientation="vertical" :slider="(R3 - 2) / 18" />
        <text
          x="372"
          y="145"
          text-anchor="end"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="17"
          fill="var(--c-force)"
        >
          <tspan>R</tspan>
          <tspan dy="4" font-size="12">3</tspan>
        </text>

        <!-- R₁ 的标注（放在电阻上方） -->
        <text
          x="140"
          y="31"
          text-anchor="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="19"
          fill="var(--c-velocity)"
        >
          <tspan>R</tspan>
          <tspan dy="5" font-size="13">1</tspan>
        </text>
        <!-- 内阻 r -->
        <text
          x="34"
          y="160"
          text-anchor="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="18"
          fill="var(--c-text-dim)"
        >
          r
        </text>
        <!-- 并联部分电压 U并 -->
        <text
          x="318"
          y="72"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="16"
          fill="var(--c-velocity)"
        >
          <tspan>U</tspan>
          <tspan dy="4" font-size="11">并</tspan>
        </text>
        <CourseArrow
          :from="{ x: 452, y: 52 }"
          :to="{ x: 452, y: 236 }"
          stroke="var(--c-velocity)"
          stroke-width="2.2"
        />
      </svg>

      <div class="dpc-facts">
        <Latex tex="E = 6.0\ \text{V}" />，<Latex tex="r = 1.0\ \Omega" />，<Latex
          tex="R_1 = 2.0\ \Omega"
        />，<Latex tex="R_2 = 6.0\ \Omega" />（灯）
      </div>

      <CourseSlider
        v-model="R3"
        :min="2"
        :max="20"
        :step="1"
        label-tex="R_3"
        label-width="2.2rem"
        layout="tight"
        accent="teal"
      >
        <template #value><Latex :tex="`${R3}\\ \\Omega`" /></template>
      </CourseSlider>
    </div>

    <div class="dpc-right">
      <div class="dpc-reads">
        <div class="dpc-row">
          <span class="dpc-k">电流表读数 <Latex tex="I" /></span>
          <b class="dpc-v"><Latex :tex="`${I.toFixed(2)}\\ \\text{A}`" /></b>
        </div>
        <div class="dpc-row">
          <span class="dpc-k">并联电压 <Latex tex="U_{\text{并}}" /></span>
          <b class="dpc-v"><Latex :tex="`${Upar.toFixed(2)}\\ \\text{V}`" /></b>
        </div>
        <div class="dpc-row">
          <span class="dpc-k">灯的功率 <Latex tex="P_2" /></span>
          <b class="dpc-v"><Latex :tex="`${P2.toFixed(2)}\\ \\text{W}`" /></b>
        </div>
        <div class="dpc-dim" aria-hidden="true">
          <div class="dpc-dim-fill" :style="{ width: `${brightness}%` }" />
        </div>
      </div>

      <div class="dpc-step" :style="{ visibility: (step ?? 0) >= 1 ? 'visible' : 'hidden' }">
        <span class="dpc-badge">1</span>
        <span
          ><Latex
            tex="R_3 \uparrow \;\Rightarrow\; R_{\text{并}} \uparrow \;\Rightarrow\; R_{\text{总}} \uparrow \;\Rightarrow\; I = \dfrac{E}{R_{\text{总}}} \downarrow"
        /></span>
      </div>

      <div class="dpc-step" :style="{ visibility: (step ?? 0) >= 2 ? 'visible' : 'hidden' }">
        <span class="dpc-badge">2</span>
        <span
          ><Latex
            tex="U_{\text{并}} = E - I(r + R_1) \uparrow \;\Rightarrow\; I_{\text{灯}} = \dfrac{U_{\text{并}}}{R_2} \uparrow"
          />，灯变亮</span
        >
      </div>

      <div
        class="dpc-step dpc-step-end"
        :style="{ visibility: (step ?? 0) >= 3 ? 'visible' : 'hidden' }"
      >
        <span class="dpc-badge">3</span>
        <span>局部 → 整体 → 局部：先定干路电流，再定电压分配。</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dpc-flow {
  animation: dpc-flow 1.6s linear infinite;
}

@keyframes dpc-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -25;
  }
}

.dpc {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  gap: 1.1rem;
  align-items: start;

  width: 100%;
  margin-top: 0.15rem;
}

.dpc-left,
.dpc-right {
  min-width: 0;
}

.dpc-svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 235px;
}

.dpc-facts {
  margin: -0.1rem 0 0.1rem;
  color: var(--c-text-dim);
  font-size: 0.76rem;
  line-height: 1.5;
}

.dpc-reads {
  padding: 0.5rem 0.75rem;
  border-radius: 0.8rem;
  background: color-mix(in srgb, var(--c-neutral-900) 38%, transparent);
}

.dpc-row {
  display: flex;
  gap: 0.6rem;
  align-items: baseline;
  justify-content: space-between;

  font-size: 0.9rem;
  line-height: 1.65;
}

.dpc-k {
  color: var(--c-text-dim);
}

.dpc-v {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dpc-dim {
  overflow: hidden;

  height: 0.36rem;
  margin-top: 0.35rem;
  border-radius: 999px;

  background: color-mix(in srgb, var(--c-text) 12%, transparent);
}

.dpc-dim-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--c-accent), #ffe08a);
  transition: width 0.25s ease;
}

.dpc-step {
  display: flex;
  gap: 0.45rem;
  align-items: flex-start;

  margin-top: 0.5rem;

  font-size: 0.82rem;
  line-height: 1.55;
}

.dpc-badge {
  display: inline-grid;
  flex: none;
  place-items: center;

  width: 1.35em;
  height: 1.35em;
  margin-top: 0.12rem;
  border-radius: 50%;

  background: color-mix(in srgb, var(--c-accent) 22%, transparent);
  color: var(--c-accent);

  font-weight: 700;
  font-size: 0.78em;
}

.dpc-step-end {
  color: var(--c-accent);
}
</style>
