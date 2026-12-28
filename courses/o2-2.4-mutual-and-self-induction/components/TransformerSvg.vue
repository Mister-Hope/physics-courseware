<!--
  第 5 页应用图之一：变压器。
  同一铁芯上的原、副线圈，靠互感把能量从原线圈传到副线圈。
  矩形闭合铁芯的直腿上用共享 Solenoid（竖放）作连续螺旋绕组：5 匝，半径 12 刚好把 12 宽的芯柱包住；
  原线圈的接线端落在芯柱左侧 (98,70)/(98,126)，副线圈落在右侧 (212,70)/(212,126)，引线从这两处接出。
  原线圈绕向取"从下端看逆时针"（竖放时 direction=ccw），副线圈取反向的 cw：两柱是镜像对称的两条腿，
  取相反绕向只是让两段绕组的螺旋走向看起来对称（图上不标电流，副线圈实际绕向由工艺决定）。
-->
<template>
  <svg viewBox="0 0 320 230" width="100%" xmlns="http://www.w3.org/2000/svg" class="tf-svg" aria-hidden="true">
    <defs>
      <linearGradient id="tf-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#16233f" />
        <stop offset="55%" stop-color="var(--c-bg-soft)" />
        <stop offset="100%" stop-color="#0a1122" />
      </linearGradient>
      <radialGradient id="tf-warm" cx="44%" cy="44%" r="56%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.14" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="tf-core" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#cbd5e1" />
        <stop offset="35%" stop-color="#64748b" />
        <stop offset="65%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="tf-wire" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e2e8f0" />
        <stop offset="100%" stop-color="#64748b" />
      </linearGradient>
      <radialGradient id="tf-lamp" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fde68a" stop-opacity="0.55" />
        <stop offset="55%" stop-color="var(--c-accent)" stop-opacity="0.2" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="tf-source" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#fff7ed" />
        <stop offset="48%" stop-color="#f59e0b" />
        <stop offset="100%" stop-color="#7c2d12" />
      </radialGradient>
      <filter id="tf-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="320" height="230">
        <feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#020617" flood-opacity="0.6" />
      </filter>
      <filter id="tf-gold" filterUnits="userSpaceOnUse" x="0" y="0" width="320" height="230">
        <feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="var(--c-accent)" flood-opacity="0.75" />
      </filter>
      <filter id="tf-cyan" filterUnits="userSpaceOnUse" x="0" y="0" width="320" height="230">
        <feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="var(--c-accent-2)" flood-opacity="0.7" />
      </filter>
    </defs>
    <rect x="1" y="1" width="318" height="228" rx="18" fill="url(#tf-bg)" stroke="var(--c-border)" stroke-width="1.2" />
    <rect x="1" y="1" width="318" height="228" rx="18" fill="url(#tf-warm)" />
    <!-- 铁芯（闭合矩形）：左柱中心 x=110、右柱中心 x=200，柱宽 12 -->
    <rect x="110" y="50" width="90" height="110" rx="4" fill="none" stroke="#94a3b8" stroke-opacity="0.2" stroke-width="20" filter="url(#tf-soft)" />
    <rect x="110" y="50" width="90" height="110" rx="4" fill="none" stroke="url(#tf-core)" stroke-width="12" filter="url(#tf-soft)" />
    <rect x="111" y="51" width="88" height="108" rx="3" fill="none" stroke="#f8fafc" stroke-opacity="0.36" stroke-width="1.4" />
    <path d="M 116 54 H 194 M 116 156 H 194" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1.6" stroke-linecap="round" />
    <!-- 原线圈：5 匝连续绕组，接线端在左侧 (98,70) / (98,126) -->
    <g filter="url(#tf-gold)">
      <Solenoid
        :x="110"
        :y="98"
        :length="56"
        :radius="12"
        :turns="5"
        direction="ccw"
        orientation="vertical"
        :phase="180"
        :line-width="2.6"
        :back-opacity="0.32"
      />
    </g>
    <!-- 副线圈：5 匝连续绕组，接线端在右侧 (212,70) / (212,126) -->
    <g filter="url(#tf-cyan)">
      <Solenoid
        :x="200"
        :y="98"
        :length="56"
        :radius="12"
        :turns="5"
        direction="cw"
        orientation="vertical"
        :phase="0"
        :line-width="2.6"
        :back-opacity="0.32"
        color="var(--c-accent-2)"
      />
    </g>
    <!-- 原线圈回路：交流电源 -->
    <g fill="none" stroke="#94a3b8" stroke-opacity="0.2" stroke-width="8" stroke-linecap="round">
      <path d="M 98 70 H 70 V 126" />
      <path d="M 70 154 V 180 H 98 V 126" />
    </g>
    <g fill="none" stroke="url(#tf-wire)" stroke-width="2.4" stroke-linecap="round" filter="url(#tf-soft)">
      <path d="M 98 70 H 70 V 126" />
      <path d="M 70 154 V 180 H 98 V 126" />
    </g>
    <circle cx="70" cy="140" r="19" fill="var(--c-accent)" opacity="0.14" />
    <circle cx="70" cy="140" r="13" fill="url(#tf-source)" fill-opacity="0.7" stroke="#fde68a" stroke-width="1.5" filter="url(#tf-gold)" />
    <path d="M 60 140 q 5 -8 10 0 t 10 0" fill="none" stroke="#0f172a" stroke-width="1.9" stroke-linecap="round" />
    <!-- 副线圈回路：灯泡 -->
    <g fill="none" stroke="#94a3b8" stroke-opacity="0.2" stroke-width="8" stroke-linecap="round">
      <path d="M 212 70 H 250 V 107" />
      <path d="M 250 133 V 180 H 212 V 126" />
    </g>
    <g fill="none" stroke="url(#tf-wire)" stroke-width="2.4" stroke-linecap="round" filter="url(#tf-soft)">
      <path d="M 212 70 H 250 V 107" />
      <path d="M 250 133 V 180 H 212 V 126" />
    </g>
    <circle cx="250" cy="120" r="27" fill="url(#tf-lamp)" />
    <CircuitBulb :x="250" :y="120" :r="12" />
    <!-- 标签 -->
    <text x="110" y="208" text-anchor="middle" font-size="14" fill="var(--c-text)">原线圈</text>
    <text x="200" y="208" text-anchor="middle" font-size="14" fill="var(--c-text)">副线圈</text>
    <text x="155" y="110" text-anchor="middle" font-size="13" fill="var(--c-text-dim)">铁芯</text>
  </svg>
</template>
