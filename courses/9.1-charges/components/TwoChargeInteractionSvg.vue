<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";

/** 第 3 页「两种电荷」：玻璃棒与丝绸、橡胶棒与毛皮摩擦后各带什么电（初中结论），以及同种电荷相斥、异种电荷相吸。页面 clicks: 3 —— ① 出电性标记 ③ 出相互作用箭头。 */
const { $clicks } = useSlideContext();
const step = computed(() => Math.max(0, Math.min($clicks.value, 3)));
</script>

<template>
  <svg viewBox="0 0 640 330" width="100%" xmlns="http://www.w3.org/2000/svg" style="display: block; width: 100%; height: auto">
    <defs>
      <linearGradient id="tc-card" x1="0" y1="0" x2="0.7" y2="1">
        <stop offset="0" stop-color="var(--c-surface)" stop-opacity="0.92" />
        <stop offset="1" stop-color="var(--c-surface)" stop-opacity="0.4" />
      </linearGradient>
      <linearGradient id="tc-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-200)" stop-opacity="0.65" />
        <stop offset="0.35" stop-color="var(--c-neutral-50)" stop-opacity="0.32" />
        <stop offset="0.62" stop-color="var(--c-sky)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-accent-light)" stop-opacity="0.55" />
      </linearGradient>
      <linearGradient id="tc-silk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.95" />
        <stop offset="0.5" stop-color="var(--c-sky)" stop-opacity="0.72" />
        <stop offset="1" stop-color="#1e3a8a" stop-opacity="0.95" />
      </linearGradient>
      <linearGradient id="tc-rubber" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" />
        <stop offset="0.3" stop-color="var(--c-neutral-700)" />
        <stop offset="1" stop-color="#111827" />
      </linearGradient>
      <linearGradient id="tc-fur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d99a4e" stop-opacity="0.95" />
        <stop offset="0.55" stop-color="#a1622a" stop-opacity="0.95" />
        <stop offset="1" stop-color="#5c3417" stop-opacity="0.95" />
      </linearGradient>
      <radialGradient id="tc-pos" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#ffc2c2" />
        <stop offset="0.45" stop-color="var(--c-danger)" />
        <stop offset="1" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient id="tc-neg" cx="0.36" cy="0.3" r="0.8">
        <stop offset="0" stop-color="#c7e4ff" />
        <stop offset="0.45" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="#1d4ed8" />
      </radialGradient>
      <radialGradient id="tc-glow-red" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-danger)" stop-opacity="0.32" />
        <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="tc-glow-blue" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.3" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <filter id="tc-soft" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.2" />
      </filter>
    </defs>

    <!-- ===== 左上格：玻璃棒 + 丝绸 ===== -->
    <rect x="18" y="18" width="292" height="150" rx="18" fill="url(#tc-card)" stroke="var(--c-border)" stroke-width="1.4" />
    <ellipse cx="108" cy="72" rx="106" ry="52" fill="var(--c-accent)" opacity="0.08" filter="url(#tc-soft)" />
    <!-- 玻璃棒：倾斜的透明玻璃质感 -->
    <g transform="rotate(-7 110 72)">
      <rect x="46" y="62" width="128" height="20" rx="10" fill="var(--c-neutral-50)" opacity="0.06" transform="translate(0 7)" filter="url(#tc-soft)" />
      <rect x="46" y="62" width="128" height="20" rx="10" fill="url(#tc-glass)" stroke="var(--c-neutral-200)" stroke-width="1.4" />
      <rect x="54" y="65.5" width="104" height="4.2" rx="2.1" fill="var(--c-neutral-50)" opacity="0.72" />
      <rect x="58" y="74.5" width="78" height="1.6" rx="0.8" fill="var(--c-neutral-50)" opacity="0.28" />
      <ellipse cx="164" cy="72" rx="4" ry="8" fill="var(--c-neutral-50)" opacity="0.3" />
    </g>
    <!-- 丝绸：带褶皱的蓝紫色绢面 -->
    <g transform="translate(190 54) rotate(-3)">
      <path
        d="M 8 6 Q 52 -2 96 6 Q 102 12 95 20 L 99 30 Q 86 38 72 31 Q 58 38 44 31 Q 28 37 14 31 Q 4 38 -2 31 L 4 20 Q -3 12 8 6 Z"
        fill="var(--c-bg)"
        opacity="0.35"
        transform="translate(1 6)"
        filter="url(#tc-soft)"
      />
      <path
        d="M 8 6 Q 52 -2 96 6 Q 102 12 95 20 L 99 30 Q 86 38 72 31 Q 58 38 44 31 Q 28 37 14 31 Q 4 38 -2 31 L 4 20 Q -3 12 8 6 Z"
        fill="url(#tc-silk)"
        stroke="var(--c-accent-2)"
        stroke-width="1.2"
      />
      <path d="M 10 10 Q 50 4 92 10" fill="none" stroke="#dbeafe" stroke-width="2" stroke-linecap="round" opacity="0.55" />
      <path d="M 8 18 Q 34 25 58 17 Q 78 11 93 18" fill="none" stroke="#bfdbfe" stroke-width="1.4" stroke-linecap="round" opacity="0.45" />
      <path d="M 12 26 Q 34 32 52 25 M 62 24 Q 78 30 94 25" fill="none" stroke="#1e3a8a" stroke-width="1.6" stroke-linecap="round" opacity="0.5" />
      <path d="M 18 13 L 16 27 M 44 8 L 42 29 M 68 8 L 70 29 M 88 12 L 91 26" fill="none" stroke="#dbeafe" stroke-width="0.8" opacity="0.22" />
    </g>
    <text x="112" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="var(--c-accent-light)" font-family="system-ui, sans-serif">玻璃棒</text>
    <text x="243" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#93c5fd" font-family="system-ui, sans-serif">丝绸</text>

    <!-- ===== 右上格：橡胶棒 + 毛皮 ===== -->
    <rect x="330" y="18" width="292" height="150" rx="18" fill="url(#tc-card)" stroke="var(--c-border)" stroke-width="1.4" />
    <ellipse cx="548" cy="72" rx="96" ry="50" fill="var(--c-accent)" opacity="0.06" filter="url(#tc-soft)" />
    <!-- 橡胶棒：不透明深色哑光胶棒 -->
    <g transform="rotate(5 410 72)">
      <rect x="346" y="62" width="128" height="21" rx="10.5" fill="#000" opacity="0.5" transform="translate(0 7)" filter="url(#tc-soft)" />
      <rect x="346" y="61" width="128" height="21" rx="10.5" fill="url(#tc-rubber)" stroke="var(--c-neutral-500)" stroke-width="1.3" />
      <rect x="355" y="64" width="104" height="3.6" rx="1.8" fill="var(--c-neutral-200)" opacity="0.38" />
      <rect x="360" y="75.5" width="82" height="2" rx="1" fill="#000" opacity="0.35" />
      <g fill="var(--c-neutral-200)" opacity="0.22">
        <circle cx="362" cy="70" r="0.8" />
        <circle cx="384" cy="72" r="0.7" />
        <circle cx="402" cy="69" r="0.8" />
        <circle cx="424" cy="73" r="0.7" />
        <circle cx="448" cy="70" r="0.8" />
        <circle cx="462" cy="72" r="0.6" />
        <circle cx="370" cy="77" r="0.6" />
        <circle cx="436" cy="77" r="0.6" />
      </g>
    </g>
    <!-- 毛皮：暖棕绒毛 -->
    <g transform="translate(522 54) rotate(4)">
      <path
        d="M 4 12 Q 22 2 46 6 Q 68 0 92 10 Q 100 22 96 34 Q 84 46 62 40 Q 40 47 20 40 Q 4 46 -2 32 Q 0 20 4 12 Z"
        fill="#2a1608"
        opacity="0.5"
        transform="translate(1 6)"
        filter="url(#tc-soft)"
      />
      <path
        d="M 4 12 Q 22 2 46 6 Q 68 0 92 10 Q 100 22 96 34 Q 84 46 62 40 Q 40 47 20 40 Q 4 46 -2 32 Q 0 20 4 12 Z"
        fill="url(#tc-fur)"
        stroke="#d99a4e"
        stroke-width="1.2"
      />
      <g fill="none" stroke="#ffd9a3" stroke-width="1.2" stroke-linecap="round" opacity="0.55">
        <path d="M 8 14 Q 15 17 14 24" />
        <path d="M 22 10 Q 28 15 26 22" />
        <path d="M 38 8 Q 42 14 40 20" />
        <path d="M 54 8 Q 60 13 56 20" />
        <path d="M 70 8 Q 74 14 71 20" />
        <path d="M 84 12 Q 90 17 87 24" />
      </g>
      <g fill="none" stroke="#5c3417" stroke-width="1.4" stroke-linecap="round" opacity="0.65">
        <path d="M 12 30 Q 18 35 16 40" />
        <path d="M 30 29 Q 34 35 30 42" />
        <path d="M 48 30 Q 54 35 50 42" />
        <path d="M 66 29 Q 72 34 68 41" />
        <path d="M 82 30 Q 88 35 86 40" />
      </g>
      <path d="M 10 16 Q 50 8 90 16" fill="none" stroke="#ffe7c2" stroke-width="1.6" stroke-linecap="round" opacity="0.4" />
      <!-- 绒毛边缘 -->
      <path
        d="M 2 22 l -4 -2 M 4 28 l -5 2 M 96 20 l 5 -2 M 96 28 l 5 2 M 28 5 l -1 -4 M 56 4 l 2 -4 M 76 6 l 2 -4"
        fill="none"
        stroke="#d99a4e"
        stroke-width="1.2"
        stroke-linecap="round"
        opacity="0.7"
      />
    </g>
    <text x="414" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="var(--c-neutral-200)" font-family="system-ui, sans-serif">橡胶棒</text>
    <text x="568" y="134" text-anchor="middle" font-size="18" font-weight="600" fill="#f3c98b" font-family="system-ui, sans-serif">毛皮</text>

    <!-- 带电徽标（第 1 击出现） -->
    <g v-if="step >= 1">
      <circle cx="108" cy="68" r="26" fill="url(#tc-glow-red)" />
      <circle cx="108" cy="68" r="13" fill="url(#tc-pos)" stroke="#fee2e2" stroke-width="1.2" />
      <text x="108" y="68.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="20" fill="#fff7f2">+</text>

      <circle cx="243" cy="74" r="26" fill="url(#tc-glow-blue)" />
      <circle cx="243" cy="74" r="13" fill="url(#tc-neg)" stroke="#dbeafe" stroke-width="1.2" />
      <text x="243" y="74.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="20" fill="#f4f9ff">−</text>

      <circle cx="410" cy="74" r="26" fill="url(#tc-glow-blue)" />
      <circle cx="410" cy="74" r="13" fill="url(#tc-neg)" stroke="#dbeafe" stroke-width="1.2" />
      <text x="410" y="74.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="20" fill="#f4f9ff">−</text>

      <circle cx="568" cy="70" r="26" fill="url(#tc-glow-red)" />
      <circle cx="568" cy="70" r="13" fill="url(#tc-pos)" stroke="#fee2e2" stroke-width="1.2" />
      <text x="568" y="70.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="20" fill="#fff7f2">+</text>
    </g>

    <!-- 分隔线 -->
    <line x1="322" y1="198" x2="322" y2="302" stroke="var(--c-border)" stroke-width="1.2" stroke-dasharray="2 6" opacity="0.6" />

    <!-- ===== 左下：同种电荷相互排斥（第 3 击出现） ===== -->
    <g v-if="step >= 3">
      <circle cx="86" cy="226" r="46" fill="url(#tc-glow-red)" />
      <circle cx="226" cy="226" r="46" fill="url(#tc-glow-red)" />
      <!-- 球体：径向渐变 + 镜面高光 + 细描边 -->
      <circle cx="110" cy="226" r="19" fill="var(--c-danger)" opacity="0.25" transform="translate(2 4)" filter="url(#tc-soft)" />
      <circle cx="110" cy="226" r="19" fill="url(#tc-pos)" stroke="#fecaca" stroke-width="1.2" />
      <ellipse cx="104" cy="218" rx="6.5" ry="3.4" fill="var(--c-neutral-50)" opacity="0.42" transform="rotate(-28 104 218)" />
      <text x="110" y="226.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="24" fill="#fff7f2">+</text>
      <circle cx="202" cy="226" r="19" fill="var(--c-danger)" opacity="0.25" transform="translate(2 4)" filter="url(#tc-soft)" />
      <circle cx="202" cy="226" r="19" fill="url(#tc-pos)" stroke="#fecaca" stroke-width="1.2" />
      <ellipse cx="196" cy="218" rx="6.5" ry="3.4" fill="var(--c-neutral-50)" opacity="0.42" transform="rotate(-28 196 218)" />
      <text x="202" y="226.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="24" fill="#fff7f2">+</text>
      <!-- 背离彼此的排斥箭头 -->
      <CourseArrow :from="{ x: 80, y: 226 }" :to="{ x: 40, y: 226 }" :head-size="12" stroke="var(--c-accent-light)" stroke-width="3.4" />
      <CourseArrow :from="{ x: 232, y: 226 }" :to="{ x: 272, y: 226 }" :head-size="12" stroke="var(--c-accent-light)" stroke-width="3.4" />
      <circle cx="82" cy="226" r="2.2" fill="var(--c-accent-light)" opacity="0.8" />
      <circle cx="230" cy="226" r="2.2" fill="var(--c-accent-light)" opacity="0.8" />
      <text x="156" y="282" text-anchor="middle" font-size="17" font-weight="600" fill="var(--c-accent-light)" font-family="system-ui, sans-serif">
        同种电荷相互排斥
      </text>
    </g>

    <!-- ===== 右下：异种电荷相互吸引（第 3 击出现） ===== -->
    <g v-if="step >= 3">
      <circle cx="428" cy="226" r="46" fill="url(#tc-glow-red)" />
      <circle cx="504" cy="226" r="46" fill="url(#tc-glow-blue)" />
      <circle cx="428" cy="226" r="19" fill="var(--c-danger)" opacity="0.25" transform="translate(2 4)" filter="url(#tc-soft)" />
      <circle cx="428" cy="226" r="19" fill="url(#tc-pos)" stroke="#fecaca" stroke-width="1.2" />
      <ellipse cx="422" cy="218" rx="6.5" ry="3.4" fill="var(--c-neutral-50)" opacity="0.42" transform="rotate(-28 422 218)" />
      <text x="428" y="226.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="24" fill="#fff7f2">+</text>
      <circle cx="504" cy="226" r="19" fill="var(--c-velocity)" opacity="0.25" transform="translate(2 4)" filter="url(#tc-soft)" />
      <circle cx="504" cy="226" r="19" fill="url(#tc-neg)" stroke="#bfdbfe" stroke-width="1.2" />
      <ellipse cx="498" cy="218" rx="6.5" ry="3.4" fill="var(--c-neutral-50)" opacity="0.45" transform="rotate(-28 498 218)" />
      <text x="504" y="226.5" text-anchor="middle" dominant-baseline="central" font-family="KaTeX_Main" font-weight="700" font-size="24" fill="#f4f9ff">−</text>
      <!-- 彼此靠近的两支相向箭头 -->
      <CourseArrow :from="{ x: 451, y: 216 }" :to="{ x: 483, y: 216 }" :head-size="11" stroke="var(--c-accent-light)" stroke-width="3.4" />
      <CourseArrow :from="{ x: 483, y: 236 }" :to="{ x: 451, y: 236 }" :head-size="11" stroke="var(--c-accent-light)" stroke-width="3.4" />
      <text x="466" y="282" text-anchor="middle" font-size="17" font-weight="600" fill="var(--c-accent-light)" font-family="system-ui, sans-serif">
        异种电荷相互吸引
      </text>
    </g>
  </svg>
</template>
