<!-- 第 3 页：两车碰撞实验的数据分析。表为教材原始数据；step>=1 给出 mv 之和前后对比，
     step>=2 给出动能之和前后对比。候选总量的行占位从第一步就保留，点击只揭示、不顶跑。 -->
<script setup>
defineProps({
  step: { type: Number, default: 0 },
});

const rows = [
  {
    no: 1,
    m1: "0.519",
    m2: "0.519",
    v: "0.628",
    vp: "0.307",
    mv1: "0.326",
    mv2: "0.319",
    ek1: "0.102",
    ek2: "0.049",
  },
  {
    no: 2,
    m1: "0.519",
    m2: "0.718",
    v: "0.656",
    vp: "0.265",
    mv1: "0.340",
    mv2: "0.328",
    ek1: "0.112",
    ek2: "0.043",
  },
  {
    no: 3,
    m1: "0.718",
    m2: "0.519",
    v: "0.572",
    vp: "0.321",
    mv1: "0.411",
    mv2: "0.397",
    ek1: "0.117",
    ek2: "0.064",
  },
];
</script>

<template>
  <div class="cdl">
    <table class="cdl-table">
      <thead>
        <tr>
          <th>次数</th>
          <th><Latex tex="m_1/\text{kg}" /></th>
          <th><Latex tex="m_2/\text{kg}" /></th>
          <th><Latex tex="v/(\text{m}\cdot\text{s}^{-1})" /></th>
          <th><Latex tex="v'/(\text{m}\cdot\text{s}^{-1})" /></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.no">
          <td>{{ r.no }}</td>
          <td>{{ r.m1 }}</td>
          <td>{{ r.m2 }}</td>
          <td>{{ r.v }}</td>
          <td>{{ r.vp }}</td>
        </tr>
      </tbody>
    </table>

    <div class="cdl-probe cdl-mv">
      <div class="cdl-label">
        <div class="cdl-name">
          动量之和 <span class="cdl-unit"><Latex tex="\text{kg·m/s}" /></span>
        </div>
        <div class="cdl-sub"><Latex tex="m_1v" /> → <Latex tex="(m_1+m_2)v'" /></div>
      </div>
      <div class="cdl-trials">
        <div v-for="r in rows" :key="r.no" class="cdl-trial">
          <template v-if="step >= 1">
            <span class="cdl-num">{{ r.mv1 }}</span>
            <span class="cdl-arrow">≈</span>
            <span class="cdl-num cdl-after">{{ r.mv2 }}</span>
          </template>
          <template v-else>
            <span class="cdl-num cdl-q">?</span>
            <span class="cdl-arrow">?</span>
            <span class="cdl-num cdl-q">?</span>
          </template>
        </div>
      </div>
      <div class="cdl-verdict" :class="{ 'cdl-hidden': step < 1 }">基本不变</div>
    </div>

    <div class="cdl-probe cdl-ek">
      <div class="cdl-label">
        <div class="cdl-name">
          动能之和 <span class="cdl-unit"><Latex tex="\text{J}" /></span>
        </div>
        <div class="cdl-sub">
          <Latex tex="\tfrac12 m_1v^2" /> → <Latex tex="\tfrac12(m_1+m_2)v'^2" />
        </div>
      </div>
      <div class="cdl-trials">
        <div v-for="r in rows" :key="r.no" class="cdl-trial">
          <template v-if="step >= 2">
            <span class="cdl-num">{{ r.ek1 }}</span>
            <span class="cdl-arrow">→</span>
            <span class="cdl-num cdl-after">{{ r.ek2 }}</span>
          </template>
          <template v-else>
            <span class="cdl-num cdl-q">?</span>
            <span class="cdl-arrow">?</span>
            <span class="cdl-num cdl-q">?</span>
          </template>
        </div>
      </div>
      <div class="cdl-verdict cdl-verdict-loss" :class="{ 'cdl-hidden': step < 2 }">减小</div>
    </div>
  </div>
</template>

<style scoped>
.cdl {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  width: 100%;
  min-width: 0;
}

.cdl-table {
  overflow: hidden;

  width: 100%;
  border: 1px solid var(--c-border);
  border-collapse: collapse;
  border-radius: 0.8rem;

  background: var(--c-surface);

  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

.cdl-table th {
  padding: 0.28rem 0.4rem;
  border-bottom: 1px solid var(--c-border-glow);

  color: var(--c-text-dim);

  font-weight: 500;
  line-height: 1.2;
}

.cdl-table th :deep(.katex) {
  font-size: 0.92em;
}

.cdl-table td {
  padding: 0.22rem 0.4rem;
  border-bottom: 1px solid var(--c-border);
  text-align: center;
}

.cdl-table tbody tr:last-child td {
  border-bottom: none;
}

.cdl-probe {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 2.1fr) auto;
  gap: 0.7rem;
  align-items: center;

  min-height: 3rem;
  padding: 0.32rem 0.75rem;
  border: 1px solid var(--c-border);
  border-radius: 0.7rem;

  background: var(--c-surface);
}

.cdl-mv {
  border-left: 3px solid var(--c-accent);
}

.cdl-ek {
  border-left: 3px solid var(--c-sky);
}

.cdl-label {
  color: var(--c-text-dim);
  font-size: 0.86rem;
  line-height: 1.35;
  white-space: nowrap;
}

.cdl-name {
  color: var(--c-text);
  font-weight: 600;
  font-size: 0.95rem;
}

.cdl-sub {
  color: var(--c-text-mute);
  font-size: 0.78rem;
}

.cdl-label :deep(.katex) {
  font-size: 1em;
}

.cdl-trials {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.7rem;
}

.cdl-trial {
  display: flex;
  gap: 0.25rem;
  align-items: baseline;
  justify-content: center;

  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.cdl-num {
  display: inline-block;
  min-width: 3em;
  font-size: 0.98rem;
  text-align: right;
}

.cdl-after {
  color: var(--c-accent-light);
  text-align: left;
}

.cdl-ek .cdl-after {
  color: var(--c-sky);
}

.cdl-arrow {
  color: var(--c-text-dim);
  font-size: 0.85rem;
}

.cdl-q {
  color: var(--c-text-mute);
}

.cdl-verdict {
  padding: 0.12rem 0.55rem;
  border: 1px solid color-mix(in srgb, var(--c-ok) 45%, transparent);
  border-radius: 999px;

  color: var(--c-ok);

  font-size: 0.8rem;
  white-space: nowrap;
}

.cdl-verdict-loss {
  border-color: color-mix(in srgb, var(--c-sky) 45%, transparent);
  color: var(--c-sky);
}

.cdl-hidden {
  visibility: hidden;
}

.cdl-unit {
  margin-left: 0.15rem;
  color: var(--c-text-mute);
  font-weight: 400;
  font-size: 0.72rem;
}
</style>
