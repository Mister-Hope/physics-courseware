<script setup lang="ts">
/** 欧姆挡原理：表内电源 E、调零电阻 R0、表头 G 与待测电阻 Rx 构成闭合回路。 黑表笔 B 接表内电源正极（正极经外部 Rx 流向红表笔 A，再经表头回到电源负极）。 短接 A、B 时 Rx=0，电流最大；接入 Rx 后电流减小，指针向左偏。 */
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="欧姆挡内部电路：电源、调零电阻、表头与待测电阻串联">
      <defs>
        <filter id="om-soft" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <linearGradient id="om-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.09" />
          <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <rect x="20" y="14" width="560" height="152" rx="12" fill="url(#om-box)" stroke="var(--c-border)" stroke-width="1.4" stroke-dasharray="5 5" />
      <g fill="none" stroke="var(--c-text)" stroke-width="5" stroke-linecap="round" opacity="0.07">
        <path d="M70 66 V105 M70 121 V160" />
        <path d="M70 66 H152 M208 66 H288 M332 66 H530" />
        <path d="M70 160 H530" />
        <path d="M530 66 H660 V79 M660 133 V160 H530" />
      </g>
      <circle cx="310" cy="66" r="30" fill="var(--c-sky)" opacity="0.2" filter="url(#om-soft)" />
      <rect x="640" y="72" width="40" height="68" rx="16" fill="var(--c-accent)" opacity="0.22" filter="url(#om-soft)" />
      <path
        class="om-flow"
        d="M 76 160 H 656 V 70 H 70 V 105 M 70 121 V 160"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="3.4"
        stroke-linecap="round"
        stroke-dasharray="1 26"
        opacity="0.9"
      />
      <text x="36" y="38" font-size="15" fill="var(--c-text-dim)">表内电路</text>

      <g fill="none" stroke="var(--c-text)" stroke-width="1.6" stroke-linecap="round">
        <path d="M70 66 V105 M70 121 V160" />
        <path d="M70 66 H152 M208 66 H288 M332 66 H530" />
        <path d="M70 160 H530" />
        <path d="M530 66 H660 V79 M660 133 V160 H530" />
        <circle cx="530" cy="66" r="3.2" fill="var(--c-text)" stroke="none" />
        <circle cx="530" cy="160" r="3.2" fill="var(--c-text)" stroke="none" />
      </g>

      <CircuitBattery :x="70" :y="113" orientation="vertical" flip emf="E" />
      <CircuitResistor :x="180" :y="66" :length="56" />
      <Galvanometer :x="310" :y="66" :r="22" :angle="0" letter="G" />
      <CircuitResistor :x="660" :y="106" orientation="vertical" :length="54" />

      <text x="180" y="44" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="17" fill="var(--c-text)">
        R<tspan baseline-shift="sub" font-size="12">0</tspan>
      </text>
      <text x="680" y="111" font-family="KaTeX_Math" font-style="italic" font-size="18" fill="var(--c-text)">
        R<tspan baseline-shift="sub" font-size="12">x</tspan>
      </text>
      <text x="540" y="57" font-size="14" fill="var(--c-danger)">红表笔 A</text>
      <text x="540" y="181" font-size="14" fill="var(--c-text)">黑表笔 B</text>
    </svg>
  </div>
</template>

<style scoped>
.om-flow {
  animation: om-flow 1.6s linear infinite;
}

@keyframes om-flow {
  from {
    stroke-dashoffset: 0;
  }

  to {
    stroke-dashoffset: -27;
  }
}

.figure {
  display: flex;
  justify-content: center;
  min-width: 0;
}

svg {
  display: block;
  width: min(100%, 630px);
  height: auto;
}
</style>
