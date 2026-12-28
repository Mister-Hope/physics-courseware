<!-- 4.5 光的衍射：不透明圆盘的影中心出现泊松亮斑。点击后出现绕射路径与屏上亮斑 -->
<template>
  <svg class="poisson-svg" viewBox="0 0 900 310" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光绕过不透明圆盘，在影的中心会聚成亮斑">
    <defs>
      <filter id="poisson-bloom" x="-14%" y="-14%" width="128%" height="128%">
        <feGaussianBlur stdDeviation="3.6" />
      </filter>
      <radialGradient id="poisson-disc" cx="34%" cy="30%" r="82%">
        <stop offset="0" stop-color="#e2e8f0" stop-opacity="0.95" />
        <stop offset="0.36" stop-color="#8394ad" />
        <stop offset="1" stop-color="#1e293b" />
      </radialGradient>
      <radialGradient id="poisson-aura" cx="50%" cy="50%" r="50%">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.36" />
        <stop offset="0.55" stop-color="var(--c-accent)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="poisson-ray" x1="24" y1="0" x2="770" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="0.45" stop-color="var(--c-accent)" stop-opacity="0.62" />
        <stop offset="1" stop-color="var(--c-accent-light)" stop-opacity="0.96" />
      </linearGradient>
      <linearGradient id="poisson-wave" x1="0" y1="48" x2="0" y2="266" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.12" />
        <stop offset="0.5" stop-color="var(--c-accent-2)" stop-opacity="0.52" />
        <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id="poisson-screen-shade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.09" />
        <stop offset="0.45" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="1" stop-color="#020617" stop-opacity="0.42" />
      </linearGradient>
      <clipPath id="poisson-screen-clip">
        <rect x="770" y="30" width="70" height="232" rx="6" />
      </clipPath>
    </defs>
    <g fill="none" stroke-linecap="round">
      <g filter="url(#poisson-bloom)" opacity="0.6">
        <line v-for="x in incoming" :key="'wg' + x" :x1="x" y1="48" :x2="x" y2="266" stroke="var(--c-accent-2)" stroke-width="5" opacity="0.24" />
      </g>
      <line v-for="x in incoming" :key="'w' + x" :x1="x" y1="48" :x2="x" y2="266" stroke="url(#poisson-wave)" stroke-width="1.8" opacity="0.78" />
      <rect x="770" y="30" width="70" height="232" rx="6" fill="var(--c-neutral-900)" stroke="var(--c-border)" stroke-width="1.4" />
      <rect x="773" y="33" width="64" height="226" rx="4" fill="url(#poisson-screen-shade)" stroke="none" />
      <g :style="{ opacity: showSpot ? 1 : 0 }">
        <g filter="url(#poisson-bloom)" opacity="0.7">
          <path d="M 24 88 L 170 88 C 196 88 204 114 226 115 C 282 118 346 150 430 150 L 766 150" stroke="url(#poisson-ray)" stroke-width="6" opacity="0.6" />
          <path
            d="M 24 216 L 170 216 C 196 216 204 190 226 189 C 282 186 346 154 430 150 L 766 150"
            stroke="url(#poisson-ray)"
            stroke-width="6"
            opacity="0.6"
          />
          <path d="M 24 64 L 164 64 C 190 64 206 96 236 98 C 302 104 356 132 456 134 L 770 142" stroke="url(#poisson-ray)" stroke-width="4" opacity="0.4" />
          <path
            d="M 24 240 L 164 240 C 190 240 206 208 236 206 C 302 200 356 172 456 166 L 770 162"
            stroke="url(#poisson-ray)"
            stroke-width="4"
            opacity="0.4"
          />
        </g>
        <path d="M 24 88 L 170 88 C 196 88 204 114 226 115 C 282 118 346 150 430 150 L 766 150" stroke="url(#poisson-ray)" stroke-width="2.6" />
        <path d="M 24 216 L 170 216 C 196 216 204 190 226 189 C 282 186 346 154 430 150 L 766 150" stroke="url(#poisson-ray)" stroke-width="2.6" />
        <path d="M 24 64 L 164 64 C 190 64 206 96 236 98 C 302 104 356 132 456 134 L 770 142" stroke="url(#poisson-ray)" stroke-width="1.7" opacity="0.5" />
        <path
          d="M 24 240 L 164 240 C 190 240 206 208 236 206 C 302 200 356 172 456 166 L 770 162"
          stroke="url(#poisson-ray)"
          stroke-width="1.7"
          opacity="0.5"
        />
      </g>
      <circle cx="232" cy="150" r="44" fill="url(#poisson-aura)" stroke="none" />
      <circle cx="232" cy="150" r="37" fill="url(#poisson-disc)" stroke="var(--c-neutral-200)" stroke-width="1.8" />
      <circle cx="220" cy="137" r="24" fill="var(--c-neutral-200)" opacity="0.16" />
      <path d="M 205 130 A 37 37 0 0 1 242 117" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round" opacity="0.5" />
    </g>
    <g clip-path="url(#poisson-screen-clip)" :style="{ opacity: showSpot ? 1 : 0 }">
      <circle cx="805" cy="150" r="46" fill="url(#poisson-aura)" />
      <circle cx="805" cy="150" r="15" fill="var(--c-accent)" opacity="0.16" />
      <circle cx="805" cy="150" r="7" fill="var(--c-accent)" opacity="0.34" />
      <circle cx="805" cy="150" r="3.8" fill="var(--c-accent-light)" />
      <circle cx="805" cy="150" r="2" fill="#ffffff" opacity="0.85" />
      <circle cx="805" cy="150" r="23" fill="none" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.36" />
      <circle cx="805" cy="150" r="38" fill="none" stroke="var(--c-accent-2)" stroke-width="1.5" opacity="0.24" />
      <circle cx="805" cy="150" r="54" fill="none" stroke="var(--c-accent)" stroke-width="1.4" opacity="0.16" />
    </g>
    <g fill="var(--c-text-dim)" font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-size="23" font-weight="600">
      <text x="232" y="292" text-anchor="middle">不透明圆盘</text>
      <text x="805" y="292" text-anchor="middle">屏</text>
    </g>
    <g :style="{ opacity: showSpot ? 1 : 0, visibility: showSpot ? 'visible' : 'hidden' }">
      <line x1="617" y1="102" x2="781" y2="146" stroke="var(--c-accent)" stroke-width="1.8" stroke-dasharray="7 6" />
      <text
        x="607"
        y="94"
        fill="var(--c-accent-light)"
        font-family="'Noto Sans SC', 'PingFang SC', sans-serif"
        font-size="24"
        font-weight="600"
        text-anchor="end"
      >
        影中心亮斑
      </text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ showSpot?: boolean }>();
const incoming = [24, 50, 76, 102, 128, 154, 180, 206];
</script>

<style scoped>
.poisson-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
