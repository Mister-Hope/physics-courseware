<script setup lang="ts">
/** 第 7 页：火箭喷气。showArrows 时叠加燃气向后、火箭向前的方向箭头。 */
const { showArrows = false } = defineProps<{ showArrows?: boolean }>();
</script>

<template>
  <svg viewBox="0 0 900 310" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="rk-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8fafc" />
        <stop offset="0.45" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
      <linearGradient id="rk-nose" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5c66b" />
        <stop offset="1" stop-color="#b06a14" />
      </linearGradient>
      <linearGradient id="rk-fin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f5c66b" />
        <stop offset="1" stop-color="#a25b12" />
      </linearGradient>
      <radialGradient id="rk-glass" cx="35%" cy="30%" r="80%">
        <stop offset="0" stop-color="#7dd3fc" />
        <stop offset="0.5" stop-color="#1e3a5a" />
        <stop offset="1" stop-color="#0b1626" />
      </radialGradient>
    </defs>
    <g fill="var(--c-neutral-300)" opacity="0.55">
      <circle cx="38" cy="40" r="2.4" />
      <circle cx="104" cy="72" r="1.8" />
      <circle cx="70" cy="196" r="2" />
      <circle cx="168" cy="32" r="1.6" />
      <circle cx="860" cy="36" r="2" />
      <circle cx="812" cy="86" r="1.7" />
      <circle cx="870" cy="238" r="2.2" />
      <circle cx="790" cy="266" r="1.5" />
      <circle cx="40" cy="270" r="1.8" />
      <circle cx="150" cy="100" r="1.4" />
    </g>
    <g>
      <path
        d="M 330 116 L 640 116 C 700 116 754 139 808 164 C 754 189 700 212 640 212 L 330 212 Z"
        fill="url(#rk-body)"
        stroke="var(--c-neutral-500)"
        stroke-width="2"
      />
      <path d="M 640 116 C 700 116 754 139 808 164 C 754 189 700 212 640 212 Z" fill="url(#rk-nose)" />
      <path d="M 590 116 C 636 116 680 129 708 148 L 648 148 C 630 136 610 124 590 116 Z" fill="var(--c-accent)" opacity="0.5" />
      <circle cx="604" cy="164" r="24" fill="url(#rk-glass)" stroke="var(--c-physics)" stroke-width="4" />
      <circle cx="598" cy="158" r="6" fill="#fff" opacity="0.3" />
      <path d="M 334 116 L 282 76 L 346 92 Z" fill="url(#rk-fin)" />
      <path d="M 334 212 L 282 252 L 346 236 Z" fill="url(#rk-fin)" />
      <path d="M 330 126 L 276 116 L 276 208 L 330 198 Z" fill="var(--c-neutral-500)" stroke="var(--c-neutral-300)" stroke-width="2" />
      <path d="M 276 132 C 214 116 145 132 54 164 C 146 200 222 214 276 196 Z" fill="var(--c-danger)" opacity="0.28" />
      <path d="M 276 146 C 216 140 154 152 100 164 C 154 178 216 188 276 182 Z" fill="var(--c-accent)" opacity="0.82" />
      <path d="M 276 156 C 232 154 188 160 158 164 C 190 170 232 174 276 172 Z" fill="#fff3c4" opacity="0.68" />
      <g fill="var(--c-accent)" opacity="0.68">
        <circle cx="58" cy="178" r="4" />
        <circle cx="88" cy="128" r="3.2" />
        <circle cx="112" cy="204" r="4.4" />
        <circle cx="146" cy="104" r="2.5" />
        <circle cx="166" cy="222" r="3" />
        <circle cx="210" cy="98" r="2.8" />
        <circle cx="232" cy="226" r="2.4" />
      </g>
    </g>
    <g v-if="showArrows">
      <CourseArrow :from="{ x: 306, y: 278 }" :to="{ x: 66, y: 278 }" stroke="var(--c-physics)" :stroke-width="4.6" :head-size="16" />
      <text x="186" y="262" font-size="28" fill="var(--c-physics)" text-anchor="middle">燃气</text>
      <CourseArrow :from="{ x: 772, y: 66 }" :to="{ x: 886, y: 66 }" stroke="var(--c-accent)" :stroke-width="4.6" :head-size="16" />
      <text x="828" y="50" font-size="28" fill="var(--c-accent)" text-anchor="middle">火箭</text>
    </g>
  </svg>
</template>
