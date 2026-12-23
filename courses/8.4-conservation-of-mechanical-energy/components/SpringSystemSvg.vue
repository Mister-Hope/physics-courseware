<script setup lang="ts">
const SPRING_POINTS: string = ((): string => {
  const points: string[] = ["135,112"];
  const start = 135;
  const end = 345;
  const turns = 10;
  const step = (end - start) / (turns * 2);

  for (let index = 1; index < turns * 2; index += 1) points.push(`${(start + step * index).toFixed(1)},${index % 2 === 0 ? 126 : 98}`);

  points.push(`${end},112`);

  return points.join(" ");
})();
</script>

<template>
  <svg class="spring-system" viewBox="0 0 480 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光滑水平面上，A、B 两物块由一根轻弹簧相连">
    <line x1="42" y1="135" x2="438" y2="135" stroke="var(--c-neutral-300)" stroke-width="3" stroke-linecap="round" />
    <SurfaceHatch :from="{ x: 42, y: 135 }" :to="{ x: 438, y: 135 }" side="below" :thickness="12" :gap="22" :line-width="1.8" />
    <polyline :points="SPRING_POINTS" fill="none" stroke="var(--c-accent)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
    <rect x="75" y="88" width="60" height="47" rx="8" fill="var(--c-accent-2)" fill-opacity="0.18" stroke="var(--c-accent-2)" stroke-width="3" />
    <rect x="345" y="88" width="60" height="47" rx="8" fill="var(--c-accent-2)" fill-opacity="0.18" stroke="var(--c-accent-2)" stroke-width="3" />
    <text x="105" y="122" text-anchor="middle" font-size="23" font-family="KaTeX_Main" fill="var(--c-accent-2)">A</text>
    <text x="375" y="122" text-anchor="middle" font-size="23" font-family="KaTeX_Main" fill="var(--c-accent-2)">B</text>
    <CourseArrow :from="{ x: 63, y: 110 }" :to="{ x: 20, y: 110 }" stroke="var(--c-accent-2)" :stroke-width="3" />
    <CourseArrow :from="{ x: 417, y: 110 }" :to="{ x: 460, y: 110 }" stroke="var(--c-accent-2)" :stroke-width="3" />
    <text x="240" y="32" text-anchor="middle" font-size="18" font-family="system-ui, sans-serif" fill="var(--c-text-dim)">光滑水平面</text>
  </svg>
</template>

<style scoped>
.spring-system {
  display: block;

  width: 100%;
  max-width: 440px;
  height: auto;
  margin: 0 auto;
}
</style>
