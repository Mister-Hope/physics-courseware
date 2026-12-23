<script setup lang="ts">
const { step = 0 } = defineProps<{
  step?: number;
}>();
</script>

<template>
  <!-- 4.5 第二课时：滑块—木板的 v-t 图，两线间面积 = 相对位移 6 m -->
  <CoordAxes
    :x-range="[0, 2.6]"
    :y-range="[0, 7]"
    :x-axis="{ quantity: 't', unit: 's' }"
    :y-axis="{ quantity: 'v', unit: 'm/s' }"
    :view="{ width: 640, height: 340 }"
    :ticks="{ x: [1, 2], y: [2, 4, 6] }"
    :curves="[
      {
        points: [
          { x: 0, y: 6 },
          { x: 2, y: 2 },
          { x: 2.4, y: 2 },
        ],
        color: 'var(--c-accent-2)',
        width: 3.4,
        showAt: 1,
      },
      {
        points: [
          { x: 0, y: 0 },
          { x: 2, y: 2 },
          { x: 2.4, y: 2 },
        ],
        color: 'var(--c-accent)',
        width: 3.4,
        showAt: 2,
      },
    ]"
    :areas="[
      {
        points: [
          { x: 0, y: 0 },
          { x: 0, y: 6 },
          { x: 2, y: 2 },
        ],
        fill: 'var(--c-accent-2)',
        fillOpacity: 0.18,
        showAt: 3,
      },
    ]"
    :labels="[
      {
        x: 0.35,
        y: 6.1,
        tex: '物块',
        anchor: 'right',
        color: 'var(--c-accent-2)',
        size: 16,
        showAt: 1,
      },
      {
        x: 0.5,
        y: 0.7,
        tex: '木板',
        anchor: 'left',
        color: 'var(--c-accent)',
        size: 16,
        showAt: 2,
      },
      {
        x: 2,
        y: 2,
        dot: 6,
        dotColor: 'var(--c-text)',
        tex: '共速',
        anchor: 'top-right',
        size: 16,
        showAt: 3,
        dy: 8,
      },
      {
        x: 0.9,
        y: 3.4,
        tex: '\\Delta x',
        anchor: 'center',
        color: 'var(--c-text)',
        size: 20,
        showAt: 3,
      },
    ]"
    :step="step"
  />
</template>
