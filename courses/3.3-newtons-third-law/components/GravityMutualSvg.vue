<template>
  <!-- 第 3 页：地球吸引物体，物体也吸引地球——万有引力同样是相互的
       （重绘：地球用共享天体组件 CelestialEarth，右侧物体为带高光的琥珀色小球；两力等长反向、从各自球心出发） -->
  <svg viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="gm-orb" cx="34%" cy="28%" r="78%">
        <stop offset="0%" stop-color="#fde8b8" />
        <stop offset="45%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#6b4a17" />
      </radialGradient>
    </defs>

    <!-- 两球心连心虚线 -->
    <line x1="54" y1="65" x2="158" y2="65" stroke="var(--c-neutral-500)" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.65" />

    <!-- 左侧：地球（共享组件，自动带海洋/大陆/云系与大气辉光） -->
    <CelestialEarth :x="54" :y="65" :r="32" :show-label="false" />

    <!-- 右侧：被地球吸引的物体（琥珀色光滑小球 + 高光） -->
    <circle cx="158" cy="65" r="14" fill="url(#gm-orb)" stroke="var(--c-accent-light)" stroke-width="1.4" />
    <ellipse cx="153.5" cy="59.5" rx="4.8" ry="2.8" fill="#ffffff" opacity="0.5" transform="rotate(-28 153.5 59.5)" />

    <!-- 等大反向的万有引力矢量（长均为 42px） -->
    <CourseArrow :from="{ x: 54, y: 65 }" :to="{ x: 96, y: 65 }" stroke="var(--c-velocity-light)" stroke-width="3.2" />
    <CourseArrow :from="{ x: 158, y: 65 }" :to="{ x: 116, y: 65 }" stroke="var(--c-accent-light)" stroke-width="3.2" />

    <!-- 两球心质点标记 -->
    <circle cx="54" cy="65" r="3.2" fill="var(--c-velocity-light)" stroke="var(--c-bg-soft)" stroke-width="1.2" />
    <circle cx="158" cy="65" r="3.2" fill="var(--c-accent-light)" stroke="var(--c-bg-soft)" stroke-width="1.2" />
  </svg>
</template>
