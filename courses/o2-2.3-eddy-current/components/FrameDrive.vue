<!--
  电磁驱动（第 17、18 页）：蹄形磁体绕竖直支点转动，两磁极间的铝框跟着转。
  俯视图。step 每加一，磁体转过 90°，铝框只转过约 70°——铝框总是落后于磁场，
  正因为它与磁场之间有相对运动，才会有感应电流、才会受到推动它的安培力。
-->
<script setup lang="ts">
import { computed } from "vue";

const { step = 0 } = defineProps<{
  /** 0 静止；1 磁体转 90°；2 磁体再转 90°（累计 180°） */
  step?: number;
}>();

const magnetAngle = computed(() => Math.max(0, Math.min(step, 2)) * 90);
const frameAngle = computed(() => magnetAngle.value * 0.62);
</script>

<template>
  <svg
    class="fig-svg"
    viewBox="0 0 620 360"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="旋转的蹄形磁体带动铝框转动"
  >
    <defs>
      <linearGradient id="fd-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient id="fd-warm" cx="50%" cy="53%" r="55%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.1" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="fd-steel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="34%" stop-color="#e2e8f0" />
        <stop offset="62%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#475569" />
      </linearGradient>
      <linearGradient id="fd-n" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fca5a5" />
        <stop offset="38%" stop-color="var(--c-danger)" />
        <stop offset="100%" stop-color="#991b1b" />
      </linearGradient>
      <linearGradient id="fd-s" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#93c5fd" />
        <stop offset="38%" stop-color="var(--c-velocity)" />
        <stop offset="100%" stop-color="#1e40af" />
      </linearGradient>
      <linearGradient id="fd-alu" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="42%" stop-color="#cbd5e1" />
        <stop offset="70%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#e2e8f0" />
      </linearGradient>
      <filter id="fd-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="360">
        <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#020617" flood-opacity="0.55" />
      </filter>
      <filter id="fd-gold" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="360">
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="2.4"
          flood-color="var(--c-accent)"
          flood-opacity="0.75"
        />
      </filter>
      <filter id="fd-metal" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="360">
        <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="#bae6fd" flood-opacity="0.55" />
      </filter>
    </defs>
    <rect
      x="1"
      y="1"
      width="618"
      height="358"
      rx="20"
      fill="url(#fd-bg)"
      stroke="var(--c-border)"
      stroke-width="1.2"
    />
    <rect x="1" y="1" width="618" height="358" rx="20" fill="url(#fd-warm)" />
    <text x="310" y="32" text-anchor="middle" font-size="20" fill="var(--c-text-dim)">
      从上向下看
    </text>
    <g :transform="`rotate(${magnetAngle} 310 190)`" class="fd-magnet">
      <path
        d="M 84 150 L 84 100 L 536 100 L 536 150"
        fill="none"
        stroke="var(--c-neutral-500)"
        stroke-opacity="0.28"
        stroke-width="32"
        stroke-linejoin="round"
      />
      <path
        d="M 84 150 L 84 100 L 536 100 L 536 150"
        fill="none"
        stroke="url(#fd-steel)"
        stroke-width="26"
        stroke-linejoin="round"
        filter="url(#fd-soft)"
      />
      <path
        d="M 84 113 L 532 113"
        fill="none"
        stroke="#ffffff"
        stroke-opacity="0.34"
        stroke-width="2"
        stroke-linecap="round"
      />
      <!-- 两个极靴：配色与字母同共享 BarMagnet（N 红 / S 蓝、KaTeX_Main 正体、深底色字母） -->
      <rect
        x="58"
        y="148"
        width="52"
        height="88"
        rx="6"
        fill="var(--c-danger)"
        opacity="0.25"
        filter="url(#fd-gold)"
      />
      <rect
        x="60"
        y="150"
        width="48"
        height="84"
        rx="4"
        fill="url(#fd-n)"
        stroke="#fecaca"
        stroke-opacity="0.55"
        stroke-width="1.2"
      />
      <rect x="64" y="154" width="6" height="76" rx="3" fill="#ffffff" opacity="0.28" />
      <rect
        x="510"
        y="148"
        width="52"
        height="88"
        rx="6"
        fill="var(--c-velocity)"
        opacity="0.25"
        filter="url(#fd-metal)"
      />
      <rect
        x="512"
        y="150"
        width="48"
        height="84"
        rx="4"
        fill="url(#fd-s)"
        stroke="#bfdbfe"
        stroke-opacity="0.6"
        stroke-width="1.2"
      />
      <rect x="516" y="154" width="6" height="76" rx="3" fill="#ffffff" opacity="0.28" />
      <text
        x="84"
        y="202"
        text-anchor="middle"
        font-size="28"
        font-family="KaTeX_Main"
        fill="var(--c-bg-soft)"
      >
        N
      </text>
      <text
        x="536"
        y="202"
        text-anchor="middle"
        font-size="28"
        font-family="KaTeX_Main"
        fill="var(--c-bg-soft)"
      >
        S
      </text>
      <!-- 磁极间的磁场：从 N 指向 S -->
      <line
        x1="108"
        y1="192"
        x2="468"
        y2="192"
        stroke="var(--c-accent)"
        stroke-opacity="0.18"
        stroke-width="9"
        stroke-linecap="round"
      />
      <line
        x1="108"
        y1="192"
        x2="468"
        y2="192"
        stroke="var(--c-accent)"
        stroke-width="2"
        stroke-dasharray="7 6"
      />
      <g filter="url(#fd-gold)">
        <CourseArrow
          :from="{ x: 466, y: 192 }"
          :to="{ x: 506, y: 192 }"
          stroke="var(--c-accent)"
          stroke-width="2.8"
        />
      </g>
    </g>
    <g :transform="`rotate(${frameAngle} 310 190)`" class="fd-frame">
      <rect
        x="246"
        y="136"
        width="128"
        height="108"
        rx="9"
        fill="#bae6fd"
        opacity="0.1"
        filter="url(#fd-metal)"
      />
      <rect
        x="250"
        y="140"
        width="120"
        height="100"
        rx="5"
        fill="var(--c-neutral-400)"
        fill-opacity="0.1"
        stroke="url(#fd-alu)"
        stroke-width="5"
        filter="url(#fd-metal)"
      />
      <rect
        x="253"
        y="143"
        width="114"
        height="94"
        rx="3"
        fill="none"
        stroke="#ffffff"
        stroke-opacity="0.35"
        stroke-width="1.2"
      />
    </g>
    <circle cx="310" cy="190" r="13" fill="var(--c-accent)" opacity="0.18" />
    <circle
      cx="310"
      cy="190"
      r="5"
      fill="#e2e8f0"
      stroke="var(--c-accent)"
      stroke-width="1.6"
      filter="url(#fd-gold)"
    />
  </svg>
</template>

<style scoped>
.fd-magnet,
.fd-frame {
  transition: transform 2.4s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
