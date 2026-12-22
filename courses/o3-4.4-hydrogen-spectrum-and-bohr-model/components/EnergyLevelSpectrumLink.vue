<!-- 4.4 P10：能级跃迁与巴耳末系谱线联动——初态只显示能级与谱线；点击一条谱线，才画出对应的 n→2 跃迁箭头并给出读数（真实公式计算） -->
<script setup lang="ts">
import { computed, ref } from "vue";

/** 里德伯常量，单位 m⁻¹ */
const RYDBERG = 1.097e7;

/** 氢原子各能级：y 为示意阶梯的纵坐标，e 为能量（eV） */
const LEVELS = [
  { n: 1, y: 252, e: -13.6 },
  { n: 2, y: 132, e: -3.4 },
  { n: 3, y: 108, e: -1.51 },
  { n: 4, y: 88, e: -0.85 },
  { n: 5, y: 72, e: -0.54 },
  { n: 6, y: 58, e: -0.38 },
];

/** 谱带横向映射：400–700 nm → x 540–840 */
const X_MIN = 540;
const X_MAX = 840;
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

/** 四条可见谱线：n → 2 的跃迁 */
const LINES = [
  spectralLine(3, "Hα", "var(--c-danger)"),
  spectralLine(4, "Hβ", "var(--c-physics)"),
  spectralLine(5, "Hγ", "var(--c-accent-2)"),
  spectralLine(6, "Hδ", "var(--c-hint-important)"),
];

/** 可见光谱带下的波长刻度（nm） */
const TICKS = [400, 500, 600, 700];

/** 四条跃迁箭头分四车道，避免重叠 */
const LANES: Record<number, number> = { 3: 100, 4: 168, 5: 236, 6: 304 };

/** 0 表示尚未选中任何谱线：初态不画跃迁箭头，不泄露答案 */
const selected = ref(0);

/** 当前选中的谱线 */
const current = computed(() => LINES.find((line) => line.n === selected.value));

/** 能级的纵坐标 */
const levelY = (n: number): number => LEVELS.find((level) => level.n === n)?.y ?? 0;

/** 能级短横的颜色：选中谱线后点亮它的初态能级与终态 n=2 */
const barFill = (n: number): string => {
  if (!current.value) return "var(--c-text-dim)";
  if (n === selected.value) return current.value.color;
  if (n === 2) return "var(--c-accent)";

  return "var(--c-text-dim)";
};

/** 能级短横的不透明度 */
const barOpacity = (n: number): number => {
  if (!current.value) return 0.55;

  return n === selected.value || n === 2 ? 1 : 0.42;
};

/** 当前选中能级的文字颜色 */
const labelFill = (n: number): string => {
  if (!current.value) return "var(--c-text-dim)";
  if (n === selected.value) return current.value.color;
  if (n === 2) return "var(--c-accent)";

  return "var(--c-text-dim)";
};
</script>

<template>
  <div class="hs-link">
    <svg viewBox="0 0 880 272" width="100%" xmlns="http://www.w3.org/2000/svg">
      <text x="60" y="34" font-size="14" fill="var(--c-text-dim)">激发态</text>
      <text x="60" y="266" font-size="14" fill="var(--c-text-dim)">基态</text>
      <text
        v-if="!current"
        x="262"
        y="34"
        text-anchor="middle"
        font-size="14"
        fill="var(--c-text-mute)"
      >
        点击谱线，查看对应的跃迁
      </text>
      <rect
        x="540"
        y="48"
        width="300"
        height="158"
        rx="4"
        fill="var(--c-bg-soft)"
        stroke="var(--c-border)"
      />
      <g v-for="level in LEVELS" :key="level.n">
        <rect
          x="60"
          :y="level.y - 1.4"
          width="352"
          :height="level.n === selected || (current && level.n === 2) ? 3 : 2"
          rx="1.4"
          :fill="barFill(level.n)"
          :opacity="barOpacity(level.n)"
        />
        <text
          x="424"
          :y="level.y + 5"
          font-family="KaTeX_Main"
          font-size="15"
          :fill="labelFill(level.n)"
          :opacity="current ? 1 : 0.75"
        >
          n = {{ level.n }}
        </text>
        <text
          x="472"
          :y="level.y + 5"
          font-family="KaTeX_Main"
          font-size="13.5"
          :fill="labelFill(level.n)"
          opacity="0.82"
        >
          {{ level.e.toFixed(2).replace("-", "−") }} eV
        </text>
      </g>
      <g
        v-for="line in LINES"
        :key="line.n"
        style="cursor: pointer"
        role="button"
        :aria-label="`查看 ${line.name} 的跃迁`"
        @click="selected = line.n"
      >
        <rect :x="line.x - 11" y="46" width="22" height="166" fill="transparent" />
        <text
          :x="line.x + (line.n === 3 ? -5 : line.n === 5 ? 5 : 0)"
          y="38"
          :text-anchor="line.n === 3 ? 'end' : line.n === 5 ? 'start' : 'middle'"
          font-size="15"
          font-weight="700"
          :fill="line.color"
          :opacity="line.n === selected ? 1 : 0.82"
        >
          {{ line.name }}
        </text>
        <rect
          :x="line.x - (line.n === selected ? 9 : 6)"
          y="52"
          :width="line.n === selected ? 18 : 12"
          height="148"
          :fill="line.color"
          :opacity="line.n === selected ? 0.22 : 0.1"
        />
        <rect
          :x="line.x - (line.n === selected ? 2.25 : 1.5)"
          y="52"
          :width="line.n === selected ? 4.5 : 3"
          height="148"
          :fill="line.color"
          :opacity="line.n === selected ? 1 : 0.62"
        />
      </g>
      <g v-if="current">
        <circle :cx="LANES[current.n]" :cy="levelY(current.n) + 2" r="4" :fill="current.color" />
        <CourseArrow
          :from="{ x: LANES[current.n], y: levelY(current.n) + 6 }"
          :to="{ x: LANES[current.n], y: 126 }"
          :stroke="current.color"
          :stroke-width="3.2"
          :head-size="10"
        />
      </g>
      <g v-for="tick in TICKS" :key="tick">
        <line
          :x1="xOf(tick)"
          y1="206"
          :x2="xOf(tick)"
          y2="214"
          stroke="var(--c-border)"
          stroke-width="1"
        />
        <text
          :x="xOf(tick)"
          y="232"
          :text-anchor="tick === 400 ? 'start' : tick === 700 ? 'end' : 'middle'"
          font-family="KaTeX_Main"
          font-size="13.5"
          fill="var(--c-text-dim)"
        >
          {{ tick }} nm
        </text>
      </g>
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
