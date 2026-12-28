<script setup lang="ts">
/**
 * 「车厢里打乒乓球（2）」示意图：讲"这么大的功是哪来的"。
 *
 * 三处受力（自由体式，只保留与"功"直接相关的力）：
 *
 * - 人对球施力 F（向右，作用在球上）；
 * - 球对人（拍）施反作用力 F′（向左，作用在人身上）；
 * - 车厢地板对人的脚施力 F_地（向右）——这个力的**作用点随车厢一起前进**， 地面参考系里它的位移就是"击球时间内车厢前进的路程"，所以做的功很大。
 *
 * 版面约束（第一版截图里 F_地 箭头、地面阴影、"随车厢前进"标签挤成一团）： F_地 贴着脚的高度（y=84）；"脚随车厢前进"虚线放在地面阴影带**下方**（y=128）； 文字标签放在**虚线中段下方**（y=146），避开 F_地 箭头尖（x≈430）与阴影带。
 */
</script>

<template>
  <svg
    viewBox="0 0 760 152"
    width="100%"
    style="max-width: 700px; margin-inline: auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="击球时人对球施力、球对人施反作用力、车厢地板对人的脚施力，脚随车厢前进"
  >
    <defs>
      <linearGradient id="pf-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0c1a34" />
        <stop offset="0.52" stop-color="#12294b" />
        <stop offset="1" stop-color="#0a1730" />
      </linearGradient>
      <linearGradient id="pf-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#93c5fd" stop-opacity="0.56" />
        <stop offset="0.52" stop-color="#e2a846" stop-opacity="0.3" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient id="pf-streak" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="740" y2="0">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0" />
        <stop offset="0.34" stop-color="#93c5fd" stop-opacity="0.2" />
        <stop offset="0.68" stop-color="#fde68a" stop-opacity="0.16" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="pf-body" x1="300" y1="18" x2="364" y2="88" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.46" stop-color="#93c5fd" />
        <stop offset="1" stop-color="#3b82f6" />
      </linearGradient>
      <linearGradient id="pf-foot" x1="322" y1="88" x2="344" y2="100" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="1" stop-color="#d97706" />
      </linearGradient>
      <radialGradient id="pf-ball" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#fffbe8" />
        <stop offset="0.36" stop-color="#fcd34d" />
        <stop offset="0.74" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient id="pf-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.8" />
        <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.26" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="pf-aura" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#60a5fa" stop-opacity="0.45" />
        <stop offset="0.6" stop-color="#3b82f6" stop-opacity="0.14" />
        <stop offset="1" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <filter id="pf-soft" x="-30%" y="-120%" width="160%" height="340%"><feGaussianBlur stdDeviation="4" /></filter>
      <clipPath id="pf-clip"><rect x="1" y="1" width="758" height="150" rx="20" /></clipPath>
    </defs>

    <g clip-path="url(#pf-clip)">
      <rect x="1" y="1" width="758" height="150" rx="20" fill="url(#pf-bg)" />
      <ellipse cx="360" cy="86" rx="210" ry="66" fill="url(#pf-aura)" opacity="0.55" filter="url(#pf-soft)" />
      <path d="M 26 26 H 734" stroke="url(#pf-streak)" stroke-width="1.6" />
      <path d="M 60 118 H 710" stroke="url(#pf-streak)" stroke-width="1" opacity="0.7" />
      <g fill="#dbeafe">
        <circle cx="64" cy="48" r="1.1" opacity="0.46" />
        <circle cx="204" cy="32" r="0.9" opacity="0.32" />
        <circle cx="584" cy="28" r="1.2" opacity="0.4" />
        <circle cx="692" cy="64" r="1" opacity="0.34" />
        <circle cx="545" cy="142" r="0.8" opacity="0.26" />
      </g>

      <!-- 车厢地板 -->
      <rect x="30" y="98" width="700" height="16" fill="#60a5fa" opacity="0.12" filter="url(#pf-soft)" />
      <SurfaceHatch :from="{ x: 30, y: 100 }" :to="{ x: 730, y: 100 }" side="below" :thickness="12" :gap="18" color="#64748b" :line-width="1.5" />
      <line x1="30" y1="100" x2="730" y2="100" stroke="#93c5fd" stroke-opacity="0.48" stroke-width="1.6" />

      <!-- 人：身体 + 脚 -->
      <ellipse cx="332" cy="53" rx="52" ry="46" fill="url(#pf-aura)" opacity="0.65" />
      <rect x="300" y="18" width="64" height="70" rx="15" fill="url(#pf-body)" stroke="#eff6ff" stroke-opacity="0.58" stroke-width="1.5" />
      <path d="M 311 30 H 343" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" />
      <circle cx="332" cy="48" r="10.5" fill="#0c2344" fill-opacity="0.18" />
      <text x="332" y="54" font-size="17" font-weight="700" fill="#0c2344" text-anchor="middle" font-family="KaTeX_Main">人</text>
      <rect x="322" y="88" width="22" height="12" rx="4" fill="url(#pf-foot)" stroke="#fff7d6" stroke-opacity="0.65" stroke-width="1.2" />

      <!-- 乒乓球 -->
      <circle cx="486" cy="56" r="28" fill="url(#pf-halo)" class="pf-halo" />
      <circle cx="486" cy="56" r="10.5" fill="url(#pf-ball)" stroke="#fff7d6" stroke-opacity="0.78" stroke-width="1.2" />
      <circle cx="482.4" cy="52.4" r="2.2" fill="#ffffff" opacity="0.58" />
      <path d="M 480 57 Q 486 61 492 57" fill="none" stroke="#92400e" stroke-opacity="0.38" stroke-width="1.1" stroke-linecap="round" />

      <!-- 人对球的力 F -->
      <CourseArrow :from="{ x: 412, y: 56 }" :to="{ x: 472, y: 56 }" stroke="var(--c-force)" :stroke-width="3.4" />
      <text
        x="432"
        y="41"
        font-family="KaTeX_Math"
        font-style="italic"
        font-weight="600"
        font-size="21"
        fill="#fca5a5"
        text-anchor="middle"
        stroke="#0b1730"
        stroke-width="3.4"
        paint-order="stroke"
      >
        F
      </text>

      <!-- 球对人的反作用力 F′ -->
      <CourseArrow :from="{ x: 298, y: 56 }" :to="{ x: 238, y: 56 }" stroke="var(--c-force)" :stroke-width="3.4" />
      <text x="264" y="41" font-size="21" fill="#fca5a5" text-anchor="middle" stroke="#0b1730" stroke-width="3.4" paint-order="stroke">
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="600">F</tspan>
        <tspan font-family="KaTeX_Main" font-style="normal" font-size="15">′</tspan>
      </text>

      <!-- 地板对脚的力 F_地（贴着脚的高度，作用点随车厢前进） -->
      <rect x="422" y="68" width="54" height="22" rx="11" fill="#0a1630" fill-opacity="0.86" stroke="#5eead4" stroke-opacity="0.35" />
      <CourseArrow :from="{ x: 344, y: 84 }" :to="{ x: 430, y: 84 }" stroke="#5eead4" :stroke-width="3.2" />
      <text x="449" y="84" font-size="18" fill="#99f6e4" text-anchor="middle" stroke="#0a1630" stroke-width="3" paint-order="stroke">
        <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
        <tspan font-family="KaTeX_Main" font-size="13" dy="3">地</tspan>
      </text>

      <!-- 脚随车厢前进：虚线在阴影带下方，标签在虚线中段下方 -->
      <line x1="332" y1="110" x2="332" y2="131" stroke="#93c5fd" stroke-opacity="0.7" stroke-width="1.3" stroke-dasharray="2 4" />
      <CourseArrow :from="{ x: 332, y: 128 }" :to="{ x: 456, y: 128 }" stroke="#93c5fd" :stroke-width="2.3" stroke-dasharray="7 5" />
      <text
        x="394"
        y="145"
        font-size="14.5"
        fill="#dbeafe"
        text-anchor="middle"
        font-family="KaTeX_Main"
        stroke="#0b1730"
        stroke-width="3.4"
        paint-order="stroke"
      >
        脚随车厢前进
      </text>
    </g>
    <rect x="1" y="1" width="758" height="150" rx="20" fill="none" stroke="url(#pf-rim)" stroke-width="1.6" />
  </svg>
</template>

<style scoped>
.pf-halo {
  transform-origin: center;
  transform-box: fill-box;
  animation: pf-pulse 2.6s ease-in-out infinite;
}

@keyframes pf-pulse {
  0%,
  100% {
    opacity: 0.68;
    transform: scale(0.9);
  }

  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .pf-halo {
    animation: none;
  }
}
</style>
