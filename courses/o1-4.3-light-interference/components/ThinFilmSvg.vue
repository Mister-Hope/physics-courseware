<!-- 4.3 第 9 页：薄膜干涉光路——同一束光在前、后表面反射成两束相干光 -->
<template>
  <svg viewBox="0 0 760 312" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="70" y="200" width="630" height="54" rx="4" fill="var(--c-physics)" opacity="0.16" />
    <line x1="70" y1="200" x2="700" y2="200" stroke="var(--c-physics-light)" stroke-width="3.2" />
    <line x1="70" y1="254" x2="700" y2="254" stroke="var(--c-physics)" stroke-width="3.2" opacity="0.85" />
    <text x="658" y="236" font-size="34" fill="var(--c-text)" text-anchor="middle">薄膜</text>
    <CourseArrow :from="{ x: 325, y: 48 }" :to="{ x: 370, y: 200 }" stroke="var(--c-text-dim)" :stroke-width="3.4" />
    <CourseArrow :from="{ x: 370, y: 200 }" :to="{ x: 415, y: 48 }" stroke="var(--c-accent-light)" :stroke-width="3.4" />
    <CourseArrow :from="{ x: 370, y: 200 }" :to="{ x: 384, y: 254 }" stroke="var(--c-accent)" :stroke-width="3.2" />
    <CourseArrow :from="{ x: 384, y: 254 }" :to="{ x: 398, y: 200 }" stroke="var(--c-accent)" :stroke-width="3.2" />
    <CourseArrow :from="{ x: 398, y: 200 }" :to="{ x: 443, y: 48 }" stroke="var(--c-accent-light)" :stroke-width="3.4" />
    <text x="304" y="42" font-size="34" fill="var(--c-text-dim)" text-anchor="middle">入射光</text>
    <text x="462" y="95" font-size="34" fill="var(--c-text)" font-weight="600">① 前表面反射</text>
    <text x="498" y="157" font-size="34" fill="var(--c-text)" font-weight="600">② 后表面反射</text>
    <g stroke="var(--c-text)" stroke-width="2" opacity="0.85">
      <line x1="52" y1="200" x2="52" y2="254" />
      <line x1="43" y1="200" x2="61" y2="200" />
      <line x1="43" y1="254" x2="61" y2="254" />
    </g>
    <text x="38" y="237" font-size="34" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">d</text>
  </svg>
</template>
