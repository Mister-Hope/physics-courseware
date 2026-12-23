<template>
  <svg class="pulley-system" viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滑轮两侧分别悬挂 A、B 两物块，A 下降、B 上升">
    <line x1="70" y1="26" x2="350" y2="26" stroke="var(--c-neutral-300)" stroke-width="3" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 70, y: 26 }" :to="{ x: 350, y: 26 }" side="above" :thickness="12" :gap="22" :line-width="1.8" />
    <line x1="210" y1="26" x2="210" y2="76" stroke="var(--c-neutral-300)" stroke-width="3" />
    <path d="M 168 112 L 168 76 A 42 42 0 0 1 252 76 L 252 112" fill="none" stroke="var(--c-accent)" stroke-width="3.2" stroke-linecap="round" />
    <circle cx="210" cy="76" r="42" fill="var(--c-neutral-900)" stroke="var(--c-neutral-200)" stroke-width="4" />
    <circle cx="210" cy="76" r="5" fill="var(--c-neutral-200)" />
    <rect x="139" y="112" width="58" height="46" rx="8" fill="var(--c-accent)" fill-opacity="0.2" stroke="var(--c-accent)" stroke-width="3" />
    <rect x="223" y="112" width="58" height="46" rx="8" fill="var(--c-accent-2)" fill-opacity="0.18" stroke="var(--c-accent-2)" stroke-width="3" />
    <text x="168" y="148" text-anchor="middle" font-size="23" font-family="KaTeX_Main" fill="var(--c-accent)">A</text>
    <text x="252" y="148" text-anchor="middle" font-size="23" font-family="KaTeX_Main" fill="var(--c-accent-2)">B</text>
    <CourseArrow :from="{ x: 116, y: 120 }" :to="{ x: 116, y: 174 }" stroke="var(--c-accent-2)" :stroke-width="3" />
    <CourseArrow :from="{ x: 304, y: 169 }" :to="{ x: 304, y: 115 }" stroke="var(--c-accent-2)" :stroke-width="3" />
    <text x="116" y="199" text-anchor="middle" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">下降</text>
    <text x="304" y="199" text-anchor="middle" font-size="16" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">上升</text>
  </svg>
</template>

<style scoped>
.pulley-system {
  display: block;

  width: 100%;
  max-width: 430px;
  height: auto;
  margin: 0 auto;
}
</style>
