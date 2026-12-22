<script setup lang="ts">
/*
 * 10.4 电容器：多组 U-Q 数据检验 Q/U。
 * R=1.00 kΩ，待测电容 C=470 μF；Q 由 0~6τ 的 I-t 曲线下面积用梯形法积分得到。
 */
const R_OHM = 1000;
const C_F = 470e-6;
const TAU_S = R_OHM * C_F;
const END_S = 6 * TAU_S;
const VOLTAGES = [2, 4, 6, 8];
const { step = 0 } = defineProps<{ step?: number }>();

const areaCharge = (voltage: number, capacitance = C_F, segments = 2000): number => {
  const currentAt = (t: number): number => (voltage / R_OHM) * Math.exp(-t / (R_OHM * capacitance)) * 1000;
  const h = END_S / segments;
  let sum = 0;
  for (let index = 0; index <= segments; index += 1) {
    const weight = index === 0 || index === segments ? 0.5 : 1;
    sum += weight * currentAt(index * h);
  }

  return sum * h;
};

const rows = VOLTAGES.map((voltage) => {
  const charge = areaCharge(voltage);
  return {
    voltage,
    chargeText: charge.toFixed(2),
    ratioText: (charge / voltage).toFixed(2),
  };
});
const otherChargeText = areaCharge(8, 220e-6).toFixed(2);
const otherRatioText = (areaCharge(8, 220e-6) / 8).toFixed(2);
</script>

<template>
  <div class="qve-page">
    <div class="qve-table">
      <div class="qve-row qve-head">
        <div class="qve-label">实验组</div>
        <div v-for="row in rows" :key="`u-${row.voltage}`" class="qve-cell">
          <Latex :tex="`${row.voltage}\\ \\text{V}`" />
        </div>
      </div>
      <div class="qve-row">
        <div class="qve-label"><Latex tex="Q/\text{mC}" /></div>
        <template v-for="row in rows" :key="`q-${row.voltage}`">
          <div class="qve-cell qve-q" :class="{ 'qve-hidden': step < 1 }">
            {{ row.chargeText }}
          </div>
        </template>
      </div>
      <div class="qve-row qve-ratio">
        <div class="qve-label">
          <div><Latex tex="\dfrac{Q}{U}" /></div>
          <div class="qve-unit"><Latex tex="/\text{mF}" /></div>
        </div>
        <template v-for="row in rows" :key="`r-${row.voltage}`">
          <div class="qve-cell qve-r" :class="{ 'qve-hidden': step < 2 }">
            {{ row.ratioText }}
          </div>
        </template>
      </div>
    </div>

    <div class="qve-findings">
      <div class="qve-caption">
        在 <Latex tex="U=2、4、6、8\ \text{V}" /> 下分别充、放电；每组
        <Latex tex="Q" /> 都由对应 <Latex tex="I-t" /> 图线下的面积求得。
      </div>
      <div class="tip-hint qve-conclusion" :class="{ 'qve-hidden': step < 2 }">
        同一个电容器：<Latex tex="Q/U" /> 的比值都是
        <b><Latex tex="0.47\ \text{mF}" /></b>，没有随 <Latex tex="U" /> 改变。
      </div>
      <div class="qve-other" :class="{ 'qve-hidden': step < 3 }">
        <div>
          换一只电容器：仍在 <Latex tex="U=8\ \text{V}" /> 下测得
          <Latex :tex="`Q=${otherChargeText}\\ \\text{mC}`" />。
        </div>
        <div class="qve-other-ratio">
          此时 <Latex tex="Q/U=" /> <b>{{ otherRatioText }} <Latex tex="\text{mF}" /></b>，与上一只不同。
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.qve-page {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 1.15rem;
  flex: 1;
  min-height: 0;
  margin-top: 1rem;
  align-items: center;
}

.qve-table {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.65rem;
  border-radius: 1.1rem;
  border: 1px solid color-mix(in srgb, var(--c-neutral-700) 55%, transparent);
  background: color-mix(in srgb, var(--c-neutral-900) 30%, transparent);
}

.qve-row {
  display: grid;
  grid-template-columns: minmax(0, 1.38fr) repeat(4, minmax(0, 1fr));
  align-items: center;
  gap: 0.4rem;
  min-height: 3.15rem;
}

.qve-head {
  min-height: 2.1rem;
  color: var(--c-text-dim);
  font-size: 0.88rem;
}

.qve-label {
  min-width: 0;
  padding-left: 0.35rem;
  color: var(--c-text-dim);
  font-size: 0.92rem;
  line-height: 1.25;
}

.qve-head .qve-label {
  font-size: 0.76rem;
}

.qve-hidden {
  visibility: hidden !important;
}

.qve-cell {
  min-width: 0;
  text-align: center;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.qve-head .qve-hidden {
  visibility: hidden !important;
}

.qve-cell {
  font-size: 0.96rem;
}

.qve-q,
.qve-r {
  padding: 0.48rem 0.15rem;
  border-radius: 0.65rem;
  font-weight: 750;
}

.qve-q {
  color: var(--c-accent-2);
  background: color-mix(in srgb, var(--c-accent-2) 12%, transparent);
  font-size: 1.15rem;
}

.qve-ratio {
  margin-top: 0.15rem;
  padding-top: 0.22rem;
  border-top: 1px dashed var(--c-neutral-700);
}

.qve-r {
  color: var(--c-accent);
  background: color-mix(in srgb, var(--c-accent) 13%, transparent);
  font-size: 1.16rem;
}

.qve-unit {
  font-size: 0.72rem;
  margin-top: -0.1rem;
}

.qve-findings {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  font-size: 0.88rem;
  line-height: 1.5;
}

.qve-caption {
  color: var(--c-text-dim);
  font-size: 0.82rem;
}

.qve-conclusion {
  min-height: 5.2rem;
  font-size: 0.93rem;
}

.qve-other {
  min-height: 4.7rem;
  padding: 0.55rem 0.72rem;
  border-radius: 0.85rem;
  border: 1px solid color-mix(in srgb, var(--c-accent-2) 40%, transparent);
  background: color-mix(in srgb, var(--c-accent-2) 9%, transparent);
}

.qve-other-ratio {
  margin-top: 0.15rem;
}
</style>
