<!-- 第 4 页：测量头交互——转动手轮，分划板中心刻线平移；对准亮纹中心时读取位置 -->
<template>
  <div class="mh-lab">
    <svg
      class="mh-svg"
      viewBox="0 0 760 250"
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mh-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1d2b45" stop-opacity="0.86" />
          <stop offset="0.5" stop-color="#0d1729" stop-opacity="0.78" />
          <stop offset="1" stop-color="#070d18" stop-opacity="0.92" />
        </linearGradient>
        <linearGradient id="mh-ring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#cbd5e1" />
          <stop offset="0.32" stop-color="#64748b" />
          <stop offset="0.68" stop-color="#94a3b8" />
          <stop offset="1" stop-color="#334155" />
        </linearGradient>
        <linearGradient id="mh-wheel-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fde68a" stop-opacity="0.9" />
          <stop offset="0.5" stop-color="#e2a846" stop-opacity="0.36" />
          <stop offset="1" stop-color="#92400e" stop-opacity="0.75" />
        </linearGradient>
        <radialGradient id="mh-wheel-face" cx="42%" cy="34%" r="76%">
          <stop offset="0" stop-color="#31445f" />
          <stop offset="0.62" stop-color="#162133" />
          <stop offset="1" stop-color="#0a1220" />
        </radialGradient>
        <radialGradient id="mh-knob" cx="38%" cy="32%" r="76%">
          <stop offset="0" stop-color="#e2a846" stop-opacity="0.72" />
          <stop offset="0.45" stop-color="#3b2f1f" />
          <stop offset="1" stop-color="#0f172a" />
        </radialGradient>
        <radialGradient id="mh-soft-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#d9f99d" stop-opacity="0.85" />
          <stop offset="0.6" stop-color="#7ee787" stop-opacity="0.3" />
          <stop offset="1" stop-color="#7ee787" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="mh-vignette" cx="50%" cy="46%" r="54%">
          <stop offset="0.56" stop-color="#020617" stop-opacity="0" />
          <stop offset="0.86" stop-color="#020617" stop-opacity="0.45" />
          <stop offset="1" stop-color="#020617" stop-opacity="0.92" />
        </radialGradient>
        <radialGradient id="mh-aligned-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.22" />
          <stop offset="0.55" stop-color="#2dd4bf" stop-opacity="0.08" />
          <stop offset="1" stop-color="#2dd4bf" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="mh-fringe-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#4ade80" />
          <stop offset="0.5" stop-color="#eaffc4" />
          <stop offset="1" stop-color="#4ade80" />
        </linearGradient>
        <linearGradient id="mh-rail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#dbeafe" stop-opacity="0.8" />
          <stop offset="1" stop-color="#60a5fa" stop-opacity="0.2" />
        </linearGradient>
        <clipPath id="mh-field-clip">
          <circle cx="156" cy="122" r="86" />
        </clipPath>
      </defs>

      <!-- 仪器面板 -->
      <rect
        x="14"
        y="10"
        width="732"
        height="224"
        rx="30"
        fill="url(#mh-panel)"
        stroke="#94a3b8"
        stroke-opacity="0.24"
        stroke-width="1.4"
      />
      <line
        x1="48"
        y1="12.5"
        x2="712"
        y2="12.5"
        stroke="#e2e8f0"
        stroke-opacity="0.2"
        stroke-width="1"
      />
      <g fill="#334155" stroke="#64748b" stroke-width="0.8">
        <circle cx="38" cy="34" r="3.2" />
        <circle cx="722" cy="34" r="3.2" />
        <circle cx="38" cy="210" r="3.2" />
        <circle cx="722" cy="210" r="3.2" />
      </g>

      <!-- 目镜视野：按干涉强度 cos² 逐条绘制亮暗条纹 -->
      <circle cx="156" cy="122" r="86" fill="#060c18" />
      <g
        clip-path="url(#mh-field-clip)"
        style="filter: drop-shadow(0 0 4px rgb(126 231 135 / 35%))"
      >
        <rect
          v-for="(band, index) in fringeBands"
          :key="index"
          :x="band.x"
          y="30"
          width="1.55"
          height="184"
          fill="url(#mh-fringe-fill)"
          :opacity="band.opacity"
        />
        <rect x="70" y="73" width="172" height="98" fill="url(#mh-soft-glow)" opacity="0.22" />
        <circle cx="156" cy="122" r="86" fill="url(#mh-vignette)" />
        <path
          d="M 78 84 A 86 86 0 0 1 148 37"
          fill="none"
          stroke="#e2e8f0"
          stroke-width="7"
          stroke-linecap="round"
          opacity="0.11"
        />
        <!-- 分划板中心刻线 -->
        <g :transform="`translate(${reticleX} 0)`">
          <line x1="0" y1="30" x2="0" y2="214" stroke="#60a5fa" stroke-width="6" opacity="0.2" />
          <line x1="0" y1="30" x2="0" y2="214" stroke="#93c5fd" stroke-width="1.8" />
          <path d="M -5.5 41 L 5.5 41 L 0 51 Z" fill="#93c5fd" />
        </g>
      </g>
      <circle
        cx="156"
        cy="122"
        r="96"
        fill="none"
        stroke="#0f172a"
        stroke-width="8"
        opacity="0.7"
      />
      <circle cx="156" cy="122" r="95" fill="none" stroke="url(#mh-ring)" stroke-width="5" />
      <path
        d="M 68 78 A 95 95 0 0 1 139 27"
        fill="none"
        stroke="#f8fafc"
        stroke-width="2"
        stroke-linecap="round"
        opacity="0.4"
      />
      <circle
        cx="156"
        cy="122"
        r="86"
        fill="none"
        stroke="#e2a846"
        stroke-opacity="0.4"
        stroke-width="1.4"
      />

      <!-- 分划板位置示意 -->
      <text
        x="384"
        y="82"
        text-anchor="middle"
        font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif"
        font-size="16.5"
        font-weight="500"
        fill="#cbd5e1"
      >
        分划板
      </text>
      <rect
        x="296"
        y="94"
        width="176"
        height="56"
        rx="12"
        fill="#0b1220"
        stroke="#475569"
        stroke-width="1.4"
      />
      <rect
        x="302"
        y="99"
        width="164"
        height="46"
        rx="8"
        fill="none"
        stroke="#94a3b8"
        stroke-opacity="0.12"
      />
      <line
        x1="308"
        y1="122"
        x2="460"
        y2="122"
        stroke="#475569"
        stroke-width="1.4"
        stroke-dasharray="4 5"
        opacity="0.8"
      />
      <line
        :x1="rackX"
        y1="102"
        :x2="rackX"
        y2="142"
        stroke="#93c5fd"
        stroke-width="3.4"
        stroke-linecap="round"
      />
      <circle :cx="rackX" cy="122" r="5" fill="#93c5fd" :opacity="aligned ? 1 : 0.45" />
      <circle v-if="aligned" cx="384" cy="122" r="40" fill="url(#mh-aligned-glow)" />

      <!-- 手轮：转过的刻度随读数变化 -->
      <circle
        cx="608"
        cy="122"
        r="79"
        fill="none"
        stroke="#1e293b"
        stroke-width="7"
        opacity="0.8"
      />
      <circle cx="608" cy="122" r="79" fill="none" stroke="url(#mh-ring)" stroke-width="4" />
      <circle v-if="aligned" cx="608" cy="122" r="95" fill="url(#mh-aligned-glow)" />
      <path
        d="M 541 89 A 79 79 0 0 1 588 44"
        fill="none"
        stroke="#f8fafc"
        stroke-width="2.2"
        stroke-linecap="round"
        opacity="0.28"
      />
      <g :transform="`rotate(${handAngle} 608 122)`">
        <circle
          cx="608"
          cy="122"
          r="70"
          fill="url(#mh-wheel-face)"
          stroke="url(#mh-wheel-rim)"
          stroke-width="2"
        />
        <line
          v-for="tick in 60"
          :key="tick"
          x1="608"
          :y1="54"
          x2="608"
          :y2="tick % 5 === 0 ? 41 : 47"
          :stroke="tick % 5 === 0 ? '#e2a846' : '#cbd5e1'"
          :stroke-width="tick % 5 === 0 ? 2.4 : 1.4"
          :opacity="tick % 5 === 0 ? 0.95 : 0.5"
          :transform="`rotate(${tick * 6} 608 122)`"
        />
        <line
          v-for="spoke in [0, 90, 180, 270]"
          :key="spoke"
          x1="608"
          y1="122"
          x2="608"
          y2="54"
          stroke="#94a3b8"
          stroke-width="2"
          opacity="0.28"
          :transform="`rotate(${spoke} 608 122)`"
        />
        <circle cx="608" cy="122" r="17" fill="#0f172a" opacity="0.8" />
        <circle cx="608" cy="122" r="15" fill="url(#mh-knob)" stroke="#e2a846" stroke-width="1.6" />
        <circle cx="605" cy="118" r="2.2" fill="#fde68a" opacity="0.55" />
      </g>
      <!-- 固定指示标记 -->
      <path d="M 601 36 L 615 36 L 608 48 Z" fill="#e2a846" />

      <g
        font-family="'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif"
        font-size="17"
        font-weight="500"
        fill="#dbe4f0"
        text-anchor="middle"
      >
        <text x="156" y="242">目镜视野</text>
        <text x="608" y="242">手轮</text>
      </g>
    </svg>

    <div class="mh-console">
      <div class="mh-state" :class="{ 'is-aligned': aligned }" data-role="state">
        <span class="mh-state-dot" />
        <span class="mh-state-text">{{
          aligned ? "刻线已对准亮纹中心" : "刻线未对准亮纹中心"
        }}</span>
      </div>
      <div class="mh-slider">
        <CourseSlider
          v-model="reading"
          :min="12"
          :max="22.4"
          :step="0.01"
          layout="bare"
          aria-label="转动手轮，移动分划板刻线"
        />
      </div>
      <div class="mh-readout" :class="{ 'is-aligned': aligned }" data-role="readout">
        <span class="mh-readout-label">读数</span>
        <span class="mh-readout-value"
          ><Latex :tex="`x = ${reading.toFixed(2)}\\ \\text{mm}`"
        /></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

// 与下一页示例数据同一组参数：d = 0.30 mm，l = 1.20 m，λ = 545 nm
const D_MM = 0.3;
const L_MM = 1200;
const LAMBDA_NM = 545;
// 相邻亮纹间距 Δx = lλ/d：l、d 均用 mm，λ 先换算成 mm，结果单位 mm
const spacing = computed(() => (L_MM * (LAMBDA_NM * 1e-6)) / D_MM);
const FIRST = 12.6; // 第 1 条亮纹读数（位置零点由仪器安装确定）

// 视野中心与第 3 条亮纹（读数 FIRST + 2Δx）重合，保证刻线、条纹与读数共用同一坐标
const VIEW_CENTER = computed(() => FIRST + 2 * spacing.value);
const PX_PER_MM = 14;
const CX = 156;

const reading = ref(18.9); // 初始刻意稍偏，未对准亮纹中心

const readingToPx = (value: number): number => CX + (value - VIEW_CENTER.value) * PX_PER_MM;
const reticleX = computed(() => readingToPx(reading.value));

const nearestCenter = computed(
  () => FIRST + Math.round((reading.value - FIRST) / spacing.value) * spacing.value,
);
const aligned = computed(() => Math.abs(reading.value - nearestCenter.value) <= 0.025);

// 视场到读数的映射、读数到位移的映射（手轮转一圈多一点覆盖整个读数范围）
const handAngle = computed(() => (reading.value - FIRST) * 24 + 8);
const rackX = computed(() => 384 + (reading.value - VIEW_CENTER.value) * 9.2);

const fringeBands = computed(() => {
  const bands: { x: number; opacity: number }[] = [];
  for (let px = CX - 87; px <= CX + 87; px += 1.2) {
    const position = VIEW_CENTER.value + (px - CX) / PX_PER_MM;
    const intensity = Math.cos((Math.PI * (position - FIRST)) / spacing.value) ** 2;
    bands.push({ x: px - 0.72, opacity: 0.07 + 0.9 * intensity ** 0.78 });
  }
  return bands;
});
</script>

<style scoped>
.mh-lab {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mh-svg {
  display: block;
  width: min(100%, 720px);
  margin-inline: auto;
}

.mh-console {
  display: grid;
  grid-template-columns: minmax(11.2rem, auto) minmax(0, 1fr) 11.2rem;
  gap: 0.8rem;
  align-items: center;

  width: min(100%, 720px);
  margin-inline: auto;
}

.mh-state {
  display: flex;
  gap: 0.45rem;
  align-items: center;

  color: #f8c77b;

  font-size: 0.86rem;
  line-height: 1.25;
  white-space: nowrap;
}

.mh-state.is-aligned {
  color: #5eead4;
}

.mh-state-dot {
  flex: none;

  width: 0.46rem;
  height: 0.46rem;
  border-radius: 999px;

  background: currentcolor;
  box-shadow: 0 0 0.6rem currentcolor;
}

.mh-slider {
  min-width: 0;
}

.mh-readout {
  display: flex;
  gap: 0.45rem;
  align-items: baseline;
  justify-content: flex-end;

  color: #dbe4f0;

  font-size: 0.88rem;
  white-space: nowrap;
}

.mh-readout.is-aligned {
  color: #99f6e4;
}

.mh-readout-label {
  color: #94a3b8;
  font-size: 0.8rem;
}

.mh-readout-value {
  display: inline-block;
  min-width: 7.4rem;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
</style>
