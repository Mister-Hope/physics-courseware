<script setup lang="ts">
/** 第 6 页「原子为什么显电中性」：核内 3 个质子（带正电）、3 个中子（不带电），核外 3 个电子（带负电）。 数量画成"可以数出来"的三对，不写"一样多"三个字——那是这一页要学生自己看出来的结论。 */
</script>

<template>
  <svg viewBox="0 0 520 280" width="100%" xmlns="http://www.w3.org/2000/svg" style="display: block; overflow: visible">
    <defs>
      <radialGradient id="at-proton" cx="0.36" cy="0.3" r="0.82">
        <stop offset="0" stop-color="#fecaca" />
        <stop offset="0.5" stop-color="var(--c-danger)" />
        <stop offset="1" stop-color="#991b1b" />
      </radialGradient>
      <radialGradient id="at-neutron" cx="0.36" cy="0.3" r="0.82">
        <stop offset="0" stop-color="#e2e8f0" />
        <stop offset="0.52" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="#334155" />
      </radialGradient>
      <radialGradient id="at-electron" cx="0.36" cy="0.3" r="0.82">
        <stop offset="0" stop-color="#e0f2fe" />
        <stop offset="0.5" stop-color="#60a5fa" />
        <stop offset="1" stop-color="#2563eb" />
      </radialGradient>
      <radialGradient id="at-glow-blue" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.36" />
        <stop offset="0.55" stop-color="var(--c-velocity)" stop-opacity="0.12" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="at-glow-nucleus" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.22" />
        <stop offset="0.6" stop-color="var(--c-accent)" stop-opacity="0.06" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <filter id="at-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
    </defs>

    <!-- 三条约化轨道：旋转成原子徽记 -->
    <g fill="none" stroke="var(--c-accent-2)" stroke-width="1.4" stroke-dasharray="2.5 7" stroke-linecap="round" opacity="0.46">
      <ellipse cx="246" cy="148" rx="142" ry="46" />
      <ellipse cx="246" cy="148" rx="142" ry="46" transform="rotate(60 246 148)" />
      <ellipse cx="246" cy="148" rx="142" ry="46" transform="rotate(-60 246 148)" />
    </g>
    <g fill="none" stroke="var(--c-accent-2)" stroke-width="5" opacity="0.1" filter="url(#at-soft)">
      <ellipse cx="246" cy="148" rx="142" ry="46" />
      <ellipse cx="246" cy="148" rx="142" ry="46" transform="rotate(60 246 148)" />
      <ellipse cx="246" cy="148" rx="142" ry="46" transform="rotate(-60 246 148)" />
    </g>

    <!-- 原子核的柔光 -->
    <circle cx="246" cy="148" r="64" fill="url(#at-glow-nucleus)" />
    <circle cx="246" cy="148" r="28" fill="var(--c-bg)" opacity="0.55" filter="url(#at-soft)" />

    <!-- 原子核：3 个质子（暖红 +）+ 3 个中子（冷灰，不带电），六核子成簇 -->
    <g stroke-width="1.4">
      <!-- 中子（先画在后层） -->
      <g>
        <circle cx="264.5" cy="138.5" r="14.5" fill="url(#at-neutron)" stroke="#cbd5e1" stroke-opacity="0.55" />
        <ellipse cx="259" cy="132.5" rx="4.6" ry="2.3" fill="#fff" opacity="0.4" transform="rotate(-28 259 132.5)" />
        <circle cx="246" cy="167" r="14.5" fill="url(#at-neutron)" stroke="#cbd5e1" stroke-opacity="0.55" />
        <ellipse cx="240.5" cy="161" rx="4.6" ry="2.3" fill="#fff" opacity="0.4" transform="rotate(-28 240.5 161)" />
        <circle cx="226.5" cy="138.5" r="14.5" fill="url(#at-neutron)" stroke="#cbd5e1" stroke-opacity="0.55" />
        <ellipse cx="221" cy="132.5" rx="4.6" ry="2.3" fill="#fff" opacity="0.4" transform="rotate(-28 221 132.5)" />
      </g>
      <!-- 质子（暖红渐变 +） -->
      <g>
        <circle cx="246" cy="129" r="14.5" fill="url(#at-proton)" stroke="#fecaca" stroke-opacity="0.8" />
        <ellipse cx="240.5" cy="123" rx="4.6" ry="2.3" fill="#fff" opacity="0.45" transform="rotate(-28 240.5 123)" />
        <text x="246" y="129.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="19" fill="#fff7f2">
          +
        </text>

        <circle cx="265" cy="157.5" r="14.5" fill="url(#at-proton)" stroke="#fecaca" stroke-opacity="0.8" />
        <ellipse cx="259.5" cy="151.5" rx="4.6" ry="2.3" fill="#fff" opacity="0.45" transform="rotate(-28 259.5 151.5)" />
        <text x="265" y="158" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="19" fill="#fff7f2">+</text>

        <circle cx="227" cy="157.5" r="14.5" fill="url(#at-proton)" stroke="#fecaca" stroke-opacity="0.8" />
        <ellipse cx="221.5" cy="151.5" rx="4.6" ry="2.3" fill="#fff" opacity="0.45" transform="rotate(-28 221.5 151.5)" />
        <text x="227" y="158" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="19" fill="#fff7f2">+</text>
      </g>
    </g>

    <!-- 核外 3 个电子：三条轨道各 1 个（径向渐变 + 高光 + −） -->
    <g>
      <circle cx="388" cy="148" r="23" fill="url(#at-glow-blue)" />
      <circle cx="246" cy="65.6" r="23" fill="url(#at-glow-blue)" />
      <circle cx="246" cy="230.4" r="23" fill="url(#at-glow-blue)" />

      <circle cx="388" cy="148" r="15" fill="var(--c-velocity)" opacity="0.28" transform="translate(0 3)" filter="url(#at-soft)" />
      <circle cx="388" cy="148" r="11.5" fill="url(#at-electron)" stroke="#bfdbfe" stroke-width="1.1" />
      <ellipse cx="384.5" cy="143.5" rx="4" ry="2" fill="#fff" opacity="0.6" transform="rotate(-28 384.5 143.5)" />
      <text x="388" y="148.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="17" fill="#fff">−</text>

      <circle cx="246" cy="65.6" r="11.5" fill="url(#at-electron)" stroke="#bfdbfe" stroke-width="1.1" />
      <ellipse cx="242.5" cy="61.1" rx="4" ry="2" fill="#fff" opacity="0.6" transform="rotate(-28 242.5 61.1)" />
      <text x="246" y="66.1" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="17" fill="#fff">−</text>

      <circle cx="246" cy="230.4" r="11.5" fill="url(#at-electron)" stroke="#bfdbfe" stroke-width="1.1" />
      <ellipse cx="242.5" cy="225.9" rx="4" ry="2" fill="#fff" opacity="0.6" transform="rotate(-28 242.5 225.9)" />
      <text x="246" y="230.9" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="17" fill="#fff">−</text>
    </g>

    <!-- 引线标注 -->
    <line x1="146" y1="40" x2="236" y2="120" stroke="var(--c-danger)" stroke-width="1.3" stroke-linecap="round" opacity="0.6" />
    <circle cx="236" cy="120" r="2.4" fill="var(--c-danger)" />
    <text x="42" y="38" font-size="17" font-weight="600" fill="var(--c-danger)" font-family="system-ui, sans-serif">质子：带正电</text>

    <line x1="384" y1="252" x2="256" y2="176" stroke="var(--c-neutral-200)" stroke-width="1.3" stroke-linecap="round" opacity="0.45" />
    <circle cx="256" cy="176" r="2.4" fill="var(--c-neutral-200)" />
    <text x="380" y="264" font-size="17" font-weight="600" fill="var(--c-neutral-200)" font-family="system-ui, sans-serif">中子：不带电</text>

    <line x1="403" y1="86" x2="393" y2="134" stroke="#60a5fa" stroke-width="1.3" stroke-linecap="round" opacity="0.7" />
    <circle cx="393" cy="134" r="2.4" fill="#60a5fa" />
    <text x="396" y="76" font-size="17" font-weight="600" fill="#7dd3fc" font-family="system-ui, sans-serif">电子：带负电</text>
  </svg>
</template>
