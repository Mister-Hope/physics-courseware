<!-- 光谱中的吸收线：天体远离时向红端移动（红移），靠近时向蓝端移动（蓝移） -->
<template>
  <svg viewBox="0 0 660 236" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="dp-spectrum-frame" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#7c3aed" />
        <stop offset="0.25" stop-color="#3b82f6" />
        <stop offset="0.5" stop-color="#22c55e" />
        <stop offset="0.75" stop-color="#eab308" />
        <stop offset="1" stop-color="#ef4444" />
      </linearGradient>
      <linearGradient id="dp-spectrum-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.16" />
        <stop offset="0.45" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.18" />
      </linearGradient>
      <filter id="dp-spectrum-line-glow" x="-80%" y="-40%" width="260%" height="180%">
        <feGaussianBlur stdDeviation="2.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    <text x="118" y="22" font-size="15" fill="#93c5fd">蓝端</text>
    <text x="600" y="22" font-size="15" text-anchor="end" fill="#fca5a5">红端</text>

    <g v-for="row in rows" :key="row.key">
      <text x="12" :y="row.y - 20" font-size="16" fill="var(--c-text)">{{ row.label }}</text>

      <rect x="114" :y="row.y - 17" width="492" height="34" rx="7" fill="#0b1220" opacity="0.55" />
      <rect x="116" :y="row.y - 15" width="488" height="30" rx="5" fill="url(#dp-spectrum-frame)" opacity="0.42" />
      <rect x="116" :y="row.y - 15" width="488" height="30" rx="5" fill="url(#dp-spectrum-sheen)" />
      <rect x="116" :y="row.y - 15" width="488" height="30" rx="5" fill="none" stroke="#cbd5e1" stroke-opacity="0.22" stroke-width="1" />

      <!-- 静止光源 / 实验室中的谱线位置 -->
      <line
        v-for="x in row.rest"
        :key="`rest-${x}`"
        :x1="x"
        :y1="row.y - 15"
        :x2="x"
        :y2="row.y + 15"
        stroke="#f8fafc"
        stroke-width="1.7"
        opacity="0.68"
        stroke-dasharray="2 4"
      />

      <!-- 该天体谱线：点击后从原位置滑向移动后的位置，并保留色标 -->
      <g class="dp-spec-shift" :class="{ 'is-shown': showShift }" filter="url(#dp-spectrum-line-glow)">
        <line
          v-for="x in row.rest"
          :key="`move-${x}`"
          class="dp-spec-shift-line"
          :x1="x"
          :y1="row.y - 15"
          :x2="x"
          :y2="row.y + 15"
          :stroke="row.color"
          stroke-width="3.2"
          :style="{ transform: `translateX(${showShift ? row.dx : 0}px)` }"
        />
      </g>

      <text class="dp-spec-tip" :class="{ 'is-shown': showShift }" :x="row.tipX" :y="row.y + 34" :fill="row.color" font-size="16" text-anchor="middle">
        {{ row.label2 }}
      </text>
    </g>

    <g transform="translate(118, 228)" font-size="14" fill="var(--c-text-dim)">
      <line x1="0" y1="-5" x2="24" y2="-5" stroke="#f8fafc" stroke-width="1.7" opacity="0.68" stroke-dasharray="2 4" />
      <text x="31" y="0">静止时</text>
      <line x1="112" y1="-5" x2="136" y2="-5" stroke="#e2a846" stroke-width="3" />
      <text x="143" y="0">该天体的谱线</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
const { showShift = false } = defineProps<{ showShift?: boolean }>();

interface Row {
  key: string;
  label: string;
  label2: string;
  y: number;
  rest: number[];
  dx: number;
  color: string;
  tipX: number;
}

const rows: Row[] = [
  {
    key: "away",
    label: "远离我们",
    label2: "红移",
    y: 88,
    rest: [238, 362, 486],
    dx: 32,
    color: "#fb7185",
    tipX: 580,
  },
  {
    key: "near",
    label: "靠近我们",
    label2: "蓝移",
    y: 172,
    rest: [238, 362, 486],
    dx: -32,
    color: "#60a5fa",
    tipX: 505,
  },
];
</script>

<style scoped>
.dp-spec-shift,
.dp-spec-tip {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.3s ease,
    visibility 0.3s ease;
}

.dp-spec-shift.is-shown,
.dp-spec-tip.is-shown {
  opacity: 1;
  visibility: visible;
}

.dp-spec-shift-line {
  transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
}
</style>
