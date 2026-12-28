<!--
  交流感应电动机（第 19 页）：三相绕组接三相电源，在空间中产生旋转磁场；
  转子是闭合导体，磁场相对它转动时其中产生感应电流，安培力推动转子跟着转。
  三个定子绕组用共享 Solenoid（连续螺旋线，竖向绕在极靴上），不要画成"矩形 + 几条横线"。
-->
<template>
  <svg
    class="fig-svg"
    viewBox="0 0 620 400"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="交流感应电动机的原理"
  >
    <defs>
      <linearGradient id="im-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient id="im-warm" cx="50%" cy="50%" r="52%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.16" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="im-pole" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#94a3b8" />
        <stop offset="45%" stop-color="#475569" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
      <radialGradient id="im-rotor" cx="38%" cy="34%" r="72%">
        <stop offset="0%" stop-color="#94a3b8" />
        <stop offset="52%" stop-color="#334155" />
        <stop offset="100%" stop-color="#0f172a" />
      </radialGradient>
      <radialGradient id="im-hub" cx="36%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#fef3c7" />
        <stop offset="45%" stop-color="var(--c-accent)" />
        <stop offset="100%" stop-color="#b45309" />
      </radialGradient>
      <radialGradient id="im-rotor-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.22" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <filter id="im-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#020617" flood-opacity="0.5" />
      </filter>
      <filter id="im-gold" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow
          dx="0"
          dy="0"
          stdDeviation="2.6"
          flood-color="var(--c-accent)"
          flood-opacity="0.75"
        />
      </filter>
      <filter id="im-cyan" filterUnits="userSpaceOnUse" x="0" y="0" width="620" height="400">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#93c5fd" flood-opacity="0.55" />
      </filter>
    </defs>
    <rect
      x="1"
      y="1"
      width="618"
      height="398"
      rx="20"
      fill="url(#im-bg)"
      stroke="var(--c-border)"
      stroke-width="1.2"
    />
    <rect x="1" y="1" width="618" height="398" rx="20" fill="url(#im-warm)" />
    <circle
      cx="310"
      cy="200"
      r="164"
      fill="none"
      stroke="var(--c-accent)"
      stroke-opacity="0.12"
      stroke-width="1"
      stroke-dasharray="3 7"
    />
    <g v-for="a in [0, 120, 240]" :key="a" :transform="`rotate(${a} 310 200)`">
      <rect
        x="278"
        y="36"
        width="64"
        height="56"
        rx="7"
        fill="url(#im-pole)"
        stroke="#cbd5e1"
        stroke-opacity="0.7"
        stroke-width="1.6"
        filter="url(#im-soft)"
      />
      <!-- 定子绕组：连续螺旋线绕在极靴上 -->
      <Solenoid
        :x="310"
        :y="64"
        :length="40"
        :radius="24"
        :turns="3"
        orientation="vertical"
        :line-width="2.2"
        :back-opacity="0.28"
      />
    </g>
    <g fill="none" stroke="var(--c-accent)">
      <circle cx="310" cy="200" r="106" stroke-opacity="0.16" stroke-width="9" />
      <circle
        cx="310"
        cy="200"
        r="94"
        stroke-opacity="0.28"
        stroke-width="1"
        stroke-dasharray="4 7"
      />
      <circle
        cx="310"
        cy="200"
        r="106"
        stroke-width="2.2"
        stroke-dasharray="10 8"
        filter="url(#im-gold)"
      />
    </g>
    <!-- 旋转磁场的方向：圆上右侧顺时针（向下）走的箭头 -->
    <g filter="url(#im-gold)">
      <CourseArrow
        :from="{ x: 416, y: 186 }"
        :to="{ x: 416, y: 214 }"
        stroke="var(--c-accent)"
        stroke-width="2.8"
      />
    </g>
    <text x="446" y="102" font-size="19" fill="var(--c-accent)">旋转磁场</text>
    <circle cx="310" cy="200" r="86" fill="url(#im-rotor-glow)" />
    <circle
      cx="310"
      cy="200"
      r="58"
      fill="url(#im-rotor)"
      stroke="#cbd5e1"
      stroke-width="3"
      filter="url(#im-soft)"
    />
    <circle
      cx="310"
      cy="200"
      r="52"
      fill="none"
      stroke="#ffffff"
      stroke-opacity="0.2"
      stroke-width="1.2"
    />
    <g stroke="#94a3b8" stroke-width="7" stroke-linecap="round" opacity="0.9">
      <line x1="310" y1="148" x2="310" y2="252" />
      <line x1="258" y1="200" x2="362" y2="200" />
      <line
        x1="310"
        y1="148"
        x2="310"
        y2="252"
        stroke="#e2e8f0"
        stroke-opacity="0.35"
        stroke-width="1.6"
      />
    </g>
    <circle cx="310" cy="200" r="14" fill="var(--c-accent)" opacity="0.28" />
    <circle
      cx="310"
      cy="200"
      r="12"
      fill="url(#im-hub)"
      stroke="#fde68a"
      stroke-width="1.2"
      filter="url(#im-gold)"
    />
    <text x="310" y="288" text-anchor="middle" font-size="19" fill="var(--c-text-dim)">转子</text>
  </svg>
</template>
