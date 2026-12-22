<!-- 第 5 页：串、并联电路的功率分配 —— 拖动 R₁、R₂、U，实时比较 P₁、P₂、P总，自己找出分配规律 -->
<script setup lang="ts">
import { computed, ref } from "vue";

const { reveal = false } = defineProps<{ reveal?: boolean }>();

type Mode = "series" | "parallel";
const mode = ref<Mode>("series");
const R1 = ref(4);
const R2 = ref(8);
const U = ref(12);

const isSeries = computed(() => mode.value === "series");
const Rtotal = computed(() =>
  isSeries.value ? R1.value + R2.value : 1 / (1 / R1.value + 1 / R2.value),
);
const I = computed(() => U.value / Rtotal.value);
const P1 = computed(() =>
  isSeries.value ? I.value ** 2 * R1.value : U.value ** 2 / R1.value,
);
const P2 = computed(() =>
  isSeries.value ? I.value ** 2 * R2.value : U.value ** 2 / R2.value,
);
const Ptotal = computed(() => I.value * U.value);
const ratio = computed(() => P1.value / P2.value);
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const ratioText = computed(() => {
  const g = gcd(R1.value, R2.value);
  return isSeries.value ? `${R1.value / g} : ${R2.value / g}` : `${R2.value / g} : ${R1.value / g}`;
});
</script>

<template>
  <div class="psl">
    <div class="psl-left">
      <div class="psl-tabs">
        <button
          type="button"
          class="psl-tab"
          :class="isSeries ? 'psl-tab-on' : ''"
          :aria-pressed="isSeries"
          @click="mode = 'series'"
        >
          串联
        </button>
        <button
          type="button"
          class="psl-tab"
          :class="!isSeries ? 'psl-tab-on' : ''"
          :aria-pressed="!isSeries"
          @click="mode = 'parallel'"
        >
          并联
        </button>
        <span class="psl-tip">切换接法，读数随之改变</span>
      </div>

      <div class="psl-fig">
        <SeriesPowerSvg v-show="isSeries" />
        <ParallelPowerSvg v-show="!isSeries" />
      </div>

      <div class="psl-sliders">
        <CourseSlider
          v-model="R1"
          :min="2"
          :max="20"
          :step="1"
          label-tex="R_1"
          label-width="2.4rem"
          layout="tight"
          accent="blue"
        >
          <template #value><Latex :tex="`${R1}\\ \\Omega`" /></template>
        </CourseSlider>
        <CourseSlider
          v-model="R2"
          :min="2"
          :max="20"
          :step="1"
          label-tex="R_2"
          label-width="2.4rem"
          layout="tight"
          accent="red"
        >
          <template #value><Latex :tex="`${R2}\\ \\Omega`" /></template>
        </CourseSlider>
        <CourseSlider
          v-model="U"
          :min="6"
          :max="24"
          :step="1"
          label-tex="U"
          label-width="2.4rem"
          layout="tight"
        >
          <template #value><Latex :tex="`${U}\\ \\text{V}`" /></template>
        </CourseSlider>
      </div>
    </div>

    <div class="psl-right">
      <div class="psl-reads">
        <div class="psl-row">
          <span class="psl-k"><Latex tex="P_1" /></span>
          <b class="psl-v"><Latex :tex="`${P1.toFixed(2)}\\ \\text{W}`" /></b>
        </div>
        <div class="psl-row">
          <span class="psl-k"><Latex tex="P_2" /></span>
          <b class="psl-v"><Latex :tex="`${P2.toFixed(2)}\\ \\text{W}`" /></b>
        </div>
        <div class="psl-row psl-row-total">
          <span class="psl-k"><Latex tex="P_{\text{总}}" /></span>
          <b class="psl-v"><Latex :tex="`${Ptotal.toFixed(2)}\\ \\text{W}`" /></b>
        </div>
        <div class="psl-ratio">
          <span class="psl-k"><Latex tex="P_1 : P_2" /></span>
          <b class="psl-v psl-v-accent">{{ ratioText }}</b>
        </div>
      </div>

      <div v-if="reveal" class="psl-concl">
        <template v-if="isSeries">
          <div>串联时 <Latex tex="I_1=I_2" />：<Latex tex="P_1:P_2=R_1:R_2" />（成正比）</div>
        </template>
        <template v-else>
          <div>并联时 <Latex tex="U_1=U_2" />：<Latex tex="P_1:P_2=R_2:R_1" />（成反比）</div>
        </template>
        <div class="psl-total"><Latex tex="P_{\text{总}}=P_1+P_2" />（能量守恒）</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.psl {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 1.1rem;
  align-items: start;
  width: 100%;
  margin-top: 0.15rem;
}
.psl-left,
.psl-right {
  min-width: 0;
}
.psl-tabs {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.2rem;
}
.psl-tab {
  padding: 0.16rem 0.95rem;
  border: 1px solid color-mix(in srgb, var(--c-text) 30%, transparent);
  border-radius: 999px;
  background: transparent;
  color: var(--c-text-dim);
  font-size: 0.86rem;
  line-height: 1.4;
  cursor: pointer;
  transition: all 0.18s ease;
}
.psl-tab-on {
  border-color: var(--c-accent);
  background: color-mix(in srgb, var(--c-accent) 20%, transparent);
  color: var(--c-accent);
  font-weight: 700;
}
.psl-tip {
  margin-left: 0.35rem;
  color: var(--c-text-dim);
  font-size: 0.72rem;
}
.psl-fig {
  width: 100%;
  min-height: 0;
}
.psl-fig :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
  max-height: 208px;
}
.psl-sliders {
  display: grid;
  gap: 0.18rem;
  margin-top: 0.2rem;
}
.psl-reads {
  display: grid;
  gap: 0.28rem;
  padding: 0.45rem 0.75rem;
  border-radius: 0.8rem;
  background: color-mix(in srgb, var(--c-neutral-900) 38%, transparent);
  font-size: 0.9rem;
}
.psl-row,
.psl-ratio {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.6rem;
}
.psl-row-total {
  padding-top: 0.28rem;
  border-top: 1px dashed color-mix(in srgb, var(--c-text) 22%, transparent);
}
.psl-k {
  color: var(--c-text-dim);
}
.psl-v {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.psl-v-accent {
  color: var(--c-accent);
  font-variant-numeric: tabular-nums;
}
.psl-ratio {
  padding-top: 0.28rem;
  border-top: 1px dashed color-mix(in srgb, var(--c-text) 22%, transparent);
}
.psl-concl {
  margin-top: 0.55rem;
  padding: 0.42rem 0.65rem;
  border-left: 3px solid var(--c-accent);
  border-radius: 0.25rem 0.65rem 0.65rem 0.25rem;
  background: color-mix(in srgb, var(--c-accent) 8%, transparent);
  font-size: 0.85rem;
  line-height: 1.55;
}
.psl-total {
  color: var(--c-text-dim);
}
</style>
