<script setup lang="ts">
/**
 * 第 8 页（中子减速）：中子 m 与静止靶核 M 弹性正碰。 取 M/m 为可调量，v'/v = (m-M)/(m+M)，E_k'/E_k =
 * ((m-M)/(m+M))^2，滑块实时改变剩余动能。
 */
import { computed, ref } from "vue";

const ratio = ref(12);
const ratioTex = computed(() => `\\frac{M}{m}=${ratio.value.toFixed(1)}`);
const signed = computed(() => (1 - ratio.value) / (1 + ratio.value));
const energy = computed(() => signed.value ** 2);
const vTex = computed(() => `\\frac{v'}{v}=${signed.value.toFixed(3)}`);
const eTex = computed(() => `\\frac{E_{\\text{k}}'}{E_{\\text{k}}}=${energy.value.toFixed(3)}`);
const barWidth = computed(() => `${(energy.value * 100).toFixed(1)}%`);
</script>

<template>
  <div class="o15-neutron">
    <div class="o15-neutron-left">
      <svg viewBox="0 0 520 142" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="nsl-neutron" cx="34%" cy="28%" r="80%">
            <stop offset="0" stop-color="#fff3c4" />
            <stop offset="0.42" stop-color="#eab348" />
            <stop offset="1" stop-color="#9c5a12" />
          </radialGradient>
          <radialGradient id="nsl-target" cx="34%" cy="28%" r="80%">
            <stop offset="0" stop-color="#d5f6ff" />
            <stop offset="0.42" stop-color="#62c9f2" />
            <stop offset="1" stop-color="#1e6f9e" />
          </radialGradient>
        </defs>
        <circle cx="76" cy="74" r="17" fill="url(#nsl-neutron)" />
        <ellipse
          cx="69"
          cy="67"
          rx="7"
          ry="4"
          fill="#fff"
          opacity="0.35"
          transform="rotate(-30 69 67)"
        />
        <text
          x="76"
          y="120"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="24"
          fill="var(--c-accent)"
          text-anchor="middle"
        >
          m
        </text>
        <text
          x="76"
          y="40"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="24"
          fill="var(--c-accent)"
          text-anchor="middle"
        >
          v
        </text>
        <CourseArrow
          :from="{ x: 112, y: 74 }"
          :to="{ x: 278, y: 74 }"
          stroke="var(--c-accent)"
          :stroke-width="3"
          :head-size="11"
        />
        <circle cx="350" cy="74" r="38" fill="url(#nsl-target)" />
        <ellipse
          cx="338"
          cy="60"
          rx="11"
          ry="6.5"
          fill="#fff"
          opacity="0.28"
          transform="rotate(-30 338 60)"
        />
        <text
          x="350"
          y="84"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="30"
          fill="#0f1425"
          text-anchor="middle"
        >
          M
        </text>
        <text x="350" y="28" font-size="21" fill="var(--c-text-dim)" text-anchor="middle">
          静止
        </text>
      </svg>
      <div class="o15-neutron-meter">
        <span class="o15-meter-label">中子剩余动能</span>
        <div class="o15-meter-track">
          <div class="o15-meter-fill" :style="{ width: barWidth }" />
        </div>
        <span class="o15-meter-num"><Latex :tex="eTex" /></span>
      </div>
    </div>
    <div class="o15-neutron-right">
      <div class="o15-neutron-ratio"><Latex :tex="ratioTex" /></div>
      <CourseSlider
        v-model="ratio"
        :min="1"
        :max="40"
        :step="0.5"
        layout="bare"
        aria-label="靶核质量与中子质量之比"
      />
      <div class="o15-neutron-read"><Latex :tex="vTex" /></div>
    </div>
  </div>
</template>
