<!-- 4.3 第 10 页：增透膜与增反膜——薄膜前、后表面反射的两束光分别相互削弱或加强 -->
<template>
  <svg viewBox="0 0 900 342" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g v-for="panel in panels" :key="panel.key">
      <text :x="panel.cx" y="37" font-size="34" font-weight="700" fill="var(--c-text)" text-anchor="middle">{{ panel.title }}</text>
      <rect :x="panel.cx - 170" y="144" width="340" height="56" rx="5" fill="var(--c-accent)" opacity="0.18" />
      <rect :x="panel.cx - 170" y="200" width="340" height="58" rx="5" fill="var(--c-physics)" opacity="0.17" />
      <line :x1="panel.cx - 170" y1="144" :x2="panel.cx + 170" y2="144" stroke="var(--c-accent-light)" stroke-width="3" />
      <line :x1="panel.cx - 170" y1="200" :x2="panel.cx + 170" y2="200" stroke="var(--c-accent)" stroke-width="3" />
      <text :x="panel.cx - 153" y="183" font-size="28" fill="var(--c-text)">薄膜</text>
      <text :x="panel.cx - 153" y="239" font-size="28" fill="var(--c-text-dim)">基底</text>
      <CourseArrow :from="{ x: panel.cx - 58, y: 54 }" :to="{ x: panel.cx - 18, y: 144 }" stroke="var(--c-text-dim)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: panel.cx - 18, y: 144 }" :to="{ x: panel.cx + 22, y: 54 }" stroke="var(--c-accent-light)" :stroke-width="3.2" />
      <CourseArrow :from="{ x: panel.cx - 18, y: 144 }" :to="{ x: panel.cx - 6, y: 200 }" stroke="var(--c-accent)" :stroke-width="2.8" />
      <CourseArrow :from="{ x: panel.cx - 6, y: 200 }" :to="{ x: panel.cx + 6, y: 144 }" stroke="var(--c-accent)" :stroke-width="2.8" />
      <CourseArrow :from="{ x: panel.cx + 6, y: 144 }" :to="{ x: panel.cx + 46, y: 54 }" stroke="var(--c-accent-light)" :stroke-width="3.2" />
      <text :x="panel.cx" y="291" font-size="30" fill="var(--c-text)" text-anchor="middle">{{ panel.note1 }}</text>
      <text :x="panel.cx" y="328" font-size="30" font-weight="700" :fill="panel.color" text-anchor="middle">{{ panel.note2 }}</text>
    </g>
    <line x1="450" y1="58" x2="450" y2="320" stroke="var(--c-border)" stroke-width="1.8" stroke-dasharray="7 7" />
  </svg>
</template>

<script setup lang="ts">
interface Panel {
  key: string;
  cx: number;
  title: string;
  note1: string;
  note2: string;
  color: string;
}

const panels: Panel[] = [
  {
    key: "ar",
    cx: 230,
    title: "增透膜",
    note1: "两束反射光相互削弱",
    note2: "→ 透射光增强",
    color: "var(--c-physics-light)",
  },
  {
    key: "hr",
    cx: 670,
    title: "增反膜",
    note1: "两束反射光相互加强",
    note2: "→ 反射光增强",
    color: "var(--c-accent-light)",
  },
];
</script>
