<script setup lang="ts">
/** 引课页（p2）：摩擦过的琥珀吸引轻小物体（教材 9.1 开篇现象）—— 琥珀晶石、带方向感的吸引电场与三片羽毛 */
</script>

<template>
  <svg viewBox="0 0 480 240" width="100%" xmlns="http://www.w3.org/2000/svg" style="display: block; overflow: visible">
    <defs>
      <radialGradient id="af-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.34" />
        <stop offset="0.6" stop-color="var(--c-accent)" stop-opacity="0.12" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="af-amber" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" stop-opacity="0.95" />
        <stop offset="0.35" stop-color="var(--c-accent)" stop-opacity="0.9" />
        <stop offset="0.72" stop-color="var(--c-gold)" stop-opacity="0.9" />
        <stop offset="1" stop-color="#8a4f12" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id="af-facet-light" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.6" />
        <stop offset="1" stop-color="var(--c-accent-light)" stop-opacity="0.08" />
      </linearGradient>
      <linearGradient id="af-feather" x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-50)" stop-opacity="0.95" />
        <stop offset="0.45" stop-color="var(--c-sky-soft)" stop-opacity="0.85" />
        <stop offset="1" stop-color="var(--c-neutral-500)" stop-opacity="0.9" />
      </linearGradient>
      <linearGradient id="af-feather-2" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-200)" stop-opacity="0.95" />
        <stop offset="0.55" stop-color="var(--c-neutral-400, var(--c-neutral-500))" stop-opacity="0.9" />
        <stop offset="1" stop-color="var(--c-neutral-600)" stop-opacity="0.95" />
      </linearGradient>
      <filter id="af-blur" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="7" />
      </filter>
      <filter id="af-soft" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="1.8" />
      </filter>
    </defs>

    <!-- 琥珀周围的暖色微光 -->
    <ellipse cx="152" cy="140" rx="118" ry="96" fill="url(#af-glow)" />
    <ellipse cx="150" cy="146" rx="88" ry="58" fill="var(--c-accent)" opacity="0.1" filter="url(#af-blur)" />

    <!-- 琥珀晶石：外轮廓 + 多切面 -->
    <path
      d="M 96 128 L 128 92 L 186 96 L 208 140 L 168 184 L 114 176 Z"
      fill="url(#af-amber)"
      stroke="var(--c-accent-light)"
      stroke-width="2.6"
      stroke-linejoin="round"
    />
    <!-- 切面明暗（中心放射） -->
    <g stroke="var(--c-accent-light)" stroke-width="0.9" stroke-linejoin="round" opacity="0.75">
      <path d="M 148 136 L 128 92 L 186 96 Z" fill="var(--c-neutral-50)" opacity="0.28" />
      <path d="M 148 136 L 186 96 L 208 140 Z" fill="#ffdf9e" opacity="0.22" />
      <path d="M 148 136 L 208 140 L 168 184 Z" fill="#8a4f12" opacity="0.34" />
      <path d="M 148 136 L 168 184 L 114 176 Z" fill="#5b320c" opacity="0.3" />
      <path d="M 148 136 L 114 176 L 96 128 Z" fill="#c77b22" opacity="0.22" />
      <path d="M 148 136 L 96 128 L 128 92 Z" fill="#ffe7b8" opacity="0.26" />
    </g>
    <g fill="none" stroke="var(--c-accent-light)" stroke-linecap="round" opacity="0.55">
      <path d="M 128 92 L 148 136 L 186 96" stroke-width="1.2" />
      <path d="M 148 136 L 208 140 L 168 184" stroke-width="1" opacity="0.6" />
      <path d="M 148 136 L 96 128" stroke-width="1" opacity="0.5" />
    </g>
    <!-- 内侧透光、包裹体与表面高光 -->
    <g fill="var(--c-neutral-50)">
      <ellipse cx="143" cy="111" rx="12" ry="4.5" transform="rotate(-34 143 111)" opacity="0.5" filter="url(#af-soft)" />
      <ellipse cx="139" cy="110" rx="7" ry="2" transform="rotate(-34 139 110)" opacity="0.85" />
      <ellipse cx="177" cy="112" rx="6" ry="1.8" transform="rotate(22 177 112)" opacity="0.45" />
      <ellipse cx="188" cy="147" rx="2.2" ry="1.2" transform="rotate(-12 188 147)" opacity="0.6" />
    </g>
    <g fill="#6b3a0d" opacity="0.4">
      <ellipse cx="158" cy="155" rx="6" ry="2.2" transform="rotate(24 158 155)" opacity="0.5" />
      <ellipse cx="134" cy="141" rx="3.4" ry="1.6" transform="rotate(-20 134 141)" opacity="0.5" />
      <circle cx="172" cy="160" r="1.6" opacity="0.8" />
      <circle cx="151" cy="167" r="1.1" opacity="0.8" />
      <circle cx="185" cy="122" r="1.1" opacity="0.7" />
    </g>
    <path d="M 100 127 L 130 95 L 184 99" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.4" stroke-linecap="round" opacity="0.55" />
    <path d="M 170 181 L 205 140" fill="none" stroke="#ffdf9e" stroke-width="1.2" stroke-linecap="round" opacity="0.45" />
    <!-- 微小的电荷拟人光点（不写符号，仅补充"带电"的暖光感） -->
    <g fill="var(--c-accent-light)" opacity="0.7">
      <circle cx="108" cy="122" r="1.1" />
      <circle cx="118" cy="108" r="0.9" />
      <circle cx="214" cy="124" r="1.1" />
      <circle cx="219" cy="156" r="0.9" />
      <circle cx="192" cy="188" r="1" />
    </g>

    <!-- 琥珀 → 羽毛的吸引作用：朝左收拢的三条金色虚线 -->
    <g fill="none" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" opacity="0.16" filter="url(#af-soft)">
      <path d="M 294 86 Q 258 98 224 118" />
      <path d="M 282 140 Q 252 140 224 140" />
      <path d="M 302 190 Q 260 178 224 160" />
    </g>
    <g fill="none" stroke="var(--c-accent-light)" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="1 7" opacity="0.85">
      <path d="M 294 86 Q 258 98 224 118" />
      <path d="M 282 140 Q 252 140 224 140" />
      <path d="M 302 190 Q 260 178 224 160" />
    </g>

    <!-- 三片轻小羽毛（由远及近都被吸向琥珀） -->
    <g transform="translate(344 84) rotate(-24) scale(.98)">
      <path
        d="M -28 2 C -14 -13 9 -16 29 -5 C 32 -2 34 2 35 4 C 20 14 0 17 -14 12 C -21 10 -26 6 -28 2 Z"
        fill="var(--c-bg-soft)"
        opacity="0.28"
        transform="translate(2 5)"
        filter="url(#af-soft)"
      />
      <path
        d="M -29 2 C -15 -13 9 -16 30 -5 C 33 -2 35 2 36 4 C 21 14 0 17 -14 12 C -22 10 -27 6 -29 2 Z"
        fill="url(#af-feather)"
        stroke="var(--c-neutral-50)"
        stroke-width="0.9"
        stroke-linejoin="round"
      />
      <path d="M -22 0 C -10 -9 8 -11 24 -4" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
      <path d="M -24 3 C -8 10 8 10 26 2" fill="none" stroke="var(--c-neutral-600)" stroke-width="2.2" stroke-linecap="round" opacity="0.25" />
      <g stroke="var(--c-neutral-50)" stroke-width="0.65" stroke-linecap="round" opacity="0.42">
        <path d="M -12 1 L -9 -8 M -4 1 L 1 -10 M 5 0 L 12 -9 M 13 -1 L 20 -5" fill="none" />
        <path d="M -12 3 L -8 9 M -3 3 L 3 11 M 6 2 L 13 10 M 15 1 L 22 6" fill="none" />
      </g>
      <path d="M -34 4 C -16 4 6 1 30 -2" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.5" stroke-linecap="round" />
    </g>
    <g transform="translate(322 142) rotate(-8)">
      <path
        d="M -30 3 C -15 -13 10 -17 31 -5 C 34 -2 36 2 37 5 C 21 15 -1 18 -15 12 C -23 10 -28 6 -30 3 Z"
        fill="var(--c-bg-soft)"
        opacity="0.28"
        transform="translate(2 5)"
        filter="url(#af-soft)"
      />
      <path
        d="M -31 3 C -16 -13 10 -17 32 -5 C 35 -2 37 2 38 5 C 22 15 -1 18 -15 12 C -23 10 -29 6 -31 3 Z"
        fill="url(#af-feather)"
        stroke="var(--c-neutral-50)"
        stroke-width="0.9"
        stroke-linejoin="round"
      />
      <path d="M -24 0 C -10 -10 9 -12 26 -4" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
      <path d="M -25 4 C -8 11 9 11 28 2" fill="none" stroke="var(--c-neutral-600)" stroke-width="2.2" stroke-linecap="round" opacity="0.25" />
      <g stroke="var(--c-neutral-50)" stroke-width="0.65" stroke-linecap="round" opacity="0.42">
        <path d="M -13 2 L -10 -8 M -4 1 L 1 -11 M 6 0 L 13 -10 M 15 -1 L 22 -5" fill="none" />
        <path d="M -13 4 L -9 10 M -3 4 L 3 12 M 7 3 L 14 11 M 17 2 L 24 7" fill="none" />
      </g>
      <path d="M -36 5 C -16 5 6 1 32 -2" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.5" stroke-linecap="round" />
    </g>
    <g transform="translate(352 192) rotate(10) scale(.94)">
      <path
        d="M -28 2 C -14 -13 9 -16 29 -5 C 32 -2 34 2 35 4 C 20 14 0 17 -14 12 C -21 10 -26 6 -28 2 Z"
        fill="var(--c-bg-soft)"
        opacity="0.28"
        transform="translate(2 5)"
        filter="url(#af-soft)"
      />
      <path
        d="M -29 2 C -15 -13 9 -16 30 -5 C 33 -2 35 2 36 4 C 21 14 0 17 -14 12 C -22 10 -27 6 -29 2 Z"
        fill="url(#af-feather)"
        stroke="var(--c-neutral-50)"
        stroke-width="0.9"
        stroke-linejoin="round"
      />
      <path d="M -22 0 C -10 -9 8 -11 24 -4" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.2" stroke-linecap="round" opacity="0.55" />
      <path d="M -24 3 C -8 10 8 10 26 2" fill="none" stroke="var(--c-neutral-600)" stroke-width="2.2" stroke-linecap="round" opacity="0.25" />
      <g stroke="var(--c-neutral-50)" stroke-width="0.65" stroke-linecap="round" opacity="0.42">
        <path d="M -12 1 L -9 -8 M -4 1 L 1 -10 M 5 0 L 12 -9 M 13 -1 L 20 -5" fill="none" />
        <path d="M -12 3 L -8 9 M -3 3 L 3 11 M 6 2 L 13 10 M 15 1 L 22 6" fill="none" />
      </g>
      <path d="M -34 4 C -16 4 6 1 30 -2" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.5" stroke-linecap="round" />
    </g>

    <!-- 标注 -->
    <text
      x="152"
      y="222"
      text-anchor="middle"
      font-size="17"
      font-weight="600"
      letter-spacing="2"
      fill="var(--c-accent-light)"
      font-family="system-ui, sans-serif"
    >
      琥珀
    </text>
  </svg>
</template>
