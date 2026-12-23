<script setup lang="ts">
// 第 4 页：气垫导轨装置；step 1 = 调平，2 = 光电门测速，3 = 碰前、碰后各测一次
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <svg viewBox="0 0 900 270" role="img" aria-label="气垫导轨、滑块、光电门和数字计时器">
    <defs>
      <linearGradient id="at-rail" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.28" stop-color="#94a3b8" />
        <stop offset="0.62" stop-color="#64748b" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="at-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.32" stop-color="#f5bd5b" />
        <stop offset="1" stop-color="#c47722" />
      </linearGradient>
      <linearGradient id="at-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dbeafe" />
        <stop offset="0.32" stop-color="#7cb8fb" />
        <stop offset="1" stop-color="#366ac8" />
      </linearGradient>
      <linearGradient id="at-device" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#334155" />
        <stop offset="1" stop-color="#0f172a" />
      </linearGradient>
      <linearGradient id="at-post" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#c7d2e2" />
        <stop offset="0.45" stop-color="#8b9bb0" />
        <stop offset="1" stop-color="#3f4c5f" />
      </linearGradient>
      <linearGradient id="at-screen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1626" />
        <stop offset="1" stop-color="#15273f" />
      </linearGradient>
      <radialGradient id="at-led" cx="35%" cy="30%" r="80%">
        <stop offset="0" stop-color="#a5f3fc" />
        <stop offset="0.6" stop-color="#22d3ee" />
        <stop offset="1" stop-color="#0e7490" />
      </radialGradient>
    </defs>
    <SurfaceHatch :from="{ x: 40, y: 246 }" :to="{ x: 860, y: 246 }" side="below" />
    <rect
      v-if="step >= 1"
      x="44"
      y="138"
      width="812"
      height="46"
      rx="16"
      fill="var(--c-accent)"
      opacity="0.08"
    />
    <rect
      x="54"
      y="146"
      width="792"
      height="28"
      rx="14"
      fill="url(#at-rail)"
      stroke="var(--c-text)"
      stroke-width="2"
    />
    <line x1="78" y1="148" x2="822" y2="148" stroke="var(--c-text-mute)" stroke-width="1.2" />
    <rect x="62" y="151" width="776" height="2.4" rx="1.2" fill="#fff" opacity="0.16" />
    <g fill="var(--c-text-mute)">
      <circle v-for="i in 14" :key="i" :cx="82 + (i - 1) * 56" cy="160" r="2" />
    </g>
    <g>
      <rect
        x="186"
        y="174"
        width="22"
        height="62"
        rx="4"
        fill="url(#at-gold)"
        stroke="var(--c-text)"
        stroke-width="1.6"
      />
      <rect
        x="160"
        y="232"
        width="74"
        height="12"
        rx="4"
        fill="url(#at-blue)"
        stroke="var(--c-text)"
        stroke-width="1.6"
      />
      <rect
        x="692"
        y="174"
        width="22"
        height="62"
        rx="4"
        fill="url(#at-gold)"
        stroke="var(--c-text)"
        stroke-width="1.6"
      />
      <rect
        x="666"
        y="232"
        width="74"
        height="12"
        rx="4"
        fill="url(#at-blue)"
        stroke="var(--c-text)"
        stroke-width="1.6"
      />
    </g>
    <g v-if="step >= 1">
      <rect
        x="44"
        y="138"
        width="812"
        height="46"
        rx="16"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="2"
        stroke-dasharray="7 6"
      />
      <text x="52" y="104" font-size="23" fill="var(--c-accent)">调平</text>
      <path
        d="M 112 112 Q 150 118 184 141"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
      />
      <path
        d="M 184 141 l -13 -1 l 8 -10"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
        stroke-linecap="round"
      />
    </g>
    <g>
      <path
        d="M 300 174 V 94 H 346 V 174"
        fill="none"
        stroke="url(#at-post)"
        stroke-width="3.4"
        stroke-linecap="round"
      />
      <path
        d="M 622 174 V 94 H 668 V 174"
        fill="none"
        stroke="url(#at-post)"
        stroke-width="3.4"
        stroke-linecap="round"
      />
      <text x="323" y="84" text-anchor="middle" font-size="20" fill="#cbd5e1">
        光电门 1
      </text>
      <text x="645" y="84" text-anchor="middle" font-size="20" fill="#cbd5e1">
        光电门 2
      </text>
      <path d="M 650 94 V 36 H 720" fill="none" stroke="#94a3b8" stroke-width="1.4" />
      <circle v-if="step >= 2" cx="352" cy="104" r="9" fill="var(--c-accent)" opacity="0.22" />
      <circle cx="352" cy="104" r="4" :fill="step >= 2 ? 'var(--c-accent)' : '#475569'" />
      <circle v-if="step >= 2" cx="674" cy="104" r="9" fill="var(--c-accent)" opacity="0.22" />
      <circle cx="674" cy="104" r="4" :fill="step >= 2 ? 'var(--c-accent)' : '#475569'" />
      <line
        v-if="step >= 2"
        x1="300"
        y1="128"
        x2="346"
        y2="128"
        stroke="var(--c-accent)"
        stroke-width="2"
        opacity="0.8"
      />
      <line
        v-if="step >= 2"
        x1="622"
        y1="128"
        x2="668"
        y2="128"
        stroke="var(--c-accent)"
        stroke-width="2"
        opacity="0.8"
      />
      <rect
        x="720"
        y="12"
        width="154"
        height="70"
        rx="8"
        fill="url(#at-device)"
        stroke="#94a3b8"
        stroke-width="1.6"
      />
      <rect
        x="730"
        y="20"
        width="134"
        height="30"
        rx="4"
        fill="url(#at-screen)"
        stroke="var(--c-border)"
        stroke-width="1"
      />
      <text
        x="797"
        y="43"
        text-anchor="middle"
        font-size="23"
        font-family="KaTeX_Main"
        fill="var(--c-text)"
      >
        0.0083 s
      </text>
      <circle cx="734" cy="68" r="7" fill="#22d3ee" opacity="0.16" />
      <circle cx="734" cy="68" r="3.2" fill="url(#at-led)" />
      <text x="797" y="70" text-anchor="middle" font-size="20" fill="#cbd5e1">
        数字计时器
      </text>
    </g>
    <g v-if="step >= 2">
      <rect
        x="288"
        y="68"
        width="70"
        height="112"
        rx="8"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <rect
        x="610"
        y="68"
        width="70"
        height="112"
        rx="8"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <rect
        x="712"
        y="6"
        width="170"
        height="86"
        rx="10"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.8"
        stroke-dasharray="6 5"
      />
      <text
        x="40"
        y="40"
        font-size="26"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="var(--c-text)"
      >
        v = d / Δt
      </text>
    </g>
    <rect
      v-if="step >= 3"
      x="116"
      y="68"
      width="468"
      height="86"
      rx="12"
      fill="var(--c-accent)"
      opacity="0.08"
    />
    <g>
      <ellipse cx="184" cy="148" rx="56" ry="4" fill="#000" opacity="0.35" />
      <ellipse cx="514" cy="148" rx="56" ry="4" fill="#000" opacity="0.35" />
      <rect
        x="128"
        y="110"
        width="112"
        height="36"
        rx="7"
        fill="url(#at-gold)"
        stroke="var(--c-accent-2)"
        stroke-width="2.2"
      />
      <rect x="137" y="116" width="94" height="5" rx="2.5" fill="#fff" opacity="0.35" />
      <rect
        x="160"
        y="80"
        width="9"
        height="30"
        rx="2"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-mute)"
        stroke-width="1.4"
      />
      <text
        x="184"
        y="136"
        text-anchor="middle"
        font-size="25"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="#3b2208"
      >
        A
      </text>
      <text
        x="166"
        y="74"
        text-anchor="middle"
        font-size="22"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="#e2e8f0"
      >
        d
      </text>
      <rect
        x="458"
        y="110"
        width="112"
        height="36"
        rx="7"
        fill="url(#at-blue)"
        stroke="#bfdbfe"
        stroke-width="2.2"
      />
      <rect x="467" y="116" width="94" height="5" rx="2.5" fill="#fff" opacity="0.4" />
      <rect
        x="490"
        y="80"
        width="9"
        height="30"
        rx="2"
        fill="var(--c-surface-solid)"
        stroke="var(--c-text-mute)"
        stroke-width="1.4"
      />
      <text
        x="514"
        y="136"
        text-anchor="middle"
        font-size="25"
        font-family="KaTeX_Math"
        font-style="italic"
        fill="#10204a"
      >
        B
      </text>
    </g>
    <g v-if="step >= 1">
      <path
        d="M 44 184 H 856"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="1.4"
        opacity="0.55"
      />
    </g>
  </svg>
</template>
