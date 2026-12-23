<script setup lang="ts">
/**
 * 第 15 页：电流表外接与内接的对比电路。 左：电压表只并在 R 两端，电流表在电压表支路之外（外接，测小电阻）。 右：电压表并在 R 与电流表串联的整体两端（内接，测大电阻）。 用共享
 * CircuitMeter / CircuitResistor 画元件，导线手画并止于元件两端。
 */
</script>

<template>
  <div class="figure">
    <svg
      viewBox="0 0 760 190"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="电流表外接与内接两种电路"
    >
      <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
        <!-- 外接：A 在干路，V 只与 R 并联 -->
        <path d="M 20 62 H 43" />
        <path d="M 73 62 H 126" />
        <path d="M 174 62 H 292" />
        <path d="M 126 62 V 132 H 139" />
        <path d="M 169 132 H 182 V 62" />
        <circle cx="126" cy="62" r="3" fill="var(--c-text)" stroke="none" />
        <circle cx="182" cy="62" r="3" fill="var(--c-text)" stroke="none" />

        <!-- 内接：A 与 R 串联，V 并在二者整体两端 -->
        <path d="M 408 62 H 442" />
        <path d="M 442 62 H 462" />
        <path d="M 510 62 H 524" />
        <path d="M 552 62 H 560" />
        <path d="M 590 62 H 692" />
        <path d="M 442 62 V 132 H 518" />
        <path d="M 548 132 H 560 V 62" />
        <circle cx="442" cy="62" r="3" fill="var(--c-text)" stroke="none" />
        <circle cx="560" cy="62" r="3" fill="var(--c-text)" stroke="none" />
      </g>

      <CircuitMeter :x="88" :y="62" kind="a" :r="14" />
      <CircuitResistor :x="150" :y="62" label="R" :length="48" />
      <CircuitMeter :x="154" :y="132" kind="v" :r="14" />

      <CircuitResistor :x="486" :y="62" label="R" :length="48" />
      <CircuitMeter :x="538" :y="62" kind="a" :r="14" />
      <CircuitMeter :x="533" :y="132" kind="v" :r="14" />

      <text
        x="156"
        y="28"
        text-anchor="middle"
        font-size="17"
        font-weight="600"
        fill="var(--c-accent-2)"
      >
        外接
      </text>
      <text x="160" y="176" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">
        V 只测 R 两端电压
      </text>
      <text
        x="550"
        y="28"
        text-anchor="middle"
        font-size="17"
        font-weight="600"
        fill="var(--c-accent)"
      >
        内接
      </text>
      <text x="550" y="176" text-anchor="middle" font-size="16" fill="var(--c-text-dim)">
        V 测 R 与 A 的总电压
      </text>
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
  width: 100%;
  height: auto;
}
</style>
