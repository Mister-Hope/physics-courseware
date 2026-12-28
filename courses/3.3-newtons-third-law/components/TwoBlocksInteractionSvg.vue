<template>
  <!-- 第 16 页：A、B 两物体相互挤压——一共两对力，A 对 B 的力 F 与 B 对 A 的力 F′ 分别从各自受力物体的中心出发 -->
  <svg viewBox="0 0 900 192" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="tbi-a" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-accent-light) 40%, transparent)" />
        <stop offset="48%" stop-color="color-mix(in srgb, var(--c-accent) 26%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent) 10%, transparent)" />
      </linearGradient>
      <linearGradient id="tbi-b" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--c-velocity-light) 40%, transparent)" />
        <stop offset="48%" stop-color="color-mix(in srgb, var(--c-velocity) 26%, transparent)" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--c-velocity) 10%, transparent)" />
      </linearGradient>
      <linearGradient id="tbi-ground" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="var(--c-text-dim)" stop-opacity="0" />
        <stop offset="16%" stop-color="var(--c-text-dim)" stop-opacity="0.85" />
        <stop offset="84%" stop-color="var(--c-text-dim)" stop-opacity="0.85" />
        <stop offset="100%" stop-color="var(--c-text-dim)" stop-opacity="0" />
      </linearGradient>
    </defs>

    <!-- 地面：渐隐主干线 + 斜剖线（物块底边 y=168 严格贴地） -->
    <line x1="248" y1="168" x2="652" y2="168" stroke="url(#tbi-ground)" stroke-width="2.4" />
    <SurfaceHatch :from="{ x: 256, y: 168 }" :to="{ x: 644, y: 168 }" side="below" :thickness="12" :gap="34" />

    <!-- 接触阴影 -->
    <ellipse cx="450" cy="169.5" rx="174" ry="3.4" fill="color-mix(in srgb, var(--c-bg-soft) 72%, transparent)" />

    <!-- A 物块（金）：渐变填充 + 顶缘高光 -->
    <rect x="290" y="74" width="160" height="94" rx="14" fill="url(#tbi-a)" stroke="var(--c-accent)" stroke-width="3" />
    <line x1="308" y1="82" x2="420" y2="82" stroke="color-mix(in srgb, var(--c-accent-light) 70%, transparent)" stroke-width="2" stroke-linecap="round" />

    <!-- B 物块（蓝） -->
    <rect x="450" y="74" width="160" height="94" rx="14" fill="url(#tbi-b)" stroke="var(--c-velocity)" stroke-width="3" />
    <line x1="468" y1="82" x2="580" y2="82" stroke="color-mix(in srgb, var(--c-velocity-light) 70%, transparent)" stroke-width="2" stroke-linecap="round" />

    <!-- 挤压接触缝的微光 -->
    <line
      x1="450"
      y1="84"
      x2="450"
      y2="158"
      stroke="color-mix(in srgb, var(--c-neutral-100) 55%, transparent)"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-dasharray="2 7"
    />

    <!-- 物块名称 -->
    <text x="370" y="56" fill="var(--c-accent-light)" font-size="24" font-weight="600" text-anchor="middle">A</text>
    <text x="530" y="56" fill="var(--c-velocity-light)" font-size="24" font-weight="600" text-anchor="middle">B</text>

    <!-- A 对 B 的力 F：从 B 的几何中心出发，水平向右 -->
    <CourseArrow :from="{ x: 530, y: 121 }" :to="{ x: 596, y: 121 }" stroke="var(--c-velocity-light)" stroke-width="4" />
    <text
      x="564"
      y="105"
      fill="var(--c-velocity-light)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="24"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      F
    </text>

    <!-- B 对 A 的力 F′：从 A 的几何中心出发，水平向左（与 F 等大反向、作用在不同物体上） -->
    <CourseArrow :from="{ x: 370, y: 121 }" :to="{ x: 304, y: 121 }" stroke="var(--c-accent-light)" stroke-width="4" />
    <text
      x="336"
      y="146"
      fill="var(--c-accent-light)"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="24"
      text-anchor="middle"
      stroke="var(--c-bg-soft)"
      stroke-width="3"
      paint-order="stroke"
    >
      F'
    </text>
  </svg>
</template>
