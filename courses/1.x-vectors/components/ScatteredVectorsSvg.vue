<template>
  <!-- 第 6 页：起点各不相同的四条位移矢量（四色对应右图平移后的同一条矢量） -->
  <svg viewBox="0 0 260 140" width="100%" style="max-width: 19rem" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="vec-scatter-dots" width="14" height="14" patternUnits="userSpaceOnUse">
        <circle cx="7" cy="7" r="0.9" fill="var(--c-text-mute)" opacity="0.5" />
      </pattern>
    </defs>
    <text x="130" y="14" text-anchor="middle" font-size="13" font-weight="600" fill="var(--c-text-dim)" letter-spacing="0.6">起点各不相同</text>
    <!-- 细点阵衬底：交代这些矢量散落在平面各处 -->
    <rect x="16" y="22" width="228" height="114" fill="url(#vec-scatter-dots)" opacity="0.55" />
    <!-- ① 暖金：短、略向上 -->
    <CourseArrow :from="{ x: 26, y: 38 }" :to="{ x: 80, y: 32 }" :head-size="9.5" stroke="var(--c-accent)" stroke-width="2.8" />
    <circle cx="26" cy="38" r="6.5" fill="var(--c-accent)" opacity="0.2" />
    <circle cx="26" cy="38" r="3" fill="var(--c-accent)" />
    <!-- ② 浅蓝：指向右下 -->
    <CourseArrow :from="{ x: 118, y: 110 }" :to="{ x: 202, y: 132 }" :head-size="9.5" stroke="var(--c-velocity)" stroke-width="2.8" />
    <circle cx="118" cy="110" r="6.5" fill="var(--c-velocity)" opacity="0.2" />
    <circle cx="118" cy="110" r="3" fill="var(--c-velocity)" />
    <!-- ③ 青绿：短而陡，指向右上 -->
    <CourseArrow :from="{ x: 178, y: 80 }" :to="{ x: 212, y: 22 }" :head-size="9.5" stroke="var(--c-physics)" stroke-width="2.8" />
    <circle cx="178" cy="80" r="6.5" fill="var(--c-physics)" opacity="0.2" />
    <circle cx="178" cy="80" r="3" fill="var(--c-physics)" />
    <!-- ④ 珊瑚红：长、略向上 -->
    <CourseArrow :from="{ x: 24, y: 124 }" :to="{ x: 162, y: 72 }" :head-size="9.5" stroke="var(--c-danger)" stroke-width="2.8" />
    <circle cx="24" cy="124" r="6.5" fill="var(--c-danger)" opacity="0.2" />
    <circle cx="24" cy="124" r="3" fill="var(--c-danger)" />
  </svg>
</template>
