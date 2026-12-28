<!-- 第 4 页：油膜法估测分子大小——一滴油酸酒精溶液在水面铺成单分子油膜，由 V、S 求 d -->
<template>
  <svg viewBox="0 0 520 280" width="520" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="of-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-2)" stop-opacity="0.34" />
        <stop offset="55%" stop-color="var(--c-accent-2)" stop-opacity="0.16" />
        <stop offset="100%" stop-color="var(--c-bg)" stop-opacity="0.85" />
      </linearGradient>
      <radialGradient id="of-surface" cx="42%" cy="32%" r="72%">
        <stop offset="0%" stop-color="var(--c-velocity-light)" stop-opacity="0.45" />
        <stop offset="55%" stop-color="var(--c-accent-2)" stop-opacity="0.42" />
        <stop offset="100%" stop-color="var(--c-bg-soft)" stop-opacity="0.8" />
      </radialGradient>
      <radialGradient id="of-film" cx="40%" cy="30%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent-light)" stop-opacity="0.88" />
        <stop offset="55%" stop-color="var(--c-accent)" stop-opacity="0.66" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.28" />
      </radialGradient>
      <radialGradient id="of-bead" cx="34%" cy="30%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </radialGradient>
      <linearGradient id="of-glass" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="var(--c-neutral-200)" stop-opacity="0.04" />
        <stop offset="50%" stop-color="var(--c-neutral-200)" stop-opacity="0.34" />
        <stop offset="100%" stop-color="var(--c-neutral-200)" stop-opacity="0.04" />
      </linearGradient>
      <linearGradient id="of-drop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </linearGradient>
      <radialGradient id="of-tube" cx="34%" cy="50%" r="70%">
        <stop offset="0%" stop-color="var(--c-neutral-300)" stop-opacity="0.3" />
        <stop offset="100%" stop-color="var(--c-bg-soft)" stop-opacity="0.6" />
      </radialGradient>
    </defs>
    <!-- 玻璃浅盘与水面 -->
    <rect x="44" y="106" width="432" height="120" rx="22" fill="url(#of-water)" stroke="var(--c-neutral-300)" stroke-opacity="0.4" stroke-width="1.6" />
    <rect x="54" y="122" width="14" height="88" rx="7" fill="url(#of-glass)" />
    <ellipse cx="260" cy="108" rx="212" ry="32" fill="url(#of-surface)" stroke="var(--c-neutral-200)" stroke-opacity="0.35" stroke-width="1.4" />
    <ellipse cx="260" cy="110" rx="176" ry="24" fill="none" stroke="var(--c-neutral-200)" stroke-opacity="0.12" stroke-width="1" />
    <!-- 单分子油膜 -->
    <ellipse cx="272" cy="111" rx="138" ry="20" fill="url(#of-film)" stroke="var(--c-accent)" stroke-width="1.5" />
    <ellipse class="of-sheen" cx="248" cy="104" rx="84" ry="8" fill="var(--c-accent-light)" opacity="0.3" />
    <g fill="url(#of-bead)" opacity="0.95">
      <circle cx="176" cy="108" r="3.4" />
      <circle cx="192" cy="114" r="3.4" />
      <circle cx="208" cy="106" r="3.4" />
      <circle cx="224" cy="116" r="3.4" />
      <circle cx="240" cy="107" r="3.4" />
      <circle cx="256" cy="117" r="3.4" />
      <circle cx="272" cy="108" r="3.4" />
      <circle cx="288" cy="118" r="3.4" />
      <circle cx="304" cy="109" r="3.4" />
      <circle cx="320" cy="116" r="3.4" />
      <circle cx="336" cy="107" r="3.4" />
      <circle cx="352" cy="113" r="3.4" />
      <circle cx="368" cy="105" r="3.4" />
      <circle cx="200" cy="102" r="2.6" opacity="0.8" />
      <circle cx="232" cy="102" r="2.6" opacity="0.8" />
      <circle cx="264" cy="101" r="2.6" opacity="0.8" />
      <circle cx="296" cy="102" r="2.6" opacity="0.8" />
      <circle cx="328" cy="101" r="2.6" opacity="0.8" />
      <circle cx="360" cy="102" r="2.6" opacity="0.8" />
      <circle cx="216" cy="122" r="2.6" opacity="0.7" />
      <circle cx="248" cy="124" r="2.6" opacity="0.7" />
      <circle cx="280" cy="125" r="2.6" opacity="0.7" />
      <circle cx="312" cy="123" r="2.6" opacity="0.7" />
      <circle cx="344" cy="120" r="2.6" opacity="0.7" />
    </g>
    <!-- 滴管与正在落下的油酸液滴 -->
    <g class="of-drop">
      <ellipse cx="100" cy="18" rx="15" ry="12" fill="url(#of-tube)" stroke="var(--c-neutral-300)" stroke-opacity="0.5" stroke-width="1.4" />
      <rect x="89" y="28" width="22" height="46" rx="8" fill="url(#of-tube)" stroke="var(--c-neutral-300)" stroke-opacity="0.5" stroke-width="1.4" />
      <rect x="93" y="34" width="14" height="32" rx="6" fill="url(#of-drop)" opacity="0.85" />
      <path d="M94 74 L106 74 L102 88 L98 88 Z" fill="url(#of-tube)" stroke="var(--c-neutral-300)" stroke-opacity="0.5" stroke-width="1.2" />
      <path
        d="M100 94 C 96 102 93 106 93 110 A 7 7 0 0 0 107 110 C 107 106 104 102 100 94 Z"
        fill="url(#of-drop)"
        stroke="var(--c-accent-light)"
        stroke-width="1"
      />
    </g>
    <g fill="none" stroke="var(--c-accent)" stroke-width="1.3">
      <ellipse class="of-ripple" cx="100" cy="124" rx="24" ry="5" opacity="0.6" />
      <ellipse class="of-ripple of-ripple-2" cx="100" cy="124" rx="24" ry="5" opacity="0.4" />
    </g>
    <text x="124" y="42" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif">一滴油酸酒精溶液</text>
    <text x="68" y="204" fill="var(--c-velocity-light)" font-size="17" font-family="sans-serif">水面</text>
    <text x="272" y="158" fill="var(--c-accent-light)" font-size="19" font-family="sans-serif" text-anchor="middle">油膜（单分子层）</text>
    <text x="260" y="256" fill="var(--c-text-dim)" font-size="17" font-family="sans-serif" text-anchor="middle">
      测出油膜面积 <tspan font-family="KaTeX_Math" font-style="italic" font-size="19">S</tspan>，再由一滴油酸的体积
      <tspan font-family="KaTeX_Math" font-style="italic" font-size="19">V</tspan> 求厚度
      <tspan font-family="KaTeX_Math" font-style="italic" font-size="19">d</tspan>
    </text>
  </svg>
</template>

<style scoped>
.of-drop {
  transform-origin: center;
  transform-box: fill-box;
  animation: of-drop 2.6s ease-in-out infinite;
}

.of-sheen {
  animation: of-sheen 5s ease-in-out infinite alternate;
}

.of-ripple {
  transform-origin: center;
  transform-box: fill-box;
  animation: of-ripple 3s ease-out infinite;
}

.of-ripple-2 {
  animation-delay: 1.5s;
}

@keyframes of-drop {
  0%,
  100% {
    transform: translateY(-3px);
  }

  50% {
    transform: translateY(3px);
  }
}

@keyframes of-sheen {
  from {
    opacity: 0.18;
  }

  to {
    opacity: 0.42;
  }
}

@keyframes of-ripple {
  0% {
    opacity: 0.65;
    transform: scale(0.55);
  }

  100% {
    opacity: 0;
    transform: scale(1.35);
  }
}
</style>
