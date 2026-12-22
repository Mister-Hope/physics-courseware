<script setup lang="ts">
/** 切磁体（13.1 P25）：step 0 原来的条形磁体；step 1 切成两段，每段仍有 S、N 两极；step 2 再切成四段，仍是完整的两极磁体。上排始终保留，新的切法在下排逐次出现。 */
import { computed } from "vue";

const { step: stepProp = 0 } = defineProps<{ step?: number }>();
const step = computed(() => Math.max(0, stepProp));
</script>

<template>
  <svg viewBox="0 0 560 280" width="100%" xmlns="http://www.w3.org/2000/svg" class="mf-fig">
    <text x="16" y="52" font-size="16" fill="var(--c-text-dim)">原来</text>
    <BarMagnet :x="320" :y="46" :length="300" :width="38" n-side="right" :label-size="24" />
    <g v-if="step >= 1">
      <text x="16" y="133" font-size="16" fill="var(--c-text-dim)">切一刀</text>
      <BarMagnet :x="235" :y="128" :length="150" :width="34" n-side="right" :label-size="22" />
      <BarMagnet :x="405" :y="128" :length="150" :width="34" n-side="right" :label-size="22" />
    </g>
    <g v-if="step >= 2">
      <text x="16" y="229" font-size="16" fill="var(--c-text-dim)">再切</text>
      <BarMagnet :x="214" :y="224" :length="84" :width="30" n-side="right" :label-size="18" />
      <BarMagnet :x="311" :y="224" :length="84" :width="30" n-side="right" :label-size="18" />
      <BarMagnet :x="409" :y="224" :length="84" :width="30" n-side="right" :label-size="18" />
      <BarMagnet :x="506" :y="224" :length="84" :width="30" n-side="right" :label-size="18" />
    </g>
  </svg>
</template>

<style scoped>
.mf-fig {
  display: block;
  margin: 0 auto;
}
</style>
