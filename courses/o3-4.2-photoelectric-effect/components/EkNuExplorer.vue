<!-- 4.2 P14：Ek–ν 图——选金属、调频率，按 Ek=hν−W0 真算并逐击画出直线、截距与对比线 -->
<script setup lang="ts">
import { computed, ref } from "vue";

import type { Curve } from "../../../workspace/shared/components/coord-types";
import type { PointLabel } from "../../../workspace/shared/components/label-text";

const { step = 0 } = defineProps<{ step?: number }>();

/**
 * 每 1×10^14 Hz 光子的能量（eV）：h × 10^14 / e。 h = 6.62607015e-34 J·s、e = 1.602176634e-19 C → h/e =
 * 4.135667696×10^-15 eV·s（= V·s） → H_E_14 = 0.41356677 eV / (10^14 Hz)，也是 Ek–ν、Uc–ν 图线的斜率。
 */
const H_E_14 = 0.41356677;
const X_MAX = 16;
const LINE_END = 15.4;

const materials = [
  { name: "钠", w0: 2.29 },
  { name: "钾", w0: 2.25 },
  { name: "钨", w0: 4.54 },
].map(({ name, w0 }) => ({ name, w0, nuC: w0 / H_E_14 }));

type Material = (typeof materials)[number];

const material = ref("钠");
const freq = ref(8);

const current = computed<Material>(
  () => materials.find((m) => m.name === material.value) ?? materials[0],
);
const contrast = computed<Material>(() =>
  current.value.name === "钨" ? materials[0] : materials[2],
);

const canEmit = computed<boolean>(() => freq.value >= current.value.nuC);
const ek = computed<number>(() => H_E_14 * Math.max(0, freq.value - current.value.nuC));
const uc = computed<number>(() => ek.value);

const linePoints = (m: Material): { x: number; y: number }[] => [
  { x: m.nuC, y: 0 },
  { x: LINE_END, y: H_E_14 * (LINE_END - m.nuC) },
];

const curves = computed(() => {
  const out: Curve[] = [];
  if (step >= 3) {
    out.push({
      points: linePoints(contrast.value),
      color: "var(--c-text-dim)",
      width: 1.8,
      dashed: true,
      opacity: 0.55,
    });
  }
  if (step >= 1) {
    if (canEmit.value) {
      out.push(
        {
          points: [
            { x: freq.value, y: 0 },
            { x: freq.value, y: ek.value },
          ],
          color: "var(--c-accent)",
          width: 1.1,
          dashed: true,
          opacity: 0.45,
        },
        {
          points: [
            { x: 0, y: ek.value },
            { x: freq.value, y: ek.value },
          ],
          color: "var(--c-accent)",
          width: 1.1,
          dashed: true,
          opacity: 0.45,
        },
      );
    }
    out.push({
      points: linePoints(current.value),
      color: "var(--c-accent)",
      width: 2.8,
    });
  }
  return out;
});

const labels = computed<PointLabel[]>(() => {
  const out: PointLabel[] = [];
  if (step >= 1) {
    out.push({
      x: current.value.nuC,
      y: 0,
      dot: 4,
      dotColor: "var(--c-accent)",
      tex: String.raw`\nu_{\text{c}}`,
      anchor: "top-left",
      dx: -4,
      dy: -8,
      size: 14,
    });
  }
  if (step >= 3) {
    out.push({
      x: contrast.value.nuC,
      y: 0,
      dot: 3,
      dotColor: "var(--c-text-dim)",
      tex: `\\text{${contrast.value.name}}`,
      anchor: "top-left",
      dx: -4,
      dy: -8,
      size: 13,
      color: "var(--c-text-dim)",
    });
  }
  if (canEmit.value) {
    out.push({
      x: freq.value,
      y: ek.value,
      dot: 4.5,
      dotColor: "var(--c-accent)",
      tex: `${ek.value.toFixed(2)}\\ \\text{eV}`,
      anchor: "top-left",
      dx: -6,
      dy: -4,
      size: 14,
      color: "var(--c-accent)",
      halo: true,
    });
  }
  return out;
});

const ekTex = computed<string>(() => `${ek.value.toFixed(2)}\\ \\text{eV}`);
const ucTex = computed<string>(() => `${uc.value.toFixed(2)}\\ \\text{V}`);
const nuCTex = computed<string>(
  () => `${current.value.nuC.toFixed(2)}\\ \\times 10^{14}\\ \\text{Hz}`,
);
</script>

<template>
  <div class="ek-explorer">
    <div class="ek-mat-row">
      <button
        v-for="m in materials"
        :key="m.name"
        type="button"
        :class="['ek-chip', { 'is-active': m.name === material }]"
        @click="material = m.name"
      >
        <span class="ek-chip-name">{{ m.name }}</span>
        <span class="ek-chip-w"><Latex :tex="`W_0=${m.w0.toFixed(2)}\\ \\text{eV}`" /></span>
      </button>
    </div>
    <div class="ek-chart">
      <CoordAxes
        :x-range="[0, X_MAX]"
        :y-range="[0, 5.2]"
        :x-axis="{ quantity: 'ν' }"
        :y-axis="{ quantity: 'E', sub: 'k', unit: 'eV' }"
        :ticks="{ x: [2, 4, 6, 8, 10, 12, 14], y: [1, 2, 3, 4, 5] }"
        :curves="curves"
        :labels="labels"
        :view="{ width: 500, height: 250 }"
      />
    </div>
    <div class="ek-meta">
      <span>横轴单位：<Latex tex="10^{14}\ \text{Hz}" /></span>
      <span class="ek-status" :class="canEmit ? 'is-on' : 'is-off'">
        {{ canEmit ? "能发生光电效应" : "不能发生光电效应" }}
      </span>
    </div>
    <CourseSlider
      v-model="freq"
      :min="3"
      :max="14"
      :step="0.1"
      label="频率"
      label-tex="\nu"
      label-width="4.2rem"
    >
      <template #value> {{ freq.toFixed(1) }}<Latex tex="\ \times 10^{14}\ \text{Hz}" /> </template>
    </CourseSlider>
    <div class="ek-readouts">
      <div class="ek-cell">
        <span class="ek-label">最大初动能</span>
        <span class="ek-val"><Latex :tex="ekTex" /></span>
      </div>
      <div class="ek-cell">
        <span class="ek-label">遏止电压</span>
        <span class="ek-val"><Latex :tex="ucTex" /></span>
      </div>
      <div class="ek-cell" :class="{ 'ek-hidden': step < 1 }">
        <span class="ek-label">截止频率</span>
        <span class="ek-val"><Latex :tex="nuCTex" /></span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ek-explorer {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
  width: 100%;
}

.ek-mat-row {
  display: flex;
  gap: 0.4rem;
  align-items: center;
}

.ek-chip {
  display: inline-flex;
  flex-shrink: 0;
  gap: 0.32rem;
  align-items: baseline;

  padding: 0.18rem 0.56rem;
  border: 1px solid rgb(148 163 184 / 35%);
  border-radius: 0.7rem;

  background: rgb(148 163 184 / 8%);
  color: var(--c-text-dim);

  font-size: 0.76rem;
  white-space: nowrap;

  transition: all 0.2s;
}

.ek-chip-name {
  font-weight: 700;
  font-size: 0.9rem;
}

.ek-chip-w {
  white-space: nowrap;
}

.ek-chip-w :deep(.katex) {
  font-size: 0.92em;
  white-space: nowrap;
}

.ek-chip.is-active {
  border-color: var(--c-accent);
  background: rgb(226 168 70 / 16%);
  color: var(--c-accent);
  box-shadow:
    0 0 0 1px rgb(226 168 70 / 22%),
    0 0 18px rgb(226 168 70 / 12%);
}

.ek-chart {
  width: 100%;
}

.ek-meta {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  justify-content: space-between;

  color: var(--c-text-dim);

  font-size: 0.76rem;
  line-height: 1.2;
}

.ek-status {
  font-weight: 700;
  white-space: nowrap;
}

.ek-status.is-on {
  color: var(--c-physics);
}

.ek-status.is-off {
  color: var(--c-danger);
}

.ek-readouts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
}

.ek-cell {
  display: flex;
  flex-direction: column;
  gap: 0.04rem;

  padding: 0.3rem 0.58rem;
  border: 1px solid rgb(148 163 184 / 18%);
  border-radius: 0.7rem;

  background: linear-gradient(160deg, rgb(255 255 255 / 7%), rgb(255 255 255 / 2%));
}

.ek-label {
  color: var(--c-text-dim);
  font-size: 0.72rem;
  white-space: nowrap;
}

.ek-val {
  font-weight: 700;
  font-size: 0.94rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.ek-val :deep(.katex) {
  font-size: 0.74em;
}

.ek-hidden {
  visibility: hidden;
}
</style>
