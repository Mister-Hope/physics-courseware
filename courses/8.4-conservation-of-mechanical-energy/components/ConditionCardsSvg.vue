<script setup lang="ts">
/**
 * 第 11 / 12 页（守恒条件的判断）：教材练习 1 的四个情境，一次只画两个。 `pair="ab"` 画 A 跳伞匀速下落、B 抛出的标枪；`pair="cd"` 画 C 沿光滑斜面匀速上升、D 压缩弹簧后弹回的小球。 只画情境、不画受力分析——判断留给学生，做功分析由页面文字逐条给出。 视觉：双玻璃情境卡 +
 * 渐变道具（伞衣、标枪、金属块、弹簧）+ 运动箭头。
 */
const { pair = "ab" } = defineProps<{ pair?: "ab" | "cd" }>();
const uid = (id: string): string => `${id}-${pair}`;
</script>

<template>
  <svg class="fig-cond-cards" viewBox="0 0 840 244" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient :id="uid('cc-panel')" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#16233f" />
        <stop offset="0.55" stop-color="#0d1730" />
        <stop offset="1" stop-color="#0a1122" />
      </linearGradient>
      <linearGradient :id="uid('cc-ok')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#6ee7b7" />
        <stop offset="1" stop-color="#0d9488" />
      </linearGradient>
      <linearGradient :id="uid('cc-amber')" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fde68a" />
        <stop offset="0.5" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient :id="uid('cc-rail')" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#64748b" />
        <stop offset="0.55" stop-color="#e2e8f0" />
        <stop offset="1" stop-color="#94a3b8" />
      </linearGradient>
      <linearGradient :id="uid('cc-floor')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#334155" />
        <stop offset="0.5" stop-color="#94a3b8" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient :id="uid('cc-wall')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#94a3b8" />
        <stop offset="0.45" stop-color="#475569" />
        <stop offset="1" stop-color="#1e293b" />
      </linearGradient>
      <linearGradient :id="uid('cc-javelin')" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#b45309" />
        <stop offset="0.45" stop-color="#fbbf24" />
        <stop offset="1" stop-color="#fef3c7" />
      </linearGradient>
      <radialGradient :id="uid('cc-ball')" cx="0.34" cy="0.28" r="0.82">
        <stop offset="0" stop-color="#fef3c7" />
        <stop offset="0.45" stop-color="#f59e0b" />
        <stop offset="1" stop-color="#b45309" />
      </radialGradient>
      <radialGradient :id="uid('cc-halo')" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#fbbf24" stop-opacity="0.4" />
        <stop offset="1" stop-color="#fbbf24" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="uid('cc-halo-teal')" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.35" />
        <stop offset="1" stop-color="#2dd4bf" stop-opacity="0" />
      </radialGradient>
      <filter :id="uid('cc-glow')" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="2.6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter :id="uid('cc-shadow')" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#020617" flood-opacity="0.6" />
      </filter>
      <clipPath :id="uid('cc-clip-l')"><rect x="14" y="8" width="400" height="228" rx="18" /></clipPath>
      <clipPath :id="uid('cc-clip-r')"><rect x="426" y="8" width="400" height="228" rx="18" /></clipPath>
    </defs>

    <!-- 两张玻璃情境卡 -->
    <rect x="14" y="8" width="400" height="228" rx="18" :fill="`url(#${uid('cc-panel')})`" stroke="#334155" stroke-width="1.4" />
    <rect x="426" y="8" width="400" height="228" rx="18" :fill="`url(#${uid('cc-panel')})`" stroke="#334155" stroke-width="1.4" />

    <template v-if="pair === 'ab'">
      <!-- A 跳伞运动员匀速下落 -->
      <g :clip-path="`url(#${uid('cc-clip-l')})`">
        <circle cx="52" cy="16" r="76" fill="#34d399" opacity="0.07" />
        <circle cx="356" cy="70" r="2" fill="#93c5fd" opacity="0.5" />
        <circle cx="384" cy="168" r="1.6" fill="#93c5fd" opacity="0.4" />
        <circle cx="70" cy="128" r="1.4" fill="#93c5fd" opacity="0.35" />
        <ellipse cx="336" cy="204" rx="44" ry="14" fill="#93c5fd" opacity="0.08" />
        <ellipse cx="64" cy="206" rx="40" ry="12" fill="#93c5fd" opacity="0.06" />
      </g>
      <text x="36" y="42" font-size="16" fill="#cbd5e1" font-family="system-ui" font-weight="600">A 跳伞运动员匀速下落</text>
      <circle cx="200" cy="138" r="72" :fill="`url(#${uid('cc-halo-teal')})`" class="cc-breathe" />
      <!-- 伞衣：拱形 + 扇形分幅 + 底缘波浪 -->
      <path
        d="M 92 130 Q 200 38 308 130 Q 284 120 260 130 Q 236 120 212 130 Q 200 125 188 130 Q 164 120 140 130 Q 116 120 92 130 Z"
        :fill="`url(#${uid('cc-ok')})`"
        stroke="#a7f3d0"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <path
        d="M 200 84 Q 166 96 140 128 M 200 84 Q 180 98 164 128 M 200 84 Q 200 102 200 127 M 200 84 Q 220 98 236 128 M 200 84 Q 234 96 260 128"
        fill="none"
        stroke="#064e3b"
        stroke-width="1.3"
        opacity="0.45"
      />
      <path d="M 200 84 Q 148 84 108 122" fill="none" stroke="#ecfdf5" stroke-width="1.4" opacity="0.45" />
      <!-- 伞绳 -->
      <line x1="96" y1="128" x2="192" y2="176" stroke="#cbd5e1" stroke-width="1.6" opacity="0.85" />
      <line x1="304" y1="128" x2="208" y2="176" stroke="#cbd5e1" stroke-width="1.6" opacity="0.85" />
      <!-- 运动员 -->
      <circle cx="200" cy="180" r="9" :fill="`url(#${uid('cc-amber')})`" stroke="#fde68a" stroke-width="1.4" />
      <path
        d="M 200 190 Q 200 200 200 206 M 200 193 Q 184 198 178 188 M 200 193 Q 216 198 222 188 M 200 206 Q 190 212 184 218 M 200 206 Q 210 212 216 218"
        fill="none"
        stroke="#fbbf24"
        stroke-width="5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <!-- 下落方向 -->
      <line x1="262" y1="142" x2="262" y2="198" stroke="#93c5fd" stroke-width="2" stroke-dasharray="4 6" opacity="0.4" />
      <CourseArrow :from="{ x: 262, y: 178 }" :to="{ x: 262, y: 222 }" stroke="#93c5fd" :stroke-width="2.6" />
      <text x="274" y="206" font-size="16" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>

      <!-- B 抛出的标枪在空中运动 -->
      <g :clip-path="`url(#${uid('cc-clip-r')})`">
        <circle cx="800" cy="20" r="78" fill="#f59e0b" opacity="0.07" />
        <circle cx="452" cy="176" r="1.6" fill="#93c5fd" opacity="0.4" />
        <circle cx="788" cy="192" r="1.8" fill="#93c5fd" opacity="0.4" />
        <circle cx="462" cy="84" r="1.4" fill="#93c5fd" opacity="0.35" />
      </g>
      <text x="448" y="42" font-size="16" fill="#cbd5e1" font-family="system-ui" font-weight="600">B 抛出的标枪在空中运动</text>
      <!-- 飞行轨迹 -->
      <path d="M 460 204 Q 606 56 792 148" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="7 6" opacity="0.55" />
      <circle cx="460" cy="204" r="4" fill="#fbbf24" />
      <text x="466" y="224" font-size="13" fill="#94a3b8" font-family="system-ui">抛出点</text>
      <!-- 光晕与标枪 -->
      <circle cx="606" cy="128" r="58" :fill="`url(#${uid('cc-halo')})`" opacity="0.65" class="cc-breathe" />
      <g :filter="`url(#${uid('cc-shadow')})`">
        <path d="M 500 180 L 668 83" :stroke="`url(#${uid('cc-javelin')})`" stroke-width="6" stroke-linecap="round" fill="none" />
        <path d="M 688.8 71 L 672.5 90.8 L 663.5 75.2 Z" fill="#fde68a" stroke="#fbbf24" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M 512 169 L 520 187 L 528 170 Z" fill="#f87171" opacity="0.85" />
        <line x1="552" y1="160" x2="560" y2="174" stroke="#7c2d12" stroke-width="2" opacity="0.7" />
        <line x1="562" y1="154" x2="570" y2="168" stroke="#7c2d12" stroke-width="2" opacity="0.7" />
      </g>
      <!-- 速度方向（沿标枪轴线，画在旁侧） -->
      <CourseArrow :from="{ x: 548, y: 148 }" :to="{ x: 616, y: 109 }" stroke="#93c5fd" :stroke-width="2.6" />
      <text x="598" y="154" font-size="16" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>
    </template>

    <template v-else>
      <!-- C 金属块沿光滑斜面匀速上升 -->
      <g :clip-path="`url(#${uid('cc-clip-l')})`">
        <circle cx="30" cy="16" r="78" fill="#3b82f6" opacity="0.09" />
        <circle cx="370" cy="44" r="1.6" fill="#93c5fd" opacity="0.4" />
        <circle cx="86" cy="66" r="1.3" fill="#93c5fd" opacity="0.35" />
      </g>
      <text x="34" y="42" font-size="16" fill="#cbd5e1" font-family="system-ui" font-weight="600">C 金属块沿光滑斜面匀速上升</text>
      <line x1="44" y1="210" x2="388" y2="210" :stroke="`url(#${uid('cc-floor')})`" stroke-width="3" stroke-linecap="round" />
      <SurfaceHatch :from="{ x: 48, y: 211 }" :to="{ x: 384, y: 211 }" side="below" :thickness="9" :gap="19" />
      <path d="M 62 208 L 326 110 L 326 208 Z" fill="#3b82f6" opacity="0.1" />
      <line x1="62" y1="208" x2="326" y2="110" :stroke="`url(#${uid('cc-rail')})`" stroke-width="5" stroke-linecap="round" />
      <line x1="68" y1="204" x2="326" y2="109" stroke="#ffffff" stroke-width="1.2" opacity="0.35" />
      <!-- 沿斜面上升的流线 -->
      <path
        class="cc-flow"
        d="M 236 146 L 304 122"
        fill="none"
        stroke="#93c5fd"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-dasharray="3 10"
        opacity="0.5"
      />
      <!-- 金属块 -->
      <circle cx="186" cy="140" r="42" :fill="`url(#${uid('cc-halo')})`" class="cc-breathe" />
      <g transform="rotate(-20.4 186 144)" :filter="`url(#${uid('cc-shadow')})`">
        <rect x="164" y="130" width="44" height="26" rx="5" :fill="`url(#${uid('cc-amber')})`" stroke="#fde68a" stroke-width="1.6" />
        <rect x="169" y="134" width="34" height="4.4" rx="2.2" fill="#ffffff" opacity="0.45" />
      </g>
      <!-- 细绳拉力：沿斜面向上 -->
      <line x1="198" y1="138" x2="330" y2="89" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="330" cy="89" r="4" fill="#e2e8f0" />
      <!-- 速度方向（沿斜面向上，画在物块旁侧） -->
      <CourseArrow :from="{ x: 216, y: 162 }" :to="{ x: 274, y: 140 }" stroke="#93c5fd" :stroke-width="2.6" />
      <text x="264" y="168" font-size="16" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>

      <!-- D 压缩弹簧后又被弹回的小球 -->
      <g :clip-path="`url(#${uid('cc-clip-r')})`">
        <circle cx="818" cy="16" r="76" fill="#34d399" opacity="0.07" />
        <circle cx="446" cy="60" r="1.6" fill="#93c5fd" opacity="0.4" />
        <circle cx="466" cy="180" r="1.3" fill="#93c5fd" opacity="0.35" />
      </g>
      <text x="448" y="42" font-size="16" fill="#cbd5e1" font-family="system-ui" font-weight="600">D 压缩弹簧后又被弹回的小球</text>
      <line x1="440" y1="210" x2="806" y2="210" :stroke="`url(#${uid('cc-floor')})`" stroke-width="3" stroke-linecap="round" />
      <SurfaceHatch :from="{ x: 444, y: 211 }" :to="{ x: 802, y: 211 }" side="below" :thickness="9" :gap="19" />
      <!-- 右侧竖直墙 -->
      <rect x="790" y="106" width="20" height="104" rx="4" :fill="`url(#${uid('cc-wall')})`" stroke="#64748b" stroke-width="1.4" />
      <line x1="794" y1="110" x2="794" y2="206" stroke="#e2e8f0" stroke-width="1.2" opacity="0.35" />
      <!-- 弹簧（从墙向左伸到小球） -->
      <circle cx="640" cy="158" r="58" :fill="`url(#${uid('cc-halo')})`" class="cc-breathe" />
      <path
        class="cc-spring"
        d="M 790 158 L 778 158 L 770 142 L 754 174 L 738 142 L 722 174 L 706 142 L 690 174 L 674 142 L 658 174 L 650 158 L 638 158"
        fill="none"
        stroke="#34d399"
        stroke-width="3.4"
        stroke-linecap="round"
        stroke-linejoin="round"
        :filter="`url(#${uid('cc-glow')})`"
      />
      <!-- 压缩后的虚影 -->
      <circle cx="704" cy="158" r="15" fill="none" stroke="#6ee7b7" stroke-width="1.8" stroke-dasharray="4 5" opacity="0.4" />
      <!-- 小球 -->
      <circle cx="638" cy="158" r="16" :fill="`url(#${uid('cc-amber')})`" stroke="#fde68a" stroke-width="1.6" />
      <ellipse cx="632" cy="151" rx="4.4" ry="2.8" fill="#ffffff" opacity="0.8" transform="rotate(-28 632 151)" />
      <!-- 速度方向：向左弹回 -->
      <CourseArrow :from="{ x: 572, y: 158 }" :to="{ x: 492, y: 158 }" stroke="#93c5fd" :stroke-width="2.6" />
      <text x="530" y="146" font-size="16" fill="#93c5fd" font-family="KaTeX_Math" font-style="italic">v</text>
      <path d="M 610 136 Q 590 130 574 138 M 606 184 Q 586 190 570 182" fill="none" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round" opacity="0.35" />
    </template>
  </svg>
</template>

<style scoped>
.fig-cond-cards {
  display: block;
  flex: 0 0 auto;
  width: 100%;
  height: auto;
}

.cc-breathe {
  animation: cc-breathe 3.4s ease-in-out infinite;
}

.cc-flow {
  animation: cc-flow 2s linear infinite;
}

.cc-spring {
  transform-origin: 790px 158px;
  animation: cc-spring 2.4s ease-in-out infinite;
}

@keyframes cc-breathe {
  0%,
  100% {
    opacity: 0.55;
  }

  50% {
    opacity: 1;
  }
}

@keyframes cc-flow {
  to {
    stroke-dashoffset: -52;
  }
}

@keyframes cc-spring {
  0%,
  100% {
    transform: translateX(0);
  }

  50% {
    transform: translateX(3px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc-breathe,
  .cc-flow,
  .cc-spring {
    animation: none;
  }
}
</style>
