<template>
  <!-- 第 1 页（封面）：右下角装饰——两个光滑球体之间的相互作用力 F 与 F′ 等大反向 -->
  <svg viewBox="0 0 220 150" width="330" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="n3-cover-gold" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#fbe3b0" />
        <stop offset="42%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#6b4a17" />
      </radialGradient>
      <radialGradient id="n3-cover-blue" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#dbeafe" />
        <stop offset="42%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="#17356b" />
      </radialGradient>
    </defs>

    <!-- 柔和的外圈辉光环（轻呼吸动效） -->
    <circle class="n3-cover-halo n3-cover-halo-a" cx="58" cy="75" r="29" fill="none" stroke="var(--c-accent)" stroke-width="1.4" />
    <circle class="n3-cover-halo n3-cover-halo-b" cx="162" cy="75" r="29" fill="none" stroke="var(--c-velocity)" stroke-width="1.4" />

    <!-- 左球（金）：球面径向渐变 + 高光 -->
    <circle cx="58" cy="75" r="24" fill="url(#n3-cover-gold)" stroke="var(--c-accent-light)" stroke-width="1.4" />
    <ellipse cx="50" cy="65" rx="8.5" ry="5" fill="#ffffff" opacity="0.42" transform="rotate(-28 50 65)" />

    <!-- 右球（蓝）：球面径向渐变 + 高光 -->
    <circle cx="162" cy="75" r="24" fill="url(#n3-cover-blue)" stroke="var(--c-velocity-light)" stroke-width="1.4" />
    <ellipse cx="154" cy="65" rx="8.5" ry="5" fill="#ffffff" opacity="0.42" transform="rotate(-28 154 65)" />

    <!-- 一对相互作用力：F 向右（作用在右球）、F′ 向左（作用在左球） -->
    <CourseArrow :from="{ x: 88, y: 60 }" :to="{ x: 138, y: 60 }" stroke="var(--c-accent)" stroke-width="3.2" />
    <CourseArrow :from="{ x: 132, y: 90 }" :to="{ x: 82, y: 90 }" stroke="var(--c-velocity-light)" stroke-width="3.2" />
    <text x="110" y="45" fill="var(--c-accent-light)" font-family="KaTeX_Math" font-style="italic" font-size="18" text-anchor="middle">F</text>
    <text x="112" y="114" fill="var(--c-velocity-light)" font-family="KaTeX_Math" font-style="italic" font-size="18" text-anchor="middle">F'</text>
  </svg>
</template>

<style scoped>
.n3-cover-halo {
  animation: n3-cover-pulse 3.6s ease-in-out infinite;
}

.n3-cover-halo-b {
  animation-delay: -1.8s;
}

@keyframes n3-cover-pulse {
  0%,
  100% {
    opacity: 0.14;
  }

  50% {
    opacity: 0.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .n3-cover-halo {
    animation: none;
    opacity: 0.3;
  }
}
</style>
