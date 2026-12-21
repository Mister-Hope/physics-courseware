<script setup lang="ts">
// 第 9 页：某次气垫导轨实验的数据表；step 1 显示碰前动量，step 2 显示碰后动量
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <table class="data-table mdt">
    <thead>
      <tr>
        <th>物体</th>
        <th><Latex tex="m/\text{kg}" /></th>
        <th><Latex tex="v/(\text{m}\cdot\text{s}^{-1})" /></th>
        <th><Latex tex="v'/(\text{m}\cdot\text{s}^{-1})" /></th>
        <th><Latex tex="mv/(\text{kg}\cdot\text{m}\cdot\text{s}^{-1})" /></th>
        <th><Latex tex="mv'/(\text{kg}\cdot\text{m}\cdot\text{s}^{-1})" /></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>A</td>
        <td>0.200</td>
        <td>0.400</td>
        <td class="neg">-0.082</td>
        <td :class="{ 'is-hidden': step < 1 }">0.0800</td>
        <td :class="{ 'is-hidden': step < 2 }">-0.0164</td>
      </tr>
      <tr>
        <td>B</td>
        <td>0.300</td>
        <td>0</td>
        <td>0.320</td>
        <td :class="{ 'is-hidden': step < 1 }">0</td>
        <td :class="{ 'is-hidden': step < 2 }">0.0960</td>
      </tr>
      <tr class="mdt-sum">
        <td>总动量</td>
        <td>—</td>
        <td>—</td>
        <td>—</td>
        <td :class="{ 'is-hidden': step < 1 }">0.0800</td>
        <td :class="{ 'is-hidden': step < 2 }">0.0796</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.mdt {
  width: 100%;
  margin-inline: auto;
  font-size: 0.95rem;
}

.mdt th,
.mdt td {
  padding: 0.22rem 0.55rem;
  text-align: center;
  white-space: nowrap;
}

.mdt th:first-child,
.mdt td:first-child {
  text-align: left;
}

/* stylelint-disable-next-line no-descending-specificity -- 合计行要覆盖首列的对齐与正文色 */
.mdt-sum td {
  color: var(--c-text);
  font-weight: 700;
}

.neg {
  color: var(--c-accent);
  font-weight: 700;
}

.is-hidden {
  visibility: hidden;
}
</style>
