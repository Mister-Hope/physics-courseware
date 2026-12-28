<script setup lang="ts">
/**
 * 第 10 页示意图（教材图 8.2-5 口径）：以二楼地面为参考平面——二楼房间的 A 在上方（E_p 为正）， 一楼房间的 B 在下方（E_p 为负）。
 *
 * ShowSigns：点击后在 A、B 旁出现 + / − 记号。 viewBox 580×260，页面里按 410px 宽渲染。
 */
const { showSigns = false } = defineProps<{
  /** 点击后出现：A 旁的 + 与 B 旁的 − */
  showSigns?: boolean;
}>();
</script>

<template>
  <svg
    viewBox="0 0 580 300"
    width="100%"
    style="max-width: 410px"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="以二楼地面为参考平面时楼上物体为正、楼下物体为负"
  >
    <defs>
      <linearGradient id="rps-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0b1830" />
        <stop offset="0.55" stop-color="#122848" />
        <stop offset="1" stop-color="#0a1529" />
      </linearGradient>
      <linearGradient id="rps-upper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3b82f6" stop-opacity="0.25" />
        <stop offset="1" stop-color="#1d4ed8" stop-opacity="0.07" />
      </linearGradient>
      <linearGradient id="rps-lower" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0f172a" stop-opacity="0.2" />
        <stop offset="1" stop-color="#1e293b" stop-opacity="0.62" />
      </linearGradient>
      <linearGradient id="rps-roof" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#1e3a8a" />
        <stop offset="0.5" stop-color="#3b82f6" stop-opacity="0.9" />
        <stop offset="1" stop-color="#1e3a8a" />
      </linearGradient>
      <linearGradient id="rps-floor" gradientUnits="userSpaceOnUse" x1="96" y1="140" x2="484" y2="140">
        <stop offset="0" stop-color="#e2a846" stop-opacity="0.2" />
        <stop offset="0.2" stop-color="#fcd34d" />
        <stop offset="0.8" stop-color="#fcd34d" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0.2" />
      </linearGradient>
      <radialGradient id="rps-aura-a" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fde68a" stop-opacity="0.72" />
        <stop offset="0.5" stop-color="#fbbf24" stop-opacity="0.22" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="rps-aura-b" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#bfdbfe" stop-opacity="0.72" />
        <stop offset="0.5" stop-color="#60a5fa" stop-opacity="0.22" />
        <stop offset="1" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="rps-ball-a" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#fffbe8" />
        <stop offset="0.36" stop-color="#fbd66f" />
        <stop offset="0.74" stop-color="#e2a846" />
        <stop offset="1" stop-color="#8a5210" />
      </radialGradient>
      <radialGradient id="rps-ball-b" cx="0.34" cy="0.28" r="0.8">
        <stop offset="0" stop-color="#eff6ff" />
        <stop offset="0.36" stop-color="#93c5fd" />
        <stop offset="0.74" stop-color="#3b82f6" />
        <stop offset="1" stop-color="#1e3a8a" />
      </radialGradient>
      <radialGradient id="rps-sign-p" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fff7d6" />
        <stop offset="0.4" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient id="rps-sign-m" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#eff6ff" />
        <stop offset="0.4" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <filter id="rps-soft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" /></filter>
      <clipPath id="rps-clip"><rect x="20" y="10" width="540" height="276" rx="22" /></clipPath>
    </defs>

    <g clip-path="url(#rps-clip)">
      <rect x="20" y="10" width="540" height="276" rx="22" fill="url(#rps-bg)" />
      <circle cx="86" cy="58" r="1.3" fill="#dbeafe" opacity="0.5" />
      <circle cx="508" cy="46" r="1.1" fill="#dbeafe" opacity="0.45" />
      <circle cx="522" cy="112" r="1.3" fill="#dbeafe" opacity="0.32" />
      <circle cx="68" cy="196" r="1" fill="#dbeafe" opacity="0.3" />

      <SurfaceHatch :from="{ x: 100, y: 230 }" :to="{ x: 480, y: 230 }" side="below" :thickness="12" :gap="20" />
      <rect x="120" y="40" width="340" height="100" fill="url(#rps-upper)" />
      <rect x="120" y="140" width="340" height="90" fill="url(#rps-lower)" />
      <polygon points="104,44 134,18 446,18 476,44" fill="url(#rps-roof)" opacity="0.62" />
      <polyline points="106,42 136,22 444,22 474,42" fill="none" stroke="#93c5fd" stroke-opacity="0.55" stroke-width="2" />
      <line x1="120" y1="40" x2="120" y2="230" stroke="#93c5fd" stroke-opacity="0.68" stroke-width="2.8" />
      <line x1="460" y1="40" x2="460" y2="230" stroke="#93c5fd" stroke-opacity="0.68" stroke-width="2.8" />
      <line x1="120" y1="230" x2="460" y2="230" stroke="#94a3b8" stroke-opacity="0.65" stroke-width="2.4" />

      <line x1="92" y1="147" x2="488" y2="147" stroke="#fbbf24" stroke-width="10" stroke-linecap="round" opacity="0.32" filter="url(#rps-soft)" />
      <line x1="96" y1="140" x2="484" y2="140" stroke="url(#rps-floor)" stroke-width="3.2" stroke-linecap="round" />
      <rect x="126" y="112" width="98" height="24" rx="12" fill="#0a1630" fill-opacity="0.9" stroke="#e2a846" stroke-opacity="0.5" />
      <text x="141" y="129" font-size="16" fill="#fde68a" class="rps-lbl">参考平面</text>
      <text x="470" y="128" font-size="16" font-family="KaTeX_Math" font-style="italic" fill="#fde68a" text-anchor="end" class="rps-lbl">
        E<tspan font-size="10.5" dy="3.5" font-style="normal" font-family="KaTeX_Main">p</tspan><tspan dy="-3.5" font-family="KaTeX_Main"> = 0</tspan>
      </text>

      <circle cx="290" cy="85" r="33" fill="url(#rps-aura-a)" class="rps-aura" />
      <circle cx="290" cy="185" r="33" fill="url(#rps-aura-b)" class="rps-aura rps-aura-b" />
      <circle cx="290" cy="85" r="12.5" fill="url(#rps-ball-a)" stroke="#fff7d6" stroke-opacity="0.7" stroke-width="1.2" />
      <circle cx="286.5" cy="81" r="2.7" fill="#ffffff" opacity="0.55" />
      <circle cx="290" cy="185" r="12.5" fill="url(#rps-ball-b)" stroke="#dbeafe" stroke-opacity="0.7" stroke-width="1.2" />
      <circle cx="286.5" cy="181" r="2.7" fill="#ffffff" opacity="0.55" />
      <text x="315" y="92" font-size="22" font-weight="700" fill="#fde68a" class="rps-lbl">A</text>
      <text x="315" y="192" font-size="22" font-weight="700" fill="#bfdbfe" class="rps-lbl">B</text>

      <g v-if="showSigns">
        <circle cx="250" cy="85" r="22" fill="#fbbf24" opacity="0.24" filter="url(#rps-soft)" class="rps-sign" />
        <circle cx="250" cy="85" r="15" fill="url(#rps-sign-p)" stroke="#fff7d6" stroke-opacity="0.7" stroke-width="1.5" class="rps-sign" />
        <text x="250" y="92.5" font-size="23" font-weight="800" font-family="KaTeX_Main" fill="#3b2503" text-anchor="middle">+</text>
        <circle cx="250" cy="185" r="22" fill="#60a5fa" opacity="0.24" filter="url(#rps-soft)" class="rps-sign rps-sign-b" />
        <circle cx="250" cy="185" r="15" fill="url(#rps-sign-m)" stroke="#eff6ff" stroke-opacity="0.72" stroke-width="1.5" class="rps-sign rps-sign-b" />
        <text x="250" y="192.5" font-size="24" font-weight="800" font-family="KaTeX_Main" fill="#f8fbff" text-anchor="middle">−</text>
      </g>
    </g>
    <rect x="20" y="10" width="540" height="276" rx="22" fill="none" stroke="#93c5fd" stroke-opacity="0.34" stroke-width="1.6" />
  </svg>
</template>

<style scoped>
.rps-lbl {
  paint-order: stroke;
  stroke: #0a1630;
  stroke-linejoin: round;
  stroke-width: 3.4px;
}

.rps-aura {
  transform-origin: center;
  transform-box: fill-box;
  animation: rps-breathe 4s ease-in-out infinite;
}

.rps-aura-b,
.rps-sign-b {
  animation-delay: -2s;
}

.rps-sign {
  transform-origin: center;
  transform-box: fill-box;
  animation: rps-pop 0.42s cubic-bezier(0.22, 1.2, 0.36, 1) both;
}

@keyframes rps-breathe {
  0%,
  100% {
    opacity: 0.72;
    transform: scale(0.95);
  }

  50% {
    opacity: 1;
    transform: scale(1.05);
  }
}

@keyframes rps-pop {
  from {
    opacity: 0;
    transform: scale(0.55);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .rps-aura,
  .rps-sign {
    animation: none;
  }
}
</style>
