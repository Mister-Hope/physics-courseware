<script setup lang="ts">
/** 第 9 页：探究平抛运动水平分运动的装置（教材图 5.3-3）。 斜槽末端水平、白纸与复写纸固定在竖直背板上、可上下调节的水平挡板 N（教材上挡板严格水平）； step 1 标斜槽与小球，step 2 标纸与背板，step 3 标挡板与印迹。 */
const { step = 0 } = defineProps<{ step?: number }>();

/** 小球离开斜槽时的球心位置；水平挡板的高度；轨迹与挡板的交点就是印迹 */
const RELEASE = { x: 214, y: 123 };
const SPAN_X = 160;
const SPAN_Y = 110;
const PLATE_Y = 216;
const PLATE_FROM = 300;
const PLATE_TO = 450;
const IMPACT_T = Math.sqrt((PLATE_Y - RELEASE.y) / SPAN_Y);
const pathD = ((): string => {
  const points = Array.from({ length: 25 }, (_, i) => {
    const t = (IMPACT_T * i) / 24;

    return { x: RELEASE.x + SPAN_X * t, y: RELEASE.y + SPAN_Y * t * t };
  });

  return points.map((point, i) => `${i === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
})();
const IMPACT = { x: RELEASE.x + SPAN_X * IMPACT_T, y: PLATE_Y };
</script>

<template>
  <svg
    viewBox="0 0 520 360"
    width="100%"
    style="max-width: 540px"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="探究平抛运动水平分运动：斜槽、小球、竖直背板与水平挡板"
  >
    <defs>
      <linearGradient id="cdsBoard" x1="196" y1="26" x2="486" y2="332" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-surface)" />
        <stop offset="55%" stop-color="var(--c-surface-solid)" />
        <stop offset="100%" stop-color="var(--c-bg)" />
      </linearGradient>
      <linearGradient id="cdsPaper" x1="212" y1="42" x2="470" y2="316" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.1" />
        <stop offset="55%" stop-color="#ffffff" stop-opacity="0.035" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.075" />
      </linearGradient>
      <linearGradient id="cdsCopy" x1="212" y1="42" x2="470" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.46" />
        <stop offset="50%" stop-color="#a78bfa" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.42" />
      </linearGradient>
      <linearGradient id="cdsChute" x1="52" y1="48" x2="214" y2="146" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-neutral-500)" />
        <stop offset="48%" stop-color="var(--c-neutral-300)" />
        <stop offset="100%" stop-color="var(--c-neutral-500)" />
      </linearGradient>
      <linearGradient id="cdsPlate" x1="300" y1="216" x2="450" y2="216" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="var(--c-accent)" />
        <stop offset="50%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
      <radialGradient id="cdsBall" cx="35%" cy="30%" r="78%">
        <stop offset="0%" stop-color="#e0f2fe" />
        <stop offset="38%" stop-color="var(--c-velocity-light)" />
        <stop offset="80%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="#1e3a8a" />
      </radialGradient>
      <radialGradient id="cdsBallHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.4" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="cdsImpact" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-force)" stop-opacity="0.5" />
        <stop offset="100%" stop-color="var(--c-force)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- 竖直背板：板面暗色渐变 + 四角螺钉 + 纸面轻微反光 -->
    <rect
      x="196"
      y="26"
      width="290"
      height="306"
      rx="10"
      fill="url(#cdsBoard)"
      stroke="color-mix(in srgb, var(--c-text-dim) 55%, transparent)"
      stroke-width="2"
    />
    <rect
      x="212"
      y="42"
      width="258"
      height="274"
      fill="url(#cdsPaper)"
      stroke="color-mix(in srgb, var(--c-text-dim) 50%, transparent)"
      stroke-width="1.6"
      stroke-dasharray="7 5"
    />
    <!-- 复写纸 / 白纸上缘：紫色薄层 + 高光 -->
    <rect x="212" y="42" width="258" height="20" fill="url(#cdsCopy)" />
    <line x1="214" y1="43" x2="468" y2="43" stroke="#ddd6fe" stroke-width="1.2" opacity="0.6" />
    <g fill="var(--c-neutral-500)" stroke="var(--c-neutral-600)" stroke-width="0.8">
      <circle cx="206" cy="36" r="2.6" />
      <circle cx="476" cy="36" r="2.6" />
      <circle cx="206" cy="322" r="2.6" />
      <circle cx="476" cy="322" r="2.6" />
    </g>

    <!-- 斜槽 M：拖影柔光 + 金属槽身 + 亮边 -->
    <path
      d="M 52 62 L 176 132 L 212 132"
      fill="none"
      stroke="var(--c-velocity)"
      stroke-width="17"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.16"
    />
    <path d="M 52 62 L 176 132 L 212 132" fill="none" stroke="url(#cdsChute)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" />
    <path
      d="M 52 62 L 176 132 L 212 132"
      fill="none"
      stroke="color-mix(in srgb, var(--c-bg-soft) 85%, transparent)"
      stroke-width="5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path d="M 52 56 L 176 126" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.5" />
    <path d="M 176 126 L 204 126" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.5" />
    <!-- 槽口小球：柔光 + 立体球 + 镜面高光 -->
    <circle cx="196" cy="121" r="19" fill="url(#cdsBallHalo)" class="cds-pulse" />
    <circle cx="196" cy="121" r="10" fill="url(#cdsBall)" stroke="var(--c-velocity-light)" stroke-width="1.6" />
    <ellipse cx="192.4" cy="117.4" rx="3" ry="2" fill="#ffffff" opacity="0.78" />

    <!-- 平抛轨迹预告 -->
    <path :d="pathD" fill="none" stroke="var(--c-accent)" stroke-width="7" opacity="0.14" stroke-linecap="round" />
    <path
      :d="pathD"
      fill="none"
      stroke="color-mix(in srgb, var(--c-accent) 80%, transparent)"
      stroke-width="2.2"
      stroke-dasharray="9 6"
      stroke-linecap="round"
    />

    <!-- 水平挡板 N：投影 + 金属渐变 + 上沿反光 -->
    <line :x1="PLATE_FROM" :y1="PLATE_Y + 5" :x2="PLATE_TO" :y2="PLATE_Y + 5" stroke="#020617" stroke-width="8" stroke-linecap="round" opacity="0.5" />
    <line :x1="PLATE_FROM" :y1="PLATE_Y" :x2="PLATE_TO" :y2="PLATE_Y" stroke="var(--c-accent)" stroke-width="16" stroke-linecap="round" opacity="0.14" />
    <line :x1="PLATE_FROM" :y1="PLATE_Y" :x2="PLATE_TO" :y2="PLATE_Y" stroke="url(#cdsPlate)" stroke-width="8.5" stroke-linecap="round" />
    <line
      :x1="PLATE_FROM + 5"
      :y1="PLATE_Y - 2.4"
      :x2="PLATE_TO - 5"
      :y2="PLATE_Y - 2.4"
      stroke="#fff7d6"
      stroke-width="1.3"
      stroke-linecap="round"
      opacity="0.65"
    />
    <!-- 复写印迹：径向光斑 + 实心红点 + 双层虚线圈 -->
    <circle :cx="IMPACT.x" :cy="IMPACT.y" r="24" fill="url(#cdsImpact)" class="cds-pulse" />
    <circle :cx="IMPACT.x" :cy="IMPACT.y" r="14" fill="none" stroke="color-mix(in srgb, var(--c-force) 40%, transparent)" stroke-width="1.2" />
    <circle :cx="IMPACT.x" :cy="IMPACT.y" r="6.4" fill="var(--c-force)" stroke="#fecaca" stroke-width="1.3" />
    <circle
      :cx="IMPACT.x"
      :cy="IMPACT.y"
      r="11.5"
      fill="none"
      stroke="color-mix(in srgb, var(--c-force) 62%, transparent)"
      stroke-width="1.5"
      stroke-dasharray="4 4"
    />
    <g stroke="var(--c-force)" stroke-width="1.4" stroke-linecap="round" opacity="0.75">
      <line :x1="IMPACT.x - 17" :y1="IMPACT.y - 10" :x2="IMPACT.x - 21" :y2="IMPACT.y - 13" />
      <line :x1="IMPACT.x + 17" :y1="IMPACT.y - 10" :x2="IMPACT.x + 21" :y2="IMPACT.y - 13" />
      <line :x1="IMPACT.x - 17" :y1="IMPACT.y + 10" :x2="IMPACT.x - 21" :y2="IMPACT.y + 13" />
      <line :x1="IMPACT.x + 17" :y1="IMPACT.y + 10" :x2="IMPACT.x + 21" :y2="IMPACT.y + 13" />
    </g>

    <g v-if="step >= 1">
      <text x="54" y="48" font-size="18" fill="var(--c-neutral-300)">斜槽 M</text>
      <text x="180" y="166" text-anchor="middle" font-size="18" fill="var(--c-neutral-300)">小球</text>
      <text x="96" y="182" font-size="17" fill="var(--c-text-dim)">末端水平</text>
      <line x1="152" y1="176" x2="194" y2="144" stroke="color-mix(in srgb, var(--c-text-dim) 45%, transparent)" stroke-width="1.2" stroke-dasharray="4 4" />
    </g>
    <g v-if="step >= 2">
      <text x="480" y="322" text-anchor="end" font-size="18" fill="var(--c-text-dim)">背板</text>
      <text x="222" y="88" font-size="17" fill="#c4b5fd">白纸 · 复写纸</text>
    </g>
    <g v-if="step >= 3">
      <text x="392" y="200" text-anchor="middle" font-size="18" fill="var(--c-accent-light)">挡板 N</text>
      <text :x="IMPACT.x + 20" :y="IMPACT.y + 30" font-size="17" fill="var(--c-force)">印迹</text>
    </g>
  </svg>
</template>

<style scoped>
.cds-pulse {
  animation: cds-pulse 2.4s ease-in-out infinite alternate;
}

@keyframes cds-pulse {
  from {
    opacity: 0.55;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cds-pulse {
    animation: none;
  }
}
</style>
