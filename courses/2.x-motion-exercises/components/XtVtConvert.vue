<script setup lang="ts">
const { step = 0 } = defineProps<{
  step?: number;
}>();
</script>

<template>
  <!-- 2.x 第二课时：同一运动的 x-t 折线图与对应的 v-t 图，v-t 三段分步出现 -->
  <div class="xt-vt-convert">
    <div class="xt-vt-graph">
      <div class="xt-vt-caption"><Latex tex="x\text{-}t" /></div>
      <CoordAxes
        :x-range="[0, 6.6]"
        :y-range="[0, 5]"
        :x-axis="{ quantity: 't', unit: 's' }"
        :y-axis="{ quantity: 'x', unit: 'm' }"
        :view="{ width: 600, height: 260 }"
        :ticks="{ x: [2, 4, 6], y: [2, 4] }"
        :curves="[
          {
            points: [
              { x: 0, y: 0 },
              { x: 2, y: 4 },
              { x: 4, y: 4 },
              { x: 6, y: 0 },
            ],
            color: 'var(--c-accent)',
            width: 3.4,
          },
        ]"
      />
    </div>
    <div class="xt-vt-graph">
      <div class="xt-vt-caption"><Latex tex="v\text{-}t" /></div>
      <CoordAxes
        :x-range="[0, 6.6]"
        :y-range="[-3, 3.2]"
        :x-axis="{ quantity: 't', unit: 's' }"
        :y-axis="{ quantity: 'v', unit: 'm/s' }"
        :view="{ width: 600, height: 260 }"
        :ticks="{ x: [2, 4, 6], y: [-2, 2] }"
        :curves="[
          {
            points: [
              { x: 0, y: 2 },
              { x: 2, y: 2 },
            ],
            color: 'var(--c-accent-2)',
            width: 3.4,
            showAt: 1,
          },
          {
            points: [
              { x: 2, y: 0 },
              { x: 4, y: 0 },
            ],
            color: 'var(--c-accent-2)',
            width: 3.4,
            showAt: 2,
          },
          {
            points: [
              { x: 4, y: -2 },
              { x: 6, y: -2 },
            ],
            color: 'var(--c-accent-2)',
            width: 3.4,
            showAt: 3,
          },
        ]"
        :step="step"
      />
    </div>
  </div>
</template>

<style scoped>
.xt-vt-convert {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
}

.xt-vt-graph {
  min-width: 0;
}

.xt-vt-caption {
  color: var(--c-text-dim);
  font-size: 0.85rem;
  line-height: 1.2;
  text-align: center;
}
</style>
