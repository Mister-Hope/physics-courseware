<!-- 4.3 第 9 页：薄膜干涉光路——同一束光在前、后表面反射成两束相干光 -->
<template>
  <svg viewBox="0 0 760 312" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="li-tf-film" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7dd3fc" stop-opacity="0.3" />
        <stop offset="0.3" stop-color="#38bdf8" stop-opacity="0.08" />
        <stop offset="1" stop-color="#2563eb" stop-opacity="0.2" />
      </linearGradient>
      <linearGradient id="li-tf-surface" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#38bdf8" />
        <stop offset="0.5" stop-color="#e0f2fe" />
        <stop offset="1" stop-color="#60a5fa" />
      </linearGradient>
    </defs>
    <rect x="70" y="200" width="630" height="54" rx="6" fill="url(#li-tf-film)" />
    <line x1="76" y1="204" x2="694" y2="204" stroke="#e0f2fe" stroke-width="1.2" opacity="0.34" />
    <line x1="70" y1="200" x2="700" y2="200" stroke="url(#li-tf-surface)" stroke-width="3.4" />
    <line x1="70" y1="254" x2="700" y2="254" stroke="#3b82f6" stroke-width="3.4" opacity="0.9" />
    <text x="658" y="236" font-size="34" fill="var(--c-text)" text-anchor="middle">薄膜</text>
    <g stroke-linecap="round" opacity="0.15">
      <line x1="325" y1="48" x2="370" y2="200" stroke="#cbd5e1" stroke-width="10" />
      <line x1="370" y1="200" x2="415" y2="48" stroke="#f0b95a" stroke-width="10" />
      <line x1="370" y1="200" x2="384" y2="254" stroke="#e2a846" stroke-width="9" />
      <line x1="384" y1="254" x2="398" y2="200" stroke="#e2a846" stroke-width="9" />
      <line x1="398" y1="200" x2="443" y2="48" stroke="#f0b95a" stroke-width="10" />
    </g>
    <CourseArrow :from="{ x: 325, y: 48 }" :to="{ x: 370, y: 200 }" stroke="var(--c-text-dim)" :stroke-width="3.4" />
    <CourseArrow :from="{ x: 370, y: 200 }" :to="{ x: 415, y: 48 }" stroke="var(--c-accent-light)" :stroke-width="3.4" />
    <CourseArrow :from="{ x: 370, y: 200 }" :to="{ x: 384, y: 254 }" stroke="var(--c-accent)" :stroke-width="3.2" />
    <CourseArrow :from="{ x: 384, y: 254 }" :to="{ x: 398, y: 200 }" stroke="var(--c-accent)" :stroke-width="3.2" />
    <CourseArrow :from="{ x: 398, y: 200 }" :to="{ x: 443, y: 48 }" stroke="var(--c-accent-light)" :stroke-width="3.4" />
    <text x="304" y="42" font-size="34" fill="var(--c-text-dim)" text-anchor="middle">入射光</text>
    <text x="462" y="95" font-size="34" fill="var(--c-text)" font-weight="600">① 前表面反射</text>
    <text x="498" y="157" font-size="34" fill="var(--c-text)" font-weight="600">② 后表面反射</text>
    <circle cx="370" cy="200" r="10" fill="#e2a846" opacity="0.16" />
    <circle cx="384" cy="254" r="8" fill="#e2a846" opacity="0.14" />
    <g stroke="var(--c-text)" stroke-width="2" opacity="0.85">
      <line x1="52" y1="200" x2="52" y2="254" />
      <line x1="43" y1="200" x2="61" y2="200" />
      <line x1="43" y1="254" x2="61" y2="254" />
    </g>
    <text x="38" y="237" font-size="34" fill="var(--c-text)" text-anchor="end" font-family="KaTeX_Math" font-style="italic">d</text>
  </svg>
</template>
