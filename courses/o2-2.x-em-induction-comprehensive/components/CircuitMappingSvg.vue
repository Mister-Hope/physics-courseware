<!-- o2 综合 P2：切割磁感线的导体棒相当于电源，导轨左端电阻 R 为外电路 -->
<template>
  <svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" class="w-full">
    <FieldDots :x="176" :y="126" :cols="9" :rows="4" :spacing="30" :size="3" :opacity="0.55" dir="out" />
    <g fill="none" stroke="var(--c-text)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 92 110 H 448" />
      <path d="M 92 110 V 148" />
      <path d="M 92 198 V 242 H 448" />
    </g>
    <CircuitResistor :x="92" :y="173" orientation="vertical" :length="50" :thickness="16" label="R" />
    <line x1="258" y1="106" x2="258" y2="246" stroke="var(--c-accent)" stroke-width="7" stroke-linecap="round" />
    <CourseArrow :from="{ x: 258, y: 176 }" :to="{ x: 334, y: 176 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
    <text x="345" y="183" font-family="KaTeX_Math, serif" font-style="italic" font-size="21" fill="var(--c-velocity)">v</text>
    <text x="278" y="152" font-size="15" fill="var(--c-accent)">相当于电源</text>
    <text x="278" y="120" font-family="KaTeX_Math, serif" font-style="italic" font-size="19" fill="var(--c-accent)">E = Blv</text>
    <CourseArrow :from="{ x: 66, y: 193 }" :to="{ x: 66, y: 155 }" stroke="var(--c-physics)" :stroke-width="2.4" />
    <text x="42" y="181" font-family="KaTeX_Math, serif" font-style="italic" font-size="19" fill="var(--c-physics)">I</text>
    <text x="448" y="280" text-anchor="end" font-size="14" fill="var(--c-text-dim)">俯视图：磁场垂直纸面向外</text>
  </svg>
</template>
