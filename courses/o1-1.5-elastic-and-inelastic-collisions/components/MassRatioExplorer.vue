<script setup lang="ts">
/**
 * 第 7 页（质量比对碰后速度的影响）：m1 以 v1 撞静止的 m2，弹性正碰。 k = m2/m1，v1' = (1-k)/(1+k) v1，v2' = 2/(1+k) v1；滑块改变
 * k，箭头长度与读数实时更新。
 */
import { computed, ref } from "vue";

const k = ref(1);
const ZERO_X = 300;
const SCALE = 140;

const v1 = computed(() => (1 - k.value) / (1 + k.value));
const v2 = computed(() => 2 / (1 + k.value));

const ticks = [0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4, 1.6, 1.8];

const fmt = (value: number): string => (Math.abs(value) < 0.005 ? "0" : value.toFixed(2));

const rows = computed(() => [
  {
    key: "v1",
    y: 76,
    v: v1.value,
    color: "var(--c-accent)",
    sub: "1",
    lx: ZERO_X + v1.value * SCALE + (v1.value >= 0 ? 12 : -12),
    anchor: v1.value >= 0 ? "start" : "end",
  },
  {
    key: "v2",
    y: 174,
    v: v2.value,
    color: "var(--c-physics)",
    sub: "2",
    lx: ZERO_X + v2.value * SCALE + 12,
    anchor: "start",
  },
]);

const kTex = computed(() => `k=\\frac{m_2}{m_1}=${k.value.toFixed(1)}`);
const v1Tex = computed(() => `v_1'=${fmt(v1.value)}\\,v_1`);
const v2Tex = computed(() => `v_2'=${fmt(v2.value)}\\,v_1`);
</script>

<template>
  <div class="o15-ratio">
    <div class="figure o15-ratio-figure">
      <svg viewBox="0 0 760 240" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="mre-a" cx="34%" cy="28%" r="80%">
            <stop offset="0" stop-color="#fff3c4" />
            <stop offset="0.42" stop-color="#eab348" />
            <stop offset="1" stop-color="#9c5a12" />
          </radialGradient>
          <radialGradient id="mre-b" cx="34%" cy="28%" r="80%">
            <stop offset="0" stop-color="#d5f6ff" />
            <stop offset="0.42" stop-color="#62c9f2" />
            <stop offset="1" stop-color="#1e6f9e" />
          </radialGradient>
        </defs>
        <line
          :x1="ZERO_X"
          y1="18"
          :x2="ZERO_X"
          y2="222"
          stroke="var(--c-text-dim)"
          stroke-width="1.4"
          stroke-dasharray="5 7"
          opacity="0.4"
        />
        <text :x="ZERO_X" y="234" font-size="20" fill="var(--c-text-dim)" text-anchor="middle">
          0
        </text>

        <g stroke="var(--c-border)" stroke-width="1" opacity="0.7">
          <line
            v-for="row in rows"
            :key="`base-${row.key}`"
            x1="28"
            :x2="748"
            :y1="row.y"
            :y2="row.y"
          />
        </g>
        <g stroke="var(--c-text-mute)" stroke-width="1.5" opacity="0.35">
          <template v-for="row in rows" :key="`tick-${row.key}`">
            <line
              v-for="n in ticks"
              :key="`p-${row.key}-${n}`"
              :x1="ZERO_X + n * SCALE"
              :x2="ZERO_X + n * SCALE"
              :y1="row.y - 5"
              :y2="row.y + 5"
            />
            <line
              v-for="n in ticks"
              :key="`n-${row.key}-${n}`"
              :x1="ZERO_X - n * SCALE"
              :x2="ZERO_X - n * SCALE"
              :y1="row.y - 5"
              :y2="row.y + 5"
            />
          </template>
        </g>

        <template v-for="row in rows" :key="row.key">
          <circle
            cx="38"
            :cy="row.y"
            r="12"
            :fill="row.key === 'v1' ? 'url(#mre-a)' : 'url(#mre-b)'"
          />
          <circle cx="34" :cy="row.y - 4" r="4" fill="#fff" opacity="0.32" />
          <text x="62" :y="row.y + 8" font-size="22" fill="var(--c-text-dim)">
            {{ row.key === "v1" ? "A" : "B" }}
          </text>
          <template v-if="Math.abs(row.v) >= 0.005">
            <CourseArrow
              :from="{ x: ZERO_X, y: row.y }"
              :to="{ x: ZERO_X + row.v * SCALE, y: row.y }"
              :stroke="row.color"
              :stroke-width="4"
              :head-size="13"
            />
            <text
              :x="row.lx"
              :y="row.y - 15"
              font-family="KaTeX_Math"
              font-style="italic"
              font-size="26"
              :fill="row.color"
              :text-anchor="row.anchor"
            >
              v′<tspan font-size="16" dy="6">{{ row.sub }}</tspan>
            </text>
          </template>
          <template v-else>
            <circle :cx="ZERO_X" :cy="row.y" r="5" :fill="row.color" />
            <text
              :x="ZERO_X + 14"
              :y="row.y - 10"
              font-family="KaTeX_Math"
              font-style="italic"
              font-size="24"
              :fill="row.color"
            >
              v′<tspan font-size="15" dy="6">{{ row.sub }}</tspan>
            </text>
          </template>
        </template>
      </svg>
    </div>

    <div class="o15-ratio-panel">
      <div class="o15-ratio-k"><Latex :tex="kTex" /></div>
      <CourseSlider
        v-model="k"
        :min="0.1"
        :max="5"
        :step="0.1"
        layout="bare"
        aria-label="质量比 m2 / m1"
      />
      <div class="o15-ratio-read"><Latex :tex="v1Tex" /></div>
      <div class="o15-ratio-read o15-ratio-read--b"><Latex :tex="v2Tex" /></div>
    </div>
  </div>
</template>
