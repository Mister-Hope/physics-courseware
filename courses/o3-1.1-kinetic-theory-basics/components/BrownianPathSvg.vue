<!-- 第 6 页：布朗运动——显微镜视野里，每隔 30 s 记录一次微粒位置并连线 -->
<template>
  <svg viewBox="0 0 440 290" width="440" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="bp-field" cx="46%" cy="42%" r="66%">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.26" />
        <stop offset="58%" stop-color="var(--c-bg-soft)" stop-opacity="0.9" />
        <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0.98" />
      </radialGradient>
      <linearGradient id="bp-line" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-physics)" />
        <stop offset="55%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
      <radialGradient id="bp-start" cx="36%" cy="32%" r="72%">
        <stop offset="0%" stop-color="var(--c-physics-light)" />
        <stop offset="100%" stop-color="var(--c-physics)" />
      </radialGradient>
      <radialGradient id="bp-end" cx="36%" cy="32%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-danger)" />
      </radialGradient>
      <clipPath id="bp-clip">
        <circle cx="220" cy="140" r="106" />
      </clipPath>
    </defs>
    <text x="220" y="22" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">每隔 30 s 记录一次微粒位置</text>
    <!-- 显微镜圆形视野 -->
    <circle cx="220" cy="140" r="112" fill="none" stroke="var(--c-neutral-600)" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="3 6" />
    <circle cx="220" cy="140" r="106" fill="url(#bp-field)" stroke="var(--c-neutral-300)" stroke-opacity="0.45" stroke-width="2" />
    <g clip-path="url(#bp-clip)">
      <g stroke="var(--c-neutral-500)" stroke-opacity="0.2" stroke-width="1">
        <line x1="220" y1="34" x2="220" y2="246" />
        <line x1="114" y1="140" x2="326" y2="140" />
        <circle cx="220" cy="140" r="66" fill="none" />
      </g>
      <g fill="var(--c-physics-light)" opacity="0.16">
        <circle cx="150" cy="80" r="2.4" />
        <circle cx="300" cy="72" r="2" />
        <circle cx="330" cy="196" r="2.4" />
        <circle cx="140" cy="212" r="2" />
        <circle cx="252" cy="52" r="1.8" />
        <circle cx="182" cy="228" r="1.8" />
      </g>
    </g>
    <!-- 位置连线：带柔光的折线 -->
    <polyline
      class="bp-trail"
      points="135.5,177.6 156.6,151.2 143.4,126.1 175.1,106.3 200.2,126.1 187,151.2 216,164.4 239.8,138 226.6,115.6 262.2,102.4 286,126.1 272.8,151.2 301.8,167.1 292.6,186.9 260.9,177.6 246.4,160.5"
      fill="none"
      stroke="var(--c-velocity-light)"
      stroke-opacity="0.25"
      stroke-width="7"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <polyline
      points="135.5,177.6 156.6,151.2 143.4,126.1 175.1,106.3 200.2,126.1 187,151.2 216,164.4 239.8,138 226.6,115.6 262.2,102.4 286,126.1 272.8,151.2 301.8,167.1 292.6,186.9 260.9,177.6 246.4,160.5"
      fill="none"
      stroke="url(#bp-line)"
      stroke-width="2.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <g fill="var(--c-neutral-50)">
      <circle v-for="(p, i) in dots" :key="i" :cx="p.x" :cy="p.y" r="3.4" fill-opacity="0.95" />
    </g>
    <!-- 沿轨迹运动的微粒 -->
    <circle r="4" fill="var(--c-neutral-50)">
      <animateMotion
        dur="7s"
        repeatCount="indefinite"
        rotate="auto"
        v-bind="{
          path: 'M135.5 177.6 L156.6 151.2 L143.4 126.1 L175.1 106.3 L200.2 126.1 L187 151.2 L216 164.4 L239.8 138 L226.6 115.6 L262.2 102.4 L286 126.1 L272.8 151.2 L301.8 167.1 L292.6 186.9 L260.9 177.6 L246.4 160.5',
        }"
      />
    </circle>
    <!-- 起点与终点 -->
    <circle class="bp-ping" cx="135.5" cy="177.6" r="11" fill="none" stroke="var(--c-physics)" stroke-width="1.8" />
    <circle cx="135.5" cy="177.6" r="8.5" fill="url(#bp-start)" stroke="var(--c-neutral-50)" stroke-opacity="0.8" stroke-width="1.4" />
    <circle cx="246.4" cy="160.5" r="8.5" fill="url(#bp-end)" stroke="var(--c-neutral-50)" stroke-opacity="0.8" stroke-width="1.4" />
    <text x="122" y="204" fill="var(--c-physics-light)" font-size="18" font-family="sans-serif" text-anchor="end">开始</text>
    <text x="260" y="148" fill="var(--c-accent-light)" font-size="18" font-family="sans-serif" text-anchor="start">结束</text>
    <text x="220" y="278" fill="var(--c-text-mute)" font-size="16" font-family="sans-serif" text-anchor="middle">连线只是位置记录，不是微粒的真实路径</text>
  </svg>
</template>

<script setup lang="ts">
const dots = [
  { x: 135.5, y: 177.6 },
  { x: 156.6, y: 151.2 },
  { x: 143.4, y: 126.1 },
  { x: 175.1, y: 106.3 },
  { x: 200.2, y: 126.1 },
  { x: 187, y: 151.2 },
  { x: 216, y: 164.4 },
  { x: 239.8, y: 138 },
  { x: 226.6, y: 115.6 },
  { x: 262.2, y: 102.4 },
  { x: 286, y: 126.1 },
  { x: 272.8, y: 151.2 },
  { x: 301.8, y: 167.1 },
  { x: 292.6, y: 186.9 },
  { x: 260.9, y: 177.6 },
  { x: 246.4, y: 160.5 },
];
</script>

<style scoped>
.bp-ping {
  transform-origin: center;
  transform-box: fill-box;
  animation: bp-ping 2.2s ease-out infinite;
}

.bp-trail {
  animation: bp-breathe 4s ease-in-out infinite alternate;
}

@keyframes bp-ping {
  0% {
    opacity: 0.85;
    transform: scale(0.8);
  }

  100% {
    opacity: 0;
    transform: scale(1.7);
  }
}

@keyframes bp-breathe {
  from {
    opacity: 0.5;
  }

  to {
    opacity: 1;
  }
}
</style>
