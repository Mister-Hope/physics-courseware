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
        fill="#0b1222"
        fill-opacity="0.58"
        stroke="#94a3b8"
        stroke-opacity="0.24"
        stroke-width="1.4"
      />

      <!-- 目镜视野：按干涉强度 cos² 逐条绘制亮暗条纹 -->
      <circle cx="156" cy="122" r="86" fill="#060c18" />
      <g clip-path="url(#mh-field-clip)">
        <rect
          v-for="(band, index) in fringeBands"
          :key="index"
          :x="band.x"
          y="30"
          width="1.55"
          height="184"
          fill="#7ee787"
          :opacity="band.opacity"
        />
        <rect x="70" y="73" width="172" height="98" fill="url(#mh-soft-glow)" opacity="0.22" />
        <!-- 分划板中心刻线 -->
        <g :transform="`translate(${reticleX} 0)`">
          <line x1="0" y1="30" x2="0" y2="214" stroke="#93c5fd" stroke-width="1.8" />
          <path d="M -5.5 41 L 5.5 41 L 0 51 Z" fill="#93c5fd" />
        </g>
      </g>
      <circle cx="156" cy="122" r="95" fill="none" stroke="#64748b" stroke-width="5" />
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
        fill="#0f172a"
        stroke="#475569"
        stroke-width="1.4"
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
      <circle v-if="aligned" cx="384" cy="122" r="35" fill="#2dd4bf" opacity="0.09" />

      <!-- 手轮：转过的刻度随读数变化 -->
      <circle cx="608" cy="122" r="79" fill="none" stroke="#64748b" stroke-width="4" />
      <circle v-if="aligned" cx="608" cy="122" r="89" fill="#2dd4bf" opacity="0.08" />
      <g :transform="`rotate(${handAngle} 608 122)`">
        <circle
          cx="608"
          cy="122"
          r="70"
          fill="#142033"
          stroke="#e2a846"
          stroke-opacity="0.68"
          stroke-width="1.8"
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
        <circle cx="608" cy="122" r="15" fill="#1e293b" stroke="#e2a846" stroke-width="1.6" />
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
