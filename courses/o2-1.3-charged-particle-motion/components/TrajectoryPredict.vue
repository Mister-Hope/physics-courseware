<!--
  第 16 页 · 思考题（第一课时收尾 → 引出第二课时）
  —— 问题：洛伦兹力只改变速度的方向、不改变速度的大小，垂直磁场射入的电子束会走出什么轨迹？
     三个候选（直线 / 抛物线 / 圆）先并排摆出常显，点一下才判对错并给依据。
  物理：电子束在磁场中只受洛伦兹力，而 F_洛 恒垂直于 v ⇒ 速率不变、方向均匀改变 ⇒ 匀速圆周运动。
        "抛物线"是学生最常有的错误直觉（拿重力场的平抛套过来），所以特意摆出来对比。
  待细化方向：可让学生先举手投票再点开。
  判定颜色：错误项一律走危险色（--c-danger），正确项走物理青（--c-physics）；
            解释小字保持暗灰（那是讲解，不整段飘红）。点击前后只换颜色、不增删元素，避免位移。
-->
<script setup>
import { useId } from "vue";

const uid = useId().replaceAll(":", "");
const { step = 0 } = defineProps({
  step: { type: Number, default: 0 },
});

const revealed = () => step >= 1;

/** 三个候选；只有第 3 个（圆）正确 */
const options = [
  { key: "line", label: "直线" },
  { key: "parabola", label: "抛物线" },
  { key: "circle", label: "圆周" },
];

/** 磁场符号阵列（⊙ 垂直纸面向外） */
const fieldDots = [
  { x: 70, y: 34 },
  { x: 170, y: 34 },
  { x: 256, y: 34 },
  { x: 70, y: 140 },
  { x: 170, y: 140 },
  { x: 256, y: 140 },
  { x: 120, y: 140 },
  { x: 210, y: 34 },
];
</script>

<template>
  <div class="grid grid-cols-3 gap-5">
    <div
      v-for="(opt, i) in options"
      :key="opt.key"
      class="overflow-hidden rounded-2xl border"
      style="background-color: color-mix(in srgb, var(--c-neutral-900) 30%, transparent)"
      :style="
        !revealed()
          ? { borderColor: 'color-mix(in srgb, var(--c-neutral-700) 60%, transparent)' }
          : i === 2
            ? {
                borderColor: 'color-mix(in srgb, var(--c-physics) 80%, transparent)',
                backgroundColor: 'color-mix(in srgb, var(--c-physics) 5%, transparent)',
              }
            : { borderColor: 'color-mix(in srgb, var(--c-danger) 60%, transparent)' }
      "
    >
      <svg
        viewBox="0 0 300 170"
        xmlns="http://www.w3.org/2000/svg"
        class="w-full tp-svg"
        role="img"
        :aria-label="`候选轨迹：${opt.label}`"
      >
        <defs>
          <radialGradient :id="`tp-${uid}-${opt.key}-field`" cx="50%" cy="46%" r="72%">
            <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.13" />
            <stop offset="58%" stop-color="var(--c-velocity)" stop-opacity="0.07" />
            <stop offset="100%" stop-color="var(--c-neutral-900)" stop-opacity="0" />
          </radialGradient>
          <linearGradient :id="`tp-${uid}-${opt.key}-trail`" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0.25" />
            <stop offset="45%" stop-color="#60a5fa" />
            <stop offset="100%" stop-color="#bfdbfe" />
          </linearGradient>
          <linearGradient :id="`tp-${uid}-${opt.key}-gold`" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.35" />
            <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.1" />
          </linearGradient>
          <pattern
            :id="`tp-${uid}-${opt.key}-grid`"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="var(--c-border)" stroke-width="0.6" />
          </pattern>
          <filter :id="`tp-${uid}-${opt.key}-glow`" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter :id="`tp-${uid}-${opt.key}-dot`" x="-80%" y="-80%" width="260%" height="260%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="2.2"
              flood-color="var(--c-accent)"
              flood-opacity="0.55"
            />
          </filter>
        </defs>
        <rect x="0" y="0" width="300" height="170" :fill="`url(#tp-${uid}-${opt.key}-field)`" />
        <rect
          x="0"
          y="0"
          width="300"
          height="170"
          :fill="`url(#tp-${uid}-${opt.key}-grid)`"
          opacity="0.5"
        />
        <g stroke="var(--c-accent)" fill="none" stroke-width="1.8" style="opacity: 0.58">
          <circle v-for="d in fieldDots" :key="`r${d.x}-${d.y}`" :cx="d.x" :cy="d.y" r="7.5" />
        </g>
        <g fill="var(--c-accent)" style="opacity: 0.8">
          <circle
            v-for="d in fieldDots"
            :key="`d${d.x}-${d.y}`"
            :cx="d.x"
            :cy="d.y"
            r="2.2"
            :filter="`url(#tp-${uid}-${opt.key}-dot)`"
          />
        </g>
        <template v-if="opt.key === 'line'">
          <line
            x1="14"
            y1="87"
            x2="286"
            y2="87"
            stroke="var(--c-velocity)"
            stroke-opacity="0.18"
            stroke-width="13"
            stroke-linecap="round"
          />
          <line
            x1="18"
            y1="87"
            x2="282"
            y2="87"
            stroke="var(--c-velocity)"
            stroke-width="5"
            stroke-linecap="round"
            opacity="0.35"
          />
          <line
            x1="18"
            y1="87"
            x2="282"
            y2="87"
            stroke="var(--c-velocity)"
            stroke-width="2.6"
            stroke-linecap="round"
            :filter="`url(#tp-${uid}-${opt.key}-glow)`"
          />
          <g :filter="`url(#tp-${uid}-${opt.key}-glow)`">
            <circle cx="52" cy="87" r="8" fill="var(--c-velocity)" fill-opacity="0.28" />
            <circle cx="52" cy="87" r="5.2" fill="#dbeafe" />
          </g>
        </template>
        <template v-else-if="opt.key === 'parabola'">
          <path
            d="M 14 60 Q 150 60 286 148"
            fill="none"
            stroke="var(--c-velocity)"
            stroke-opacity="0.16"
            stroke-width="14"
            stroke-linecap="round"
          />
          <path
            d="M 14 60 Q 150 60 286 148"
            fill="none"
            stroke="var(--c-velocity)"
            stroke-width="4"
            stroke-linecap="round"
            :filter="`url(#tp-${uid}-${opt.key}-glow)`"
          />
          <path
            d="M 14 60 Q 150 60 286 148"
            fill="none"
            :stroke="`url(#tp-${uid}-${opt.key}-trail)`"
            stroke-width="2.2"
            stroke-linecap="round"
          />
          <circle cx="52" cy="62" r="8" fill="var(--c-velocity)" fill-opacity="0.28" />
          <circle
            cx="52"
            cy="62"
            r="5.2"
            fill="#dbeafe"
            :filter="`url(#tp-${uid}-${opt.key}-glow)`"
          />
        </template>
        <template v-else>
          <circle
            cx="150"
            cy="87"
            r="46"
            fill="none"
            stroke="var(--c-velocity)"
            stroke-opacity="0.18"
            stroke-width="14"
          />
          <circle cx="150" cy="87" r="46" fill="none" :stroke="`url(#tp-${uid}-${opt.key}-gold)`" />
          <circle
            class="tp-orbit"
            cx="150"
            cy="87"
            r="46"
            fill="none"
            stroke="#93c5fd"
            stroke-width="2.4"
            stroke-linecap="round"
            stroke-dasharray="206 83"
          />
          <circle
            cx="150"
            cy="87"
            r="46"
            fill="none"
            stroke="var(--c-velocity)"
            stroke-width="4"
            :filter="`url(#tp-${uid}-${opt.key}-glow)`"
          />
          <circle cx="104" cy="87" r="10" fill="var(--c-velocity)" fill-opacity="0.22" />
          <circle
            cx="104"
            cy="87"
            r="5.6"
            fill="#dbeafe"
            :filter="`url(#tp-${uid}-${opt.key}-glow)`"
          />
        </template>
      </svg>

      <div class="flex items-center justify-between px-4 py-2">
        <span
          class="text-lg font-semibold"
          :class="!revealed() ? '' : i === 2 ? 'text-teal-300' : 'text-danger'"
        >
          {{ "ABC"[i] }} · {{ opt.label }}
        </span>
        <span
          class="text-lg font-bold"
          :class="[
            !revealed() ? 'text-[var(--c-neutral-500)]' : i === 2 ? 'text-teal-300' : 'text-danger',
            revealed() ? '' : 'invisible',
          ]"
        >
          {{ i === 2 ? "✓ 对" : "✗ 错" }}
        </span>
      </div>

      <div
        class="min-h-[3.2rem] px-4 pb-3 text-sm leading-relaxed text-dim"
        :class="revealed() ? '' : 'invisible'"
      >
        <template v-if="opt.key === 'circle'">
          <Latex tex="F_{\text{洛}}" /> 恒垂直于 <Latex tex="v" />：只改方向、不改大小 ⟹
          匀速圆周运动
        </template>
        <template v-else-if="opt.key === 'line'"> 如果不受力才会走直线——可它一直在受力 </template>
        <template v-else>
          重力场的平抛才是抛物线；这里 <Latex tex="F_{\text{洛}}" /> 会跟着 <Latex tex="v" /> 转
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tp-svg {
  display: block;
}

.tp-orbit {
  transform-origin: center;
  transform-box: fill-box;
  animation: tp-orbit 4s linear infinite;
}

@keyframes tp-orbit {
  to {
    transform: rotate(360deg);
  }
}
</style>
