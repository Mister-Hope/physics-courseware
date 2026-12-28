<!-- 4.5 光的衍射：单缝宽与波长之比改变时，屏上光强按单缝衍射强度规律变化的定性交互 -->
<template>
  <div class="swd">
    <div class="swd-screen">
      <svg
        class="swd-svg"
        viewBox="0 0 840 208"
        width="100%"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="单缝宽与波长之比改变时屏上光强分布"
      >
        <rect
          x="1"
          y="1"
          width="838"
          height="206"
          rx="12"
          fill="var(--c-neutral-900)"
          stroke="var(--c-border)"
          stroke-width="1.4"
        />
        <defs>
          <filter id="swd-bloom" x="-4%" y="-16%" width="108%" height="132%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <linearGradient id="swd-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#ffffff" stop-opacity="0.08" />
            <stop offset="0.3" stop-color="#ffffff" stop-opacity="0" />
            <stop offset="0.72" stop-color="#020617" stop-opacity="0" />
            <stop offset="1" stop-color="#020617" stop-opacity="0.32" />
          </linearGradient>
          <linearGradient id="swd-frame" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#e2e8f0" stop-opacity="0.16" />
            <stop offset="0.5" stop-color="#e2e8f0" stop-opacity="0" />
            <stop offset="1" stop-color="#020617" stop-opacity="0.4" />
          </linearGradient>
          <linearGradient id="swd-intensity" x1="0" y1="0" x2="1" y2="0">
            <stop
              v-for="(p, i) in stops"
              :key="i"
              :offset="p.offset"
              stop-color="var(--c-accent)"
              :stop-opacity="p.opacity"
            />
          </linearGradient>
        </defs>
        <rect
          x="20"
          y="26"
          width="800"
          height="156"
          rx="8"
          fill="url(#swd-intensity)"
          opacity="0.6"
          filter="url(#swd-bloom)"
        />
        <rect x="20" y="26" width="800" height="156" rx="8" fill="url(#swd-intensity)" />
        <rect
          x="20"
          y="26"
          width="800"
          height="156"
          rx="8"
          fill="url(#swd-shade)"
          pointer-events="none"
        />
        <rect
          x="20"
          y="26"
          width="800"
          height="156"
          rx="8"
          fill="none"
          stroke="url(#swd-frame)"
          stroke-width="1.2"
          pointer-events="none"
        />
        <line
          x1="20"
          y1="25.4"
          x2="820"
          y2="25.4"
          stroke="#e2e8f0"
          stroke-width="1"
          opacity="0.18"
        />
        <line
          x1="20"
          y1="195"
          x2="820"
          y2="195"
          stroke="var(--c-border)"
          stroke-width="1.2"
          opacity="0.6"
        />
      </svg>
    </div>
    <div class="swd-slider">
      <div class="swd-slider-head">
        <span class="swd-slider-label">缝宽与波长之比 <Latex tex="a/\lambda" /></span>
        <span class="swd-slider-value">{{ ratio.toFixed(2) }}</span>
      </div>
      <CourseSlider
        v-model="ratio"
        :min="1"
        :max="8"
        :step="0.25"
        layout="bare"
        aria-label="缝宽与波长之比"
        accent="gold"
      />
    </div>
    <div class="swd-meta">
      <span class="swd-status">{{ statusText }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

const ratio = ref(3);
const N = 181;

const stops = computed(() => {
  const r = ratio.value;
  const gain = 0.42 + 0.58 * Math.min(1, (r - 1) / 5);
  return Array.from({ length: N }, (_, i) => {
    const sinTheta = (-1 + (2 * i) / (N - 1)) * 0.8;
    const phase = Math.PI * r * sinTheta;
    const amplitude = Math.abs(phase) < 1e-7 ? 1 : Math.sin(phase) / phase;
    const intensity = amplitude * amplitude;
    const opacity = Math.max(0, intensity) ** 0.35 * gain;
    return { offset: i / (N - 1), opacity: Number(opacity.toFixed(3)) };
  });
});

const statusText = computed(() => {
  if (ratio.value <= 2.5) return "缝较窄：中央亮纹宽而暗";
  if (ratio.value >= 5) return "缝较宽：中央亮纹窄而亮";
  return "缝宽适中：条纹宽度居中";
});
</script>

<style scoped>
.swd {
  display: flex;
  flex-direction: column;
  gap: 0.34rem;
  width: 100%;
}

.swd-screen {
  overflow: hidden;
  width: 100%;
  border-radius: 0.7rem;
}

.swd-svg {
  display: block;
  width: 100%;
  height: auto;
}

.swd-slider {
  width: 100%;
}

.swd-slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;

  margin-bottom: -0.12rem;
  padding: 0 0.12rem;
}

.swd-slider-label {
  display: inline-flex;
  gap: 0.2rem;
  align-items: baseline;

  color: var(--c-text-dim);

  font-weight: 500;
  font-size: 1.02rem;
  line-height: 1.3;
  white-space: nowrap;
}

.swd-slider-label :deep(.katex) {
  font-size: 1em;
  line-height: 1;
}

.swd-slider-value {
  min-width: 4.2em;

  color: var(--c-text);

  font-weight: 600;
  font-size: 1.15rem;
  font-family: "JetBrains Mono", monospace;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.swd-meta {
  display: flex;
  align-items: baseline;
  justify-content: flex-end;

  min-height: 1.35rem;

  color: var(--c-text-dim);

  font-size: 0.9rem;
}

.swd-status {
  color: var(--c-accent-light);
}
</style>
