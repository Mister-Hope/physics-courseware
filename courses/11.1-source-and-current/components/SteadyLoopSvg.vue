<script setup lang="ts">
/**
 * 第 6 页配图：电源、开关、小灯泡与电流表组成的回路（电路元件一律用共享 Circuit* 符号，不手画）。 电流表放在下方水平导线上，读数 0.30 A 写在导线外侧的正下方；电源极板间距收窄（默认 16 → 12），免得符号显得"胖"。 电流表读数保持 0.30 A ——
 * 用"指针稳定"表示恒定电流；本节不涉及欧姆定律，读数不给出计算过程。
 */
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 460 230" width="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sl-bulb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.5" />
          <stop offset="55%" stop-color="var(--c-accent)" stop-opacity="0.16" />
          <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="sl-meter-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.35" />
          <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0" />
        </radialGradient>
      </defs>
      <!-- 导线：手画，止于各元件两端 -->
      <g fill="none" stroke="var(--c-text)" stroke-width="5" stroke-linecap="round" opacity="0.09">
        <path d="M 70 48 V 108" />
        <path d="M 70 120 V 170" />
        <path d="M 70 48 H 228" />
        <path d="M 252 48 H 390" />
        <path d="M 70 170 H 160" />
        <path d="M 200 170 H 294" />
        <path d="M 326 170 H 390" />
        <path d="M 390 48 V 170" />
      </g>
      <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
        <path d="M 70 48 V 108" />
        <path d="M 70 120 V 170" />
        <path d="M 70 48 H 228" />
        <path d="M 252 48 H 390" />
        <path d="M 70 170 H 160" />
        <path d="M 200 170 H 294" />
        <path d="M 326 170 H 390" />
        <path d="M 390 48 V 170" />
      </g>
      <!-- 恒定电流：沿回路流动的粒子（方向与 I 一致：电源正极 → 上边向右 → 下边向左） -->
      <g class="sl-flow" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.01 17" opacity="0.75">
        <path d="M 70 106 V 50" />
        <path d="M 254 48 H 388" />
        <path d="M 390 50 V 168" />
        <path d="M 388 170 H 328" />
        <path d="M 200 170 H 292" />
        <path d="M 68 170 H 162" />
        <path d="M 70 168 V 122" />
      </g>
      <!-- 电流方向：从电源正极（上极板）流出，沿上边导线向右 -->
      <CourseArrow :from="{ x: 278, y: 48 }" :to="{ x: 366, y: 48 }" stroke="var(--c-accent)" :stroke-width="2.4" label="I" :label-dy="-12" />
      <!-- 元件 -->
      <circle cx="240" cy="48" r="30" fill="url(#sl-bulb-glow)" class="sl-halo" />
      <CircuitBattery :x="70" :y="114" orientation="vertical" polarity :plate-gap="12" />
      <CircuitBulb :x="240" :y="48" label="L" />
      <CircuitSwitch :x="180" :y="170" :open="false" label="S" />
      <circle cx="310" cy="170" r="28" fill="url(#sl-meter-glow)" />
      <CircuitMeter :x="310" :y="170" kind="a" />
      <!-- 电流表读数：写在下方导线外侧 -->
      <rect x="282" y="196" width="56" height="28" rx="8" fill="rgba(226,168,70,0.12)" stroke="var(--c-accent)" stroke-width="1.2" />
      <text x="310" y="215" text-anchor="middle" font-family="KaTeX_Main" font-size="14" fill="var(--c-accent)">0.30 A</text>
    </svg>
  </div>
</template>

<style scoped>
.sl-flow {
  animation: sl-flow 1.6s linear infinite;
}

.sl-halo {
  animation: sl-halo 2.6s ease-in-out infinite;
}

@keyframes sl-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -34;
  }
}

@keyframes sl-halo {
  0%,
  100% {
    opacity: 0.75;
  }

  50% {
    opacity: 1;
  }
}
</style>
