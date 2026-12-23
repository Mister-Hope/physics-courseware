<script setup lang="ts">
/** 第 8 页：转速计。五根钢片的固有频率为 25–45 Hz；机器每转一周给钢片一次驱动力， f驱=n/60。各钢片按同一受迫振动模型求振幅，振幅最大者即最接近共振的钢片。 */
import { computed, ref, useId } from "vue";

const FREQS = [25, 30, 35, 40, 45];
const HEIGHTS = [132, 120, 108, 96, 84];
const XS = [98, 190, 282, 374, 466];
const ZETA = 0.09;
const rpm = ref(1800);
const uid = useId();

const driveFreq = computed(() => rpm.value / 60);
const amplitudes = computed(() =>
  FREQS.map(
    (f) => 1 / Math.hypot(1 - (driveFreq.value / f) ** 2, 2 * ZETA * (driveFreq.value / f)),
  ),
);
const maxAmp = computed(() => Math.max(...amplitudes.value));
const relAmps = computed(() => amplitudes.value.map((a) => a / maxAmp.value));
const hotIndex = computed(() => relAmps.value.indexOf(maxAmp.value / maxAmp.value));
const hotFreq = computed(() => FREQS[hotIndex.value]);

const rpmTex = computed(() => `n=${rpm.value.toFixed(0)}\\ \\text{r/min}`);
const freqTex = computed(
  () => `f_{\\text{驱}}=\\dfrac{n}{60}=${driveFreq.value.toFixed(1)}\\ \\text{Hz}`,
);
const hotTex = computed(() => `${hotFreq.value}\\ \\text{Hz}`);
</script>

<template>
  <div class="o126-tach">
    <div class="figure o126-tach-figure">
      <svg viewBox="0 0 560 256" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient :id="`tc26-${uid}-base`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#5d6b80" />
            <stop offset="0.5" stop-color="#374256" />
            <stop offset="1" stop-color="#1c2432" />
          </linearGradient>
          <linearGradient :id="`tc26-${uid}-steel`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#cbd5e1" />
            <stop offset="0.55" stop-color="#64748b" />
            <stop offset="1" stop-color="#3f4a5c" />
          </linearGradient>
          <linearGradient :id="`tc26-${uid}-gold`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fff3c4" />
            <stop offset="0.35" stop-color="#f7c968" />
            <stop offset="1" stop-color="#b4782a" />
          </linearGradient>
        </defs>
        <rect
          x="48"
          y="188"
          width="468"
          height="14"
          rx="7"
          :fill="`url(#tc26-${uid}-base)`"
          stroke="var(--c-text-dim)"
          stroke-width="1.6"
          opacity="0.9"
        />
        <line x1="54" y1="192" x2="510" y2="192" stroke="#fff" stroke-width="1" opacity="0.16" />
        <template v-for="(f, i) in FREQS" :key="f">
          <line
            v-if="i === hotIndex"
            :x1="XS[i]"
            y1="192"
            :x2="XS[i]"
            :y2="192 - HEIGHTS[i]"
            stroke="var(--c-accent)"
            stroke-width="22"
            stroke-linecap="round"
            opacity="0.12"
          />
          <rect
            :x="XS[i] - (i === hotIndex ? 4.5 : 3.5)"
            :y="192 - HEIGHTS[i]"
            :width="i === hotIndex ? 9 : 7"
            :height="HEIGHTS[i] + 4"
            :rx="i === hotIndex ? 4.5 : 3.5"
            :fill="i === hotIndex ? `url(#tc26-${uid}-gold)` : `url(#tc26-${uid}-steel)`"
            :opacity="i === hotIndex ? 1 : 0.5 + 0.4 * relAmps[i]"
          />
          <circle
            :cx="XS[i]"
            :cy="192 - HEIGHTS[i]"
            :r="i === hotIndex ? 6 : 4"
            :fill="i === hotIndex ? 'var(--c-accent)' : 'var(--c-text-dim)'"
          />
          <text
            :x="XS[i]"
            y="224"
            text-anchor="middle"
            font-size="22"
            :fill="i === hotIndex ? 'var(--c-accent)' : 'var(--c-text-dim)'"
          >
            {{ f }}<tspan font-size="16" dx="3">Hz</tspan>
          </text>
          <rect
            :x="XS[i] - 27"
            y="235"
            width="54"
            height="7"
            rx="3.5"
            fill="var(--c-text-dim)"
            opacity="0.18"
          />
          <rect
            :x="XS[i] - 27"
            y="235"
            :width="54 * relAmps[i]"
            height="7"
            rx="3.5"
            :fill="i === hotIndex ? 'var(--c-accent)' : 'var(--c-text-dim)'"
            :opacity="i === hotIndex ? 1 : 0.65"
          />
          <text
            v-if="i === hotIndex"
            :x="XS[i]"
            y="30"
            text-anchor="middle"
            font-size="20"
            fill="var(--c-accent)"
          >
            振幅最大
          </text>
        </template>
        <text x="18" y="243" font-size="17" fill="var(--c-text-dim)">振幅</text>
      </svg>
    </div>
    <aside class="o126-tach-side">
      <div class="o126-run-label">机器转速</div>
      <div class="o126-tach-n"><Latex :tex="rpmTex" /></div>
      <CourseSlider
        v-model="rpm"
        :min="900"
        :max="2700"
        :step="30"
        layout="bare"
        aria-label="机器转速"
      />
      <div class="o126-tach-freq"><Latex :tex="freqTex" /></div>
      <div class="o126-tach-hot">振幅最大钢片：<Latex :tex="hotTex" /></div>
    </aside>
  </div>
</template>
