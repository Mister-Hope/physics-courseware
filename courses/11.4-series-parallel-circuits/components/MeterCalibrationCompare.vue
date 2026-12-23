<script setup lang="ts">
/**
 * 电表校准的对比接法。 左：改装电压表与标准电压表并联，接分压电路的输出，逐点比较同一电压下的读数。 右：改装电流表与标准电流表串联，逐点比较同一电流下的读数。 电表使用共享
 * CircuitMeter；导线手画并止于表盘圆周。
 */
</script>

<template>
  <div class="figure">
    <svg
      viewBox="0 0 760 190"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="电压表并联校准与电流表串联校准"
    >
      <!-- 左：两只电压表并联 -->
      <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
        <circle cx="26" cy="48" r="3" fill="var(--c-text)" stroke="none" />
        <circle cx="26" cy="148" r="3" fill="var(--c-text)" stroke="none" />
        <path d="M26 48 H 330 M26 148 H 330" />
        <path d="M145 48 V 76 M145 120 V 148" />
        <path d="M265 48 V 76 M265 120 V 148" />
        <circle cx="145" cy="48" r="3" fill="var(--c-text)" stroke="none" />
        <circle cx="265" cy="48" r="3" fill="var(--c-text)" stroke="none" />

        <!-- 右：两只电流表串联 -->
        <circle cx="418" cy="84" r="3" fill="var(--c-text)" stroke="none" />
        <circle cx="722" cy="84" r="3" fill="var(--c-text)" stroke="none" />
        <path d="M418 84 H 495 M535 84 H 602 M642 84 H 722" />
      </g>
      <CircuitMeter :x="145" :y="98" kind="v" :r="16" />
      <CircuitMeter :x="265" :y="98" kind="v" :r="16" />
      <CircuitMeter :x="515" :y="84" kind="a" :r="16" />
      <CircuitMeter :x="622" :y="84" kind="a" :r="16" />

      <text x="145" y="142" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">
        标准电压表
      </text>
      <text x="265" y="142" text-anchor="middle" font-size="15" fill="var(--c-accent)">
        改装电压表
      </text>
      <text x="515" y="128" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">
        标准电流表
      </text>
      <text x="622" y="128" text-anchor="middle" font-size="15" fill="var(--c-accent)">
        改装电流表
      </text>

      <text x="26" y="26" font-size="14" fill="var(--c-text-dim)">接分压输出</text>
      <text x="418" y="50" font-size="14" fill="var(--c-text-dim)">接限流电路</text>
      <text
        x="180"
        y="180"
        text-anchor="middle"
        font-size="16"
        font-weight="600"
        fill="var(--c-accent-2)"
      >
        并联：比较同一电压下的读数
      </text>
      <text
        x="570"
        y="180"
        text-anchor="middle"
        font-size="16"
        font-weight="600"
        fill="var(--c-accent-2)"
      >
        串联：比较同一电流下的读数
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
  width: min(100%, 660px);
  height: auto;
}
</style>
