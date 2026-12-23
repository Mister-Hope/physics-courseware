<!-- 第 11 页：电源的功率与效率——调外电阻 R，实时计算 P总、P内、P出与效率 η，并显示 P出-R 曲线 -->
<script setup lang="ts">
import { computed, ref } from "vue";

const { reveal = false } = defineProps<{ reveal?: boolean }>();

const E = 3;
const r = 0.5;
const R_MIN = 0.2;
const R_MAX = 4;
const R = ref(1);

const current = computed(() => E / (R.value + r));
const pTotal = computed(() => E * current.value);
const pInner = computed(() => current.value ** 2 * r);
const pOut = computed(() => current.value ** 2 * R.value);
const efficiency = computed(() => (R.value / (R.value + r)) * 100);
const pMax = E ** 2 / (4 * r);

const pOutCurve = {
  formula: (resistance: number): number => (E ** 2 * resistance) / (resistance + r) ** 2,
  samples: 160,
  color: "var(--c-accent-2)",
  width: 3.5,
};

const region = computed(() => {
  if (Math.abs(R.value - r) < 1e-9) return "equal";
  return R.value < r ? "small" : "large";
});
</script>

<template>
  <div class="pel-page">
    <div class="pel-graph">
      <CoordAxes
        :x-range="[0, 4.4]"
        :y-range="[0, 5.2]"
        :x-axis="{ quantity: 'R', unit: 'Ω' }"
        :y-axis="{ quantity: 'P', sub: '出', unit: 'W' }"
        :ticks="{ x: [1, 2, 3, 4], y: [1, 2, 3, 4, 5] }"
        :view="{ width: 580, height: 350 }"
        :curves="[pOutCurve]"
      />
    </div>

    <div class="pel-panel">
      <div class="pel-conds">
        电源：<Latex tex="E = 3.0\ \text{V}" />，<Latex tex="r = 0.5\ \Omega" />
      </div>
      <CourseSlider
        v-model="R"
        :min="R_MIN"
        :max="R_MAX"
        :step="0.1"
        label="外电阻"
        label-tex="R"
        label-width="5.6rem"
      >
        <template #value><Latex :tex="`${R.toFixed(1)}\\ \\Omega`" /></template>
      </CourseSlider>

      <div class="pel-grid">
        <div class="pel-k">电源总功率</div>
        <div class="pel-formula"><Latex tex="P_{\text{总}}=EI" /></div>
        <div class="pel-v"><Latex :tex="`${pTotal.toFixed(2)}\\ \\text{W}`" /></div>

        <div class="pel-k">内电路消耗</div>
        <div class="pel-formula"><Latex tex="P_{\text{内}}=I^2r" /></div>
        <div class="pel-v"><Latex :tex="`${pInner.toFixed(2)}\\ \\text{W}`" /></div>

        <div class="pel-k">输出功率</div>
        <div class="pel-formula"><Latex tex="P_{\text{出}}=I^2R" /></div>
        <div class="pel-v pel-v-out"><Latex :tex="`${pOut.toFixed(2)}\\ \\text{W}`" /></div>
      </div>

      <div class="pel-eta">
        <div class="pel-eta-head">
          <span>效率 <Latex tex="\eta=\dfrac{P_{\text{出}}}{P_{\text{总}}}=\dfrac{R}{R+r}" /></span>
          <b><Latex :tex="`${efficiency.toFixed(1)}\\%`" /></b>
        </div>
        <div class="pel-track">
          <div class="pel-fill" :style="{ width: `${efficiency}%` }" />
        </div>
      </div>

      <div class="pel-note" :class="`pel-${region}`">
        <template v-if="reveal">
          <template v-if="region === 'small'"
            ><Latex tex="R<r" />：<Latex tex="R" /> 增大，<Latex tex="P_{\text{出}}" /> 增大，<Latex
              tex="\eta"
            />
            也增大。</template
          >
          <template v-else-if="region === 'equal'"
            ><Latex tex="R=r" />：<Latex tex="P_{\text{出}}" /> 最大，<Latex
              tex="P_{\max}=\dfrac{E^2}{4r}"
            /> <Latex :tex="`= ${pMax.toFixed(2)}\\ \\text{W}`" />；<Latex
              tex="\eta=50\%"
            />。</template
          >
          <template v-else
            ><Latex tex="R>r" />：<Latex tex="R" /> 增大，<Latex tex="P_{\text{出}}" /> 减小，<Latex
              tex="\eta"
            />
            仍增大。</template
          >
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pel-page {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;

  width: 100%;
  min-width: 0;
  margin-top: 0;
}

.pel-graph {
  min-width: 0;
  padding: 0.35rem 0.3rem 0.15rem;
  border: 1px solid color-mix(in srgb, var(--c-neutral-700) 55%, transparent);
  border-radius: 1rem;

  background: color-mix(in srgb, var(--c-neutral-900) 24%, transparent);
}

.pel-graph :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}

.pel-panel {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;

  min-width: 0;

  font-size: 0.86rem;
}

.pel-conds {
  color: var(--c-text-dim);
  font-size: 0.82rem;
}

.pel-grid {
  display: grid;
  grid-template-columns: 5.1rem minmax(0, 1fr) 4.7rem;
  gap: 0.2rem 0.45rem;
  align-items: center;

  padding: 0.32rem 0.58rem;
  border-radius: 0.65rem;

  background: color-mix(in srgb, var(--c-neutral-900) 28%, transparent);
}

.pel-k {
  color: var(--c-text-dim);
  white-space: nowrap;
}

.pel-formula {
  min-width: 0;
}

.pel-v {
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.pel-v-out {
  color: var(--c-accent-2);
}

.pel-eta {
  display: flex;
  flex-direction: column;
  gap: 0.26rem;
}

.pel-eta-head {
  display: flex;
  gap: 0.5rem;
  align-items: baseline;
  justify-content: space-between;
}

.pel-eta-head b {
  flex: none;
  color: var(--c-accent);
  font-variant-numeric: tabular-nums;
}

.pel-track {
  overflow: hidden;
  height: 0.48rem;
  border-radius: 0.22rem;
  background: color-mix(in srgb, var(--c-text) 14%, transparent);
}

.pel-fill {
  height: 100%;
  border-radius: 0.22rem;
  background: var(--c-accent);
  transition: width 0.18s ease;
}

.pel-note {
  min-height: 3.05rem;
  padding: 0.36rem 0.58rem;
  border-left: 3px solid var(--c-accent-2);
  border-radius: 0.25rem 0.65rem 0.65rem 0.25rem;

  background: color-mix(in srgb, var(--c-neutral-900) 30%, transparent);

  line-height: 1.45;
}

.pel-equal {
  border-left-color: var(--c-accent);
}
</style>
