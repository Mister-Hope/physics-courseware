<script setup lang="ts">
/** 第 2 页：章鱼喷水。初态只显示章鱼和水流；点击后叠加喷水、运动方向箭头。 */
const { showArrows = false } = defineProps<{ showArrows?: boolean }>();
</script>

<template>
  <svg viewBox="0 0 900 310" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="o16-squid-jet" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="var(--c-physics)" stop-opacity="0.4" />
        <stop offset="0.55" stop-color="var(--c-physics)" stop-opacity="0.26" />
        <stop offset="1" stop-color="var(--c-physics)" stop-opacity="0.12" />
      </linearGradient>
      <radialGradient id="o16-squid-body" cx="32%" cy="24%" r="88%">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.5" stop-color="var(--c-neutral-700)" />
        <stop offset="1" stop-color="var(--c-neutral-900)" />
      </radialGradient>
    </defs>
    <g fill="var(--c-physics)" opacity="0.45">
      <circle cx="58" cy="48" r="4" />
      <circle cx="112" cy="30" r="2.6" />
      <circle cx="74" cy="98" r="2.6" />
      <circle cx="842" cy="56" r="3.5" />
      <circle cx="812" cy="92" r="2.4" />
      <circle cx="858" cy="236" r="3.4" />
      <circle cx="776" cy="258" r="2.4" />
      <circle cx="56" cy="236" r="2.8" />
    </g>
    <ellipse cx="556" cy="157" rx="44" ry="46" fill="var(--c-physics)" opacity="0.1" />
    <path d="M 530 148 C 630 120 728 120 852 148 C 730 188 626 192 530 170 Z" fill="url(#o16-squid-jet)" />
    <path d="M 548 158 C 644 147 732 146 832 156" fill="none" stroke="var(--c-physics)" stroke-width="3.2" stroke-linecap="round" opacity="0.58" />
    <g fill="var(--c-physics)" opacity="0.65">
      <circle cx="602" cy="128" r="5" />
      <circle cx="678" cy="118" r="3.8" />
      <circle cx="735" cy="211" r="4.2" />
      <circle cx="802" cy="126" r="3.4" />
      <circle cx="850" cy="182" r="4.6" />
    </g>
    <g fill="none" stroke="var(--c-neutral-300)" stroke-width="7" stroke-linecap="round">
      <path d="M 188 148 C 128 124 82 108 36 86" />
      <path d="M 180 166 C 122 156 76 160 20 172" />
      <path d="M 188 188 C 132 200 88 224 46 252" />
      <path d="M 192 208 C 152 232 120 256 92 282" />
    </g>
    <path d="M 460 85 C 508 92 534 105 548 122 L 528 140 Z" fill="var(--c-neutral-500)" opacity="0.8" />
    <path d="M 459 221 C 508 214 534 201 548 184 L 528 168 Z" fill="var(--c-neutral-500)" opacity="0.8" />
    <path
      d="M 190 154 C 190 95 256 64 346 76 C 430 88 500 118 524 162 C 500 206 430 236 346 246 C 256 258 190 226 190 154 Z"
      fill="url(#o16-squid-body)"
      stroke="var(--c-neutral-300)"
      stroke-width="3"
    />
    <path d="M 236 118 C 294 92 364 93 424 112" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity="0.16" />
    <g fill="none" stroke="var(--c-neutral-300)" stroke-width="2.4" opacity="0.45">
      <path d="M 368 82 C 380 110 388 132 390 154" />
      <path d="M 428 100 C 442 124 450 146 452 164" />
      <path d="M 370 238 C 380 218 388 198 390 178" />
    </g>
    <circle cx="258" cy="146" r="17" fill="#f5f0e2" />
    <circle cx="262" cy="147" r="8" fill="#0c1122" />
    <circle cx="265" cy="143" r="2.6" fill="#fff" />
    <path d="M 498 142 L 548 126 L 558 148 L 506 168 Z" fill="var(--c-accent-2)" opacity="0.87" />
    <g v-if="showArrows">
      <CourseArrow :from="{ x: 640, y: 63 }" :to="{ x: 852, y: 63 }" stroke="var(--c-physics)" :stroke-width="4.6" :head-size="16" />
      <text x="744" y="48" font-size="28" fill="var(--c-physics)" text-anchor="middle">喷水</text>
      <CourseArrow :from="{ x: 362, y: 288 }" :to="{ x: 94, y: 288 }" stroke="var(--c-accent)" :stroke-width="4.6" :head-size="16" />
      <text x="226" y="272" font-size="28" fill="var(--c-accent)" text-anchor="middle">运动</text>
    </g>
  </svg>
</template>
