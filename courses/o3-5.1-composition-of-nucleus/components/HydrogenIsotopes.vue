<!-- 5.1 P13 同位素：氕 / 氘 / 氚三档切换；质子数恒为 1，中子数 0/1/2，质量数与核符号由选择实时计算 -->
<script setup lang="ts">
import { computed, ref, useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

interface Isotope {
  /** 中文名称 */
  name: string;
  /** 中子数 */
  neutrons: number;
}

/** 氢的三种同位素：质子数同为 1，中子数依次为 0、1、2 */
const ISOTOPES: Isotope[] = [
  { name: "氕", neutrons: 0 },
  { name: "氘", neutrons: 1 },
  { name: "氚", neutrons: 2 },
];

/** 当前选中的同位素：初态为氕 */
const selected = ref(0);

/** 当前同位素 */
const current = computed((): Isotope => ISOTOPES[selected.value]);

/** 中子数 */
const neutronCount = computed((): number => current.value.neutrons);

/** 质量数 A = 质子数 Z + 中子数 N，这里 Z = 1 */
const massNumber = computed((): number => 1 + neutronCount.value);

/** 核符号 */
const symbol = computed((): string => String.raw`{}^{${massNumber.value}}_{1}\mathrm{H}`);

/** 质子圆心：无中子时居中；有中子时向左让出位置 */
const protonCenter = computed((): { x: number; y: number } =>
  neutronCount.value === 0 ? { x: 160, y: 124 } : { x: 132, y: 124 },
);

/** 中子位置：最多放两个，与质子相切并上下对称 */
const NEUTRON_SLOTS = [
  { x: 194, y: 96 },
  { x: 194, y: 152 },
] as const;
</script>

<template>
  <div class="iso">
    <div class="iso-tabs" role="tablist" aria-label="选择氢的同位素">
      <button
        v-for="(item, index) in ISOTOPES"
        :key="item.name"
        type="button"
        role="tab"
        class="iso-tab"
        :class="{ 'iso-tab-active': selected === index }"
        :aria-selected="selected === index"
        @click="selected = index"
      >
        {{ item.name }}
      </button>
    </div>
    <div class="iso-figure">
      <svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient :id="`${uid}-proton`" cx="0.35" cy="0.28" r="0.82">
            <stop offset="0" stop-color="#fecaca" />
            <stop offset="0.5" stop-color="#f87171" />
            <stop offset="1" stop-color="#991b1b" />
          </radialGradient>
          <radialGradient :id="`${uid}-neutron`" cx="0.35" cy="0.28" r="0.82">
            <stop offset="0" stop-color="#a5f3fc" />
            <stop offset="0.5" stop-color="#22d3ee" />
            <stop offset="1" stop-color="#0e7490" />
          </radialGradient>
          <radialGradient :id="`${uid}-halo`">
            <stop offset="0" stop-color="#e2a846" stop-opacity="0.2" />
            <stop offset="0.62" stop-color="#e2a846" stop-opacity="0.08" />
            <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="124" r="96" :fill="paint('halo')" />
        <circle
          :cx="protonCenter.x"
          :cy="protonCenter.y"
          r="38"
          :fill="paint('proton')"
          stroke="var(--c-bg)"
          stroke-width="3"
          style="
            transition:
              cx 0.28s ease,
              cy 0.28s ease;
          "
        />
        <text
          :x="protonCenter.x"
          :y="protonCenter.y + 10"
          text-anchor="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="32"
          fill="var(--c-bg)"
          style="
            transition:
              x 0.28s ease,
              y 0.28s ease;
          "
        >
          p
        </text>
        <g v-for="slot in NEUTRON_SLOTS.slice(0, neutronCount)" :key="slot.x + '-' + slot.y">
          <circle
            :cx="slot.x"
            :cy="slot.y"
            r="30"
            :fill="paint('neutron')"
            stroke="var(--c-bg)"
            stroke-width="3"
          />
          <text
            :x="slot.x"
            :y="slot.y + 9"
            text-anchor="middle"
            font-family="KaTeX_Math"
            font-style="italic"
            font-size="26"
            fill="var(--c-bg)"
          >
            n
          </text>
        </g>
      </svg>
    </div>
    <div class="iso-readout">
      <div class="iso-counts">
        <div class="iso-cell">
          <span class="mini-note">质子数</span>
          <span class="iso-cell-v"><Latex tex="Z = 1" /></span>
        </div>
        <div class="iso-cell">
          <span class="mini-note">中子数</span>
          <span class="iso-cell-v">{{ neutronCount }}</span>
        </div>
        <div class="iso-cell">
          <span class="mini-note">质量数</span>
          <span class="iso-cell-v"><Latex :tex="'A = ' + massNumber" /></span>
        </div>
      </div>
      <div class="iso-id">
        <span class="iso-name">{{ current.name }}</span>
        <span class="iso-symbol"><Latex :tex="symbol" /></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.iso {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  width: 100%;
}

.iso-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.4rem;

  padding: 0.28rem;
  border: 1px solid var(--c-border);
  border-radius: 999px;

  background: var(--c-surface);
}

.iso-tab {
  padding: 0.3rem 0.5rem;
  border: 0;
  border-radius: 999px;

  background: transparent;
  color: var(--c-text-dim);

  font: inherit;
  font-weight: 700;
  font-size: 1rem;
  line-height: 1.25;

  cursor: pointer;

  appearance: none;

  transition:
    background-color 0.18s ease,
    color 0.18s ease;
}

.iso-tab:hover {
  color: var(--c-text);
}

.iso-tab:focus-visible {
  outline: 2px solid var(--c-accent);
  outline-offset: 2px;
}

.iso-tab-active {
  background: var(--c-accent);
  color: var(--c-bg);
}

.iso-figure {
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
}

.iso-figure svg {
  display: block;
  width: 100%;
  height: auto;
}

.iso-figure circle,
.iso-figure text {
  transition-timing-function: ease;
}

.iso-readout {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  padding-top: 0.5rem;
  border-top: 1px solid var(--c-border);
}

.iso-counts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
}

.iso-cell {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;

  padding: 0.3rem 0.7rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);

  background: var(--c-surface);
}

.iso-cell-v {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1.35;
}

.iso-id {
  display: flex;
  gap: 0.6rem;
  align-items: baseline;
  justify-content: center;
}

.iso-name {
  font-weight: 700;
  font-size: 1.35rem;
  line-height: 1.25;
}

.iso-symbol {
  color: var(--c-accent);
  font-size: 1.6rem;
  line-height: 1.25;
}
</style>
