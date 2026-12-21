<!-- 第 7 页：某次实验数据表（n = 30 次全振动）；T、T²、g 由 l 与 t 现算 -->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{ step?: number }>();

const N = 30;
const RAW = [
  { no: 1, l: 0.6, t: 46.72 },
  { no: 2, l: 0.75, t: 52.08 },
  { no: 3, l: 0.9, t: 57.25 },
  { no: 4, l: 1.05, t: 61.62 },
  { no: 5, l: 1.2, t: 66.03 },
];

const rows = computed(() =>
  RAW.map((r) => {
    const T = r.t / N;
    const T2 = T * T;
    const g = (4 * Math.PI * Math.PI * r.l) / T2;
    return { ...r, T: T.toFixed(3), T2: T2.toFixed(3), g: g.toFixed(2) };
  }),
);

const meanG = computed(() => {
  const total = RAW.reduce((sum, r) => {
    const T = r.t / N;
    return sum + (4 * Math.PI * Math.PI * r.l) / (T * T);
  }, 0);
  return (total / RAW.length).toFixed(2);
});
</script>

<template>
  <table class="data-table pdt">
    <thead>
      <tr>
        <th>序号</th>
        <th><Latex tex="l/\text{m}" /></th>
        <th><Latex tex="n" /></th>
        <th><Latex tex="t/\text{s}" /></th>
        <th><Latex tex="T/\text{s}" /></th>
        <th><Latex tex="T^2/\text{s}^2" /></th>
        <th><Latex tex="g/(\text{m/s}^2)" /></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="row in rows" :key="row.no">
        <td>{{ row.no }}</td>
        <td>{{ row.l.toFixed(3) }}</td>
        <td>{{ N }}</td>
        <td>{{ row.t.toFixed(2) }}</td>
        <td><span :class="{ 'pdt-hidden': step < 1 }">{{ row.T }}</span></td>
        <td><span :class="{ 'pdt-hidden': step < 2 }">{{ row.T2 }}</span></td>
        <td><span :class="{ 'pdt-hidden': step < 3 }">{{ row.g }}</span></td>
      </tr>
      <tr>
        <td>平均</td>
        <td>—</td>
        <td>—</td>
        <td>—</td>
        <td>—</td>
        <td>—</td>
        <td><span :class="{ 'pdt-hidden': step < 3 }">{{ meanG }}</span></td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.pdt :deep(th),
.pdt :deep(td) {
  padding-block: 0.12rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.3;
}

.pdt-hidden {
  visibility: hidden;
}
</style>
