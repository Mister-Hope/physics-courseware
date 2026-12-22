<script setup lang="ts">
/**
 * 用电压挡逐段查找串联电路断路。
 * step 1：电压表并在电源两端；step 2：并在 L1 两端；step 3：并在 L2 两端。
 * 电压表用共享 CircuitMeter（kind="v"），导线止于表盘圆周。
 */
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="串联电路中用电压表分别测量电源、L1和L2两端电压">
      <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
        <path d="M60 45 H150 M190 45 H314 M346 45 H484 M516 45 H600" />
        <path d="M60 45 V89 M60 105 V150 H600 V45" />
      </g>
      <CircuitBattery :x="60" :y="97" orientation="vertical" emf="E" />
      <CircuitSwitch :x="170" :y="45" :open="false" label="S" />
      <CircuitBulb :x="330" :y="45" :r="16" label="L1" />
      <CircuitBulb :x="500" :y="45" :r="16" label="L2" />

      <!-- step 1：并在电源两端 -->
      <g v-if="step === 1">
        <g fill="none" stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round">
          <path d="M60 68 H105 V83 M105 111 V132 H60" />
        </g>
        <CircuitMeter :x="105" :y="97" kind="v" :r="14" color="var(--c-accent)" />
      </g>

      <!-- step 2：并在 L1 两端 -->
      <g v-if="step === 2">
        <g fill="none" stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round">
          <path d="M295 45 V125 H316 M344 125 H365 V45" />
        </g>
        <CircuitMeter :x="330" :y="125" kind="v" :r="14" color="var(--c-accent)" />
      </g>

      <!-- step 3：并在 L2 两端 -->
      <g v-if="step >= 3">
        <g fill="none" stroke="var(--c-accent)" stroke-width="1.8" stroke-linecap="round">
          <path d="M465 45 V125 H486 M514 125 H535 V45" />
        </g>
        <CircuitMeter :x="500" :y="125" kind="v" :r="14" color="var(--c-accent)" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.figure {
  display: flex;
  justify-content: center;
  min-width: 0;
}

svg {
  display: block;
  width: min(100%, 720px);
  height: auto;
}
</style>
