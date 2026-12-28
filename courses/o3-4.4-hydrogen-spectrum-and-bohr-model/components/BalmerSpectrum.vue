<!-- 4.4 P4：氢原子可见光区四条谱线——初态不选中任何一条；点击谱线才显示对应跃迁、能量差与波长（由巴耳末公式真实计算） -->
<script setup lang="ts">
import { computed, ref, useId } from "vue";

const uid = useId().replaceAll(":", "");
const paint = (name: string): string => `url(#${uid}-${name})`;

/** 里德伯常量，单位 m⁻¹ */
const RYDBERG = 1.097e7;

/** 可见光波长范围与谱带横向映射：400–700 nm → x 30–870 */
const X_MIN = 30;
const X_MAX = 870;
const LAMBDA_MIN = 400;
const LAMBDA_MAX = 700;

/** 由巴耳末公式算波长，单位 nm */
const wavelength = (n: number): number => 1e9 / (RYDBERG * (1 / 4 - 1 / n ** 2));

/** 波长 → 谱带横坐标 */
const xOf = (lambda: number): number =>
  X_MIN + ((lambda - LAMBDA_MIN) / (LAMBDA_MAX - LAMBDA_MIN)) * (X_MAX - X_MIN);

/** 生成一条谱线的绘图与读数数据 */
const spectralLine = (
  n: number,
  name: string,
  color: string,
): { n: number; name: string; color: string; lambda: number; x: number; deltaE: number } => {
  const lambda = wavelength(n);

  return { n, name, color, lambda, x: xOf(lambda), deltaE: 1240 / lambda };
};

/** 四条可见谱线：n → 2 的跃迁，颜色与谱线实际颜色近似对应 */
const LINES = [
  spectralLine(3, "Hα", "var(--c-danger)"),
  spectralLine(4, "Hβ", "var(--c-physics)"),
  spectralLine(5, "Hγ", "var(--c-accent-2)"),
  spectralLine(6, "Hδ", "var(--c-hint-important)"),
];

/** 0 表示尚未选中任何谱线：初态不提前露出答案 */
const selected = ref(0);

/** 当前选中的谱线；未选中时为 undefined */
const current = computed(() => LINES.find((line) => line.n === selected.value));

/** 点击谱线：可重复点击切换到另一条 */
const pick = (n: number): void => {
  selected.value = n;
};
</script>

<template>
  <div class="hs-spectrum">
    <svg viewBox="0 0 900 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter :id="`${uid}-aura`" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter :id="`${uid}-soft`" x="-90%" y="-90%" width="280%" height="280%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <linearGradient :id="`${uid}-band`" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#8b5cf6" stop-opacity="0.06" />
          <stop offset="0.3" stop-color="#3b82f6" stop-opacity="0.05" />
          <stop offset="0.55" stop-color="#22c55e" stop-opacity="0.05" />
          <stop offset="0.8" stop-color="#eab308" stop-opacity="0.05" />
          <stop offset="1" stop-color="#ef4444" stop-opacity="0.06" />
        </linearGradient>
      </defs>
      <rect
        x="30"
        y="64"
        width="840"
        height="52"
        rx="6"
        fill="var(--c-bg-soft)"
        stroke="var(--c-border)"
      />
      <rect x="32" y="66" width="836" height="48" rx="5" :fill="paint('band')" />
      <text
        v-if="!current"
        x="480"
        y="48"
        text-anchor="middle"
        font-size="14"
        fill="var(--c-text-mute)"
      >
        点击谱带中的一条亮线
      </text>
      <g
        v-for="line in LINES"
        :key="line.n"
        style="cursor: pointer"
        role="button"
        :aria-label="`查看 ${line.name} 的数据`"
        @click="pick(line.n)"
      >
        <rect :x="line.x - 24" y="52" width="48" height="84" fill="transparent" />
        <text
          :x="line.x"
          y="44"
          text-anchor="middle"
          font-size="16"
          font-weight="700"
          :fill="line.color"
          :opacity="line.n === selected ? 1 : 0.78"
        >
          {{ line.name }}
        </text>
        <rect
          v-if="line.n === selected"
          :x="line.x - 24"
          y="58"
          width="48"
          height="64"
          rx="22"
          :fill="line.color"
          opacity="0.3"
          :filter="paint('aura')"
        >
          <animate
            attributeName="opacity"
            values="0.24;0.42;0.24"
            dur="2.8s"
            repeatCount="indefinite"
          />
        </rect>
        <rect
          :x="line.x - (line.n === selected ? 9 : 5.5)"
          y="68"
          :width="line.n === selected ? 18 : 11"
          height="44"
          rx="8"
          :fill="line.color"
          :opacity="line.n === selected ? 0.24 : 0.1"
          :filter="line.n === selected ? paint('soft') : undefined"
        />
        <rect
          :x="line.x - (line.n === selected ? 2.25 : 1.5)"
          y="68"
          :width="line.n === selected ? 4.5 : 3"
          height="44"
          rx="2"
          :fill="line.color"
          :opacity="line.n === selected ? 1 : 0.62"
        />
      </g>
      <g v-if="current">
        <rect
          :x="current.x - 46"
          y="128"
          width="92"
          height="28"
          rx="14"
          :fill="current.color"
          opacity="0.18"
        />
        <text
          :x="current.x"
          y="147.5"
          text-anchor="middle"
          font-family="KaTeX_Main"
          font-size="14"
          font-weight="700"
          :fill="current.color"
        >
          {{ Math.round(current.lambda) }} nm
        </text>
      </g>
      <line x1="30" y1="168" x2="870" y2="168" stroke="var(--c-border)" stroke-width="1" />
      <line x1="30" y1="164" x2="30" y2="172" stroke="var(--c-border)" stroke-width="1" />
      <line x1="310" y1="164" x2="310" y2="172" stroke="var(--c-border)" stroke-width="1" />
      <line x1="590" y1="164" x2="590" y2="172" stroke="var(--c-border)" stroke-width="1" />
      <line x1="870" y1="164" x2="870" y2="172" stroke="var(--c-border)" stroke-width="1" />
      <text
        x="30"
        y="192"
        text-anchor="start"
        font-family="KaTeX_Main"
        font-size="14"
        fill="var(--c-text-dim)"
      >
        400 nm
      </text>
      <text
        x="310"
        y="192"
        text-anchor="middle"
        font-family="KaTeX_Main"
        font-size="14"
        fill="var(--c-text-dim)"
      >
        500 nm
      </text>
      <text
        x="590"
        y="192"
        text-anchor="middle"
        font-family="KaTeX_Main"
        font-size="14"
        fill="var(--c-text-dim)"
      >
        600 nm
      </text>
      <text
        x="870"
        y="192"
        text-anchor="end"
        font-family="KaTeX_Main"
        font-size="14"
        fill="var(--c-text-dim)"
      >
        700 nm
      </text>
    </svg>
    <div class="hs-readout">
      <div class="hs-cell">
        <span class="mini-note">谱线</span>
        <span class="hs-cell-v">{{ current ? current.name : "—" }}</span>
      </div>
      <div class="hs-cell">
        <span class="mini-note">跃迁</span>
        <span class="hs-cell-v">{{ current ? `n = ${current.n} → 2` : "—" }}</span>
      </div>
      <div class="hs-cell">
        <span class="mini-note">能量差</span>
        <span class="hs-cell-v">{{ current ? `${current.deltaE.toFixed(2)} eV` : "—" }}</span>
      </div>
      <div class="hs-cell">
        <span class="mini-note">波长</span>
        <span class="hs-cell-v">{{ current ? `${Math.round(current.lambda)} nm` : "—" }}</span>
      </div>
    </div>
  </div>
</template>
