<template>
  <!-- 第 3 页黑体模型：空腔壁上的小孔让外界电磁波进入；波在腔内多次反射、被内壁吸收，几乎不再从小孔射出。
       空腔（而不是孔本身）可以看作理想黑体模型。 -->
  <svg
    viewBox="0 0 620 330"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="黑体模型：电磁波从小孔射入空腔，在腔内多次反射并被吸收"
  >
    <rect x="42" y="46" width="360" height="240" rx="24" fill="#0b1020" />
    <path
      d="M 402 46 H 66 Q 42 46 42 70 V 262 Q 42 286 66 286 H 402 M 402 46 V 126 M 402 194 V 286"
      fill="none"
      stroke="var(--c-text-dim)"
      stroke-width="4"
      stroke-linecap="round"
      opacity="0.9"
    />
    <text x="70" y="82" font-size="22" fill="var(--c-text-dim)">空腔</text>
    <text x="280" y="307" font-size="20" text-anchor="middle" fill="var(--c-text-dim)">
      内壁反复吸收
    </text>
    <g fill="none" stroke-linecap="round">
      <polyline
        points="540,160 402,160 306,90 206,242 126,130 170,224"
        stroke="var(--c-accent)"
        stroke-width="3"
        stroke-dasharray="1 0"
      />
      <polyline
        points="306,90 206,242 126,130 170,224"
        stroke="var(--c-accent)"
        stroke-width="3"
        opacity="0.75"
      />
    </g>
    <g fill="var(--c-accent)">
      <circle cx="306" cy="90" r="4" />
      <circle cx="206" cy="242" r="4" />
      <circle cx="126" cy="130" r="4" />
    </g>
    <CourseArrow
      :from="{ x: 590, y: 160 }"
      :to="{ x: 424, y: 160 }"
      stroke="var(--c-accent)"
      stroke-width="3.2"
    />
    <text x="470" y="130" font-size="22" fill="var(--c-text)">入射电磁波</text>
    <text x="470" y="198" font-size="22" fill="var(--c-accent)">小孔</text>
  </svg>
</template>
