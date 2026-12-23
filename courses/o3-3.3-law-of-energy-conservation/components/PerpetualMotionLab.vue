<script setup lang="ts">
import { computed, ref } from "vue";

/** P9 永动机为什么不可能制成的能量账本：每转一步耗 10 J，机械能→对外做功+内能，总量守恒 */
const E0 = 100;
const STEP = 10;

const eMech = ref(E0);
const wOut = ref(0);
const qHeat = ref(0);
const eta = ref(0.6);
const angle = ref(0);

const CX = 96;
const CY = 106;
const R = 70;

const stops = computed(() => eMech.value <= 0);
const total = computed(() => eMech.value + wOut.value + qHeat.value);
const pct = (v: number): string => `${(v / E0) * 100}%`;

const spokes = computed(() =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return {
      x1: CX + 14 * Math.cos(a),
      y1: CY + 14 * Math.sin(a),
      x2: CX + R * Math.cos(a),
      y2: CY + R * Math.sin(a),
    };
  }),
);

const weights = computed(() =>
  Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const right = Math.cos(a) > -0.01;
    const r1 = right ? 46 : 22;
    const r2 = right ? 84 : 58;
    return {
      x1: CX + r1 * Math.cos(a),
      y1: CY + r1 * Math.sin(a),
      x2: CX + r2 * Math.cos(a),
      y2: CY + r2 * Math.sin(a),
      hx: CX + 46 * Math.cos(a),
      hy: CY + 46 * Math.sin(a),
    };
  }),
);

const stepOnce = (): void => {
  if (eMech.value <= 0) return;
  const dE = Math.min(STEP, eMech.value);
  const dw = dE * eta.value;
  eMech.value = Math.round((eMech.value - dE) * 10) / 10;
  wOut.value = Math.round((wOut.value + dw) * 10) / 10;
  qHeat.value = Math.round((qHeat.value + dE - dw) * 10) / 10;
  angle.value = (angle.value + 36) % 360;
};

const reset = (): void => {
  eMech.value = E0;
  wOut.value = 0;
  qHeat.value = 0;
  angle.value = 0;
};
</script>

<template>
  <!-- P9 历史永动机配重轮 + 能量账本（真算：E机 + W + Q 恒为 100 J） -->
  <div class="pm-lab">
    <div class="pm-top">
      <svg class="pm-wheel" viewBox="0 0 226 212" width="100%" xmlns="http://www.w3.org/2000/svg">
        <line
          x1="14"
          y1="196"
          x2="206"
          y2="196"
          stroke="var(--c-text-dim)"
          stroke-width="1.4"
          opacity="0.5"
        />
        <path
          :d="`M ${CX - 30} 196 L ${CX} ${CY + 28} L ${CX + 30} 196`"
          fill="none"
          stroke="var(--c-text-dim)"
          stroke-width="1.8"
          stroke-linejoin="round"
        />
        <g :transform="`rotate(${angle} ${CX} ${CY})`">
          <circle
            :cx="CX"
            :cy="CY"
            :r="R"
            fill="none"
            stroke="var(--c-velocity)"
            stroke-width="3"
          />
          <line
            v-for="(s, i) in spokes"
            :key="`s${i}`"
            :x1="s.x1"
            :y1="s.y1"
            :x2="s.x2"
            :y2="s.y2"
            stroke="var(--c-velocity)"
            stroke-width="1.6"
            opacity="0.8"
          />
          <g v-for="(w, i) in weights" :key="`w${i}`">
            <line
              :x1="w.x1"
              :y1="w.y1"
              :x2="w.x2"
              :y2="w.y2"
              stroke="var(--c-accent)"
              stroke-width="12"
              stroke-linecap="round"
            />
            <circle
              :cx="w.hx"
              :cy="w.hy"
              r="3"
              fill="var(--c-bg)"
              stroke="var(--c-accent)"
              stroke-width="1.4"
            />
          </g>
        </g>
        <circle
          :cx="CX"
          :cy="CY"
          r="11"
          fill="var(--c-bg)"
          stroke="var(--c-velocity)"
          stroke-width="2.4"
        />
        <circle :cx="CX" :cy="CY" r="3.6" fill="var(--c-text-dim)" />
        <CourseArrow
          :from="{ x: CX + R + 10, y: CY }"
          :to="{ x: CX + R + 58, y: CY }"
          stroke="var(--c-physics)"
          :stroke-width="2"
        />
        <text :x="CX + R + 6" :y="CY - 12" font-size="15" fill="var(--c-physics)">对外做功</text>
      </svg>
      <div class="pm-ledger">
        <div class="pm-bar">
          <div class="pm-seg is-mech" :style="{ width: pct(eMech) }" />
          <div class="pm-seg is-work" :style="{ width: pct(wOut) }" />
          <div class="pm-seg is-heat" :style="{ width: pct(qHeat) }" />
        </div>
        <div class="pm-rows">
          <div class="pm-row">
            <span class="pm-key is-mech">机械能（可用）</span
            ><span class="pm-val">{{ eMech.toFixed(1) }} J</span>
          </div>
          <div class="pm-row">
            <span class="pm-key is-work">已对外做功</span
            ><span class="pm-val">{{ wOut.toFixed(1) }} J</span>
          </div>
          <div class="pm-row">
            <span class="pm-key is-heat">摩擦产生的内能</span
            ><span class="pm-val">{{ qHeat.toFixed(1) }} J</span>
          </div>
        </div>
        <div class="pm-total">三者之和 <span class="pm-val">{{ total.toFixed(1) }} J</span></div>
      </div>
    </div>
    <div class="pm-controls" @click.stop>
      <div class="pm-slider">
        <span class="pm-slider-label">对外做功占比 <Latex tex="\eta" /></span>
        <CourseSlider
          v-model="eta"
          layout="bare"
          :min="0.2"
          :max="0.9"
          :step="0.1"
          aria-label="对外做功占比"
        />
        <span class="pm-slider-value">{{ (eta * 100).toFixed(0) }}%</span>
      </div>
      <div class="pm-btns">
        <button class="pm-btn" type="button" :disabled="stops" @click.stop="stepOnce">
          {{ stops ? "轮子已停" : "转一步（耗 10 J）" }}
        </button>
        <button class="pm-btn is-ghost" type="button" @click.stop="reset">重置</button>
      </div>
    </div>
    <div class="pm-status">
      {{
        stops
          ? "机械能耗尽，轮子停下：没有能量输入，就不可能永远对外做功。"
          : "初始机械能 100 J，没有燃料、没有电源输入。"
      }}
    </div>
  </div>
</template>
