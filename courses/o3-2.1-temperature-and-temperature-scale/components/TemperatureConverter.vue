<script setup lang="ts">
import { computed, ref } from "vue";

const t = ref(20);
const T = computed<number>(() => t.value + 273.15);
const mercTop = computed<number>(() => 300 - ((t.value + 50) / 150) * 228);
const ticks = [-50, 0, 50, 100].map((v): { v: number; y: number } => ({
  v,
  y: 300 - ((v + 50) / 150) * 228,
}));
</script>

<template>
  <div class="temp-converter">
    <div class="temp-thermo">
      <svg viewBox="0 0 300 344" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <text
          x="88"
          y="26"
          text-anchor="middle"
          font-family="KaTeX_Main"
          font-size="16"
          fill="var(--c-text-dim)"
        >
          K
        </text>
        <text
          x="216"
          y="26"
          text-anchor="middle"
          font-family="KaTeX_Main"
          font-size="16"
          fill="var(--c-text-dim)"
        >
          °C
        </text>
        <rect
          x="132"
          y="42"
          width="36"
          height="262"
          rx="18"
          fill="var(--c-surface)"
          stroke="var(--c-text-dim)"
          stroke-width="1.6"
        />
        <circle
          cx="150"
          cy="311"
          r="25"
          fill="var(--c-surface)"
          stroke="var(--c-text-dim)"
          stroke-width="1.6"
        />
        <rect
          x="141"
          :y="mercTop"
          width="18"
          :height="Math.max(0, 301 - mercTop)"
          rx="9"
          fill="var(--c-danger)"
        />
        <circle cx="150" cy="311" r="18" fill="var(--c-danger)" />
        <g v-for="tick in ticks" :key="tick.v">
          <line
            x1="168"
            :y1="tick.y"
            x2="183"
            :y2="tick.y"
            :stroke="tick.v === 0 ? 'var(--c-accent)' : 'var(--c-text-dim)'"
            stroke-width="1.3"
          />
          <line
            x1="132"
            :y1="tick.y"
            x2="117"
            :y2="tick.y"
            :stroke="tick.v === 0 ? 'var(--c-accent)' : 'var(--c-text-dim)'"
            stroke-width="1.3"
          />
          <text
            x="110"
            :y="tick.y + 5"
            text-anchor="end"
            font-family="KaTeX_Main"
            font-size="14"
            :fill="tick.v === 0 ? 'var(--c-accent)' : 'var(--c-text-dim)'"
          >
            {{ (tick.v + 273.15).toFixed(2) }}
          </text>
          <text
            x="191"
            :y="tick.y + 5"
            font-family="KaTeX_Main"
            font-size="15"
            :fill="tick.v === 0 ? 'var(--c-accent)' : 'var(--c-text-dim)'"
          >
            {{ tick.v }}
          </text>
        </g>
      </svg>
    </div>
    <div class="temp-conv-readout">
      <div class="temp-value-row">
        <span class="temp-value-label">摄氏温度</span>
        <span class="temp-value"
          ><Latex tex="t" /> = {{ t.toFixed(1) }}
          <span class="temp-unit"><Latex tex="\text{°C}" /></span
        ></span>
      </div>
      <div class="temp-value-row">
        <span class="temp-value-label">热力学温度</span>
        <span class="temp-value"
          ><Latex tex="T" /> = {{ T.toFixed(2) }}
          <span class="temp-unit"><Latex tex="\text{K}" /></span
        ></span>
      </div>
      <CourseSlider
        v-model="t"
        :min="-50"
        :max="100"
        :step="0.5"
        label="摄氏温度"
        label-tex="t"
        accent="blue"
      />
      <div class="temp-conv-formula"><Latex tex="T = t + 273.15\ \text{K}" /></div>
    </div>
  </div>
</template>
