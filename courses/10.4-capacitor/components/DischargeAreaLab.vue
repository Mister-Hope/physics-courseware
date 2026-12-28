<script setup lang="ts">
import { computed, ref } from "vue";

/*
 * 10.4 电容器：由 RC 放电的 I-t 图像求电荷量。
 * 物理量按 U=2/4/6/8 V、R=1000 Ω、C=470 μF 的模型计算；
 * 曲线下面积用梯形法数值积分，图上显示的面积与读数来自同一次计算。
 */
const R_OHM = 1000;
const C_F = 470e-6;
const TAU_S = R_OHM * C_F;
const END_S = 6 * TAU_S;
const VOLTAGES = [2, 4, 6, 8] as const;
const { step = 0 } = defineProps<{ step?: number }>();
const selectedVoltage = ref<number>(8);
const xTicks = [0.5, 1, 1.5, 2, 2.5];
const yTicks = [2, 4, 6, 8];

const currentAt = (t: number, voltage = selectedVoltage.value): number =>
  (voltage / R_OHM) * Math.exp(-t / TAU_S) * 1000;

const dischargeCurve = computed(() => ({
  formula: (t: number): number => currentAt(t),
  samples: 220,
  color: "var(--c-accent-2)",
  width: 3.5,
}));

/** 小条 [t1,t2] 内的电荷量：把电流按指数曲线积分，而不是取端点电流。 */
const stripStart = 0.35;
const stripEnd = 0.55;
const stripCharge = computed(() => {
  const voltage = selectedVoltage.value;
  const charge =
    (voltage / R_OHM) * TAU_S * (Math.exp(-stripStart / TAU_S) - Math.exp(-stripEnd / TAU_S));

  return charge * 1000;
});

/** 对 0~6τ 的图下面积用 N 段梯形求积；尾段不足 0.3%，读数按图面截取。 */
const areaCharge = (voltage: number, segments = 2000): number => {
  const h = END_S / segments;
  let sum = 0;
  for (let index = 0; index <= segments; index += 1) {
    const weight = index === 0 || index === segments ? 0.5 : 1;
    sum += weight * currentAt(index * h, voltage);
  }

  // I 以 mA、t 以 s 读取，ΣIΔt 的单位已是 mC。
  return sum * h;
};

const measuredCharge = computed(() => areaCharge(selectedVoltage.value));
const initialCurrent = computed(() => currentAt(0));

const areas = computed(() => {
  const curvePoints = Array.from({ length: 81 }, (_, index) => {
    const t = (END_S * index) / 80;
    return { x: t, y: currentAt(t) };
  });
  const stripPoints = Array.from({ length: 13 }, (_, index) => {
    const t = stripStart + ((stripEnd - stripStart) * index) / 12;
    return { x: t, y: currentAt(t) };
  });

  return [
    {
      points: [...stripPoints, { x: stripEnd, y: 0 }, { x: stripStart, y: 0 }],
      fill: "var(--c-accent)",
      fillOpacity: 0.55,
      stroke: "var(--c-accent)",
      width: 2,
      showAt: 1,
    },
    {
      points: [...curvePoints, { x: END_S, y: 0 }, { x: 0, y: 0 }],
      fill: "var(--c-accent-2)",
      fillOpacity: 0.24,
      showAt: 2,
    },
  ];
});
</script>

<template>
  <div class="dal-page">
    <div class="dal-figure">
      <div class="dal-toolbar">
        <span class="dal-toolbar-label">充电电压</span>
        <button
          v-for="voltage in VOLTAGES"
          :key="voltage"
          type="button"
          class="dal-voltage"
          :class="{ selected: selectedVoltage === voltage }"
          :aria-pressed="selectedVoltage === voltage"
          @click.stop="selectedVoltage = voltage"
        >
          <Latex :tex="`${voltage}\\ \\text{V}`" />
        </button>
        <span class="dal-fixed"><Latex tex="R=1.00\ \text{k}\Omega" /></span>
      </div>
      <div class="dal-graph">
        <CoordAxes
          :x-range="[0, 3]"
          :y-range="[0, 9]"
          :x-axis="{ quantity: 't', unit: 's' }"
          :y-axis="{ quantity: 'I', unit: 'mA' }"
          :curves="[dischargeCurve]"
          :areas="areas"
          :ticks="{ x: xTicks, y: yTicks }"
          :view="{ width: 660, height: 350 }"
          :step="$clicks"
        />
      </div>
    </div>

    <div class="dal-reasoning">
      <div class="dal-readout">
        <span><Latex :tex="`U=${selectedVoltage.toFixed(1)}\\ \\text{V}`" /></span>
        <span><Latex :tex="`I_0=${initialCurrent.toFixed(1)}\\ \\text{mA}`" /></span>
      </div>
      <div class="dal-step">
        <div class="dal-step-title"><span class="dal-no">1</span>把时间分为许多小段</div>
        <div>每段内电流近似不变：<Latex tex="\Delta q=I_i\Delta t" /></div>
        <div class="dal-hint" :class="{ 'dal-hidden': step < 1 }">
          小条面积 <Latex tex="I_i\Delta t" /> 就是这段放出的电荷；<br />
          本图高亮的 <Latex tex="\Delta t" /> 对应 <Latex tex="\Delta q\approx" />
          {{ stripCharge.toFixed(2) }} <Latex tex="\text{mC}" />。
        </div>
      </div>
      <div class="dal-step">
        <div class="dal-step-title"><span class="dal-no">2</span>把全部小条累加</div>
        <div>小条越分越细，总面积就是放电总电荷量：</div>
        <div class="dal-formula" :class="{ 'dal-hidden': step < 2 }">
          <Latex tex="Q=\sum I_i\Delta t\ \longrightarrow\ S_{\text{图线下方}}" />
        </div>
      </div>
      <div class="dal-result" :class="{ 'dal-hidden': step < 3 }">
        由本次图线下的面积求得：
        <Latex :tex="`Q\\approx ${measuredCharge.toFixed(2)}\\ \\text{mC}`" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.dal-hidden {
  visibility: hidden !important;
}

.dal-page {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 1.28fr) minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;

  min-height: 0;
  margin-top: 0.55rem;
}

.dal-figure {
  min-width: 0;
  padding: 0.45rem 0.55rem 0.2rem;
  border: 1px solid color-mix(in srgb, var(--c-neutral-700) 55%, transparent);
  border-radius: 1.05rem;

  background:
    radial-gradient(
      120% 90% at 18% 0%,
      color-mix(in srgb, var(--c-accent-2) 9%, transparent),
      transparent 55%
    ),
    color-mix(in srgb, var(--c-neutral-900) 24%, transparent);
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / 5%),
    0 12px 26px -20px rgb(0 0 0 / 55%);
}

.dal-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: center;

  min-height: 1.85rem;

  font-size: 0.78rem;
}

.dal-voltage {
  padding: 0.12rem 0.5rem;
  border: 1px solid var(--c-neutral-700);
  border-radius: 999px;

  background: transparent;
  color: var(--c-text);

  font: inherit;
  line-height: 1.45;

  cursor: pointer;
}

.dal-toolbar-label,
.dal-toolbar-label + .dal-voltage {
  margin-left: 0;
}

.dal-toolbar-label {
  margin-right: 0.15rem;
  color: var(--c-text-dim);
}

.dal-voltage.selected {
  border-color: var(--c-accent);

  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--c-accent) 82%, #fff),
    var(--c-accent)
  );
  color: var(--c-bg);
  box-shadow: 0 0 0.6rem color-mix(in srgb, var(--c-accent) 35%, transparent);

  font-weight: 700;
}

.dal-fixed {
  margin-left: auto;
  color: var(--c-text-dim);
  white-space: nowrap;
}

.dal-graph {
  width: 100%;
  min-height: 0;
  margin-top: -0.1rem;
}

.dal-reasoning {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  min-width: 0;

  font-size: 0.86rem;
  line-height: 1.48;
}

.dal-readout {
  display: flex;
  gap: 0.75rem;
  justify-content: space-between;

  padding: 0.35rem 0.7rem;
  border-radius: 0.65rem;

  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--c-accent-2) 18%, transparent),
    color-mix(in srgb, var(--c-accent-2) 6%, transparent)
  );
  color: var(--c-accent-2);

  font-variant-numeric: tabular-nums;
}

.dal-step {
  min-width: 0;
}

.dal-step-title {
  margin-bottom: 0.12rem;
  font-weight: 700;
  font-size: 0.94rem;
}

.dal-no {
  display: inline-grid;
  place-items: center;

  width: 1.32rem;
  height: 1.32rem;
  margin-right: 0.32rem;
  border-radius: 50%;

  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--c-accent) 70%, #fff),
    var(--c-accent)
  );
  color: var(--c-bg);
  box-shadow: 0 0 0.45rem color-mix(in srgb, var(--c-accent) 30%, transparent);

  font-weight: 800;
  font-size: 0.78rem;
}

.dal-hint {
  margin-top: 0.25rem;
  color: var(--c-text-dim);
  font-size: 0.79rem;
}

.dal-formula {
  margin-top: 0.18rem;
  color: var(--c-accent);
}

.dal-result {
  padding: 0.45rem 0.7rem;
  border-left: 3px solid var(--c-accent);
  border-radius: 0.35rem 0.75rem 0.75rem 0.35rem;

  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--c-accent) 16%, transparent),
    color-mix(in srgb, var(--c-accent) 4%, transparent)
  );

  font-size: 0.95rem;
}
</style>
