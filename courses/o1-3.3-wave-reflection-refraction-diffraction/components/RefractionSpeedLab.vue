<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

/**
 * 3.3 P4 折射中什么变、什么不变：同一波源发出的波从深水进入浅水。 两区波前以相同频率依次经过界面（每秒个数相同），但浅水波前间距更小 （λ2/λ1 =
 * v2/v1）。拖动波速之比，右区的波前疏密实时变化。
 */
const { step = 0 } = defineProps<{ step?: number }>();

const W = 560;
const H = 240;
const XI = 280;
const LAMBDA1 = 54;
const OMEGA = 5.4;

const root = ref<HTMLElement | null>(null);
const ratio = ref(0.6);
const elapsed = ref(0);

let raf = 0;
let last = 0;
const tick = (now: number): void => {
  if (!last) last = now;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (root.value && root.value.getClientRects().length > 0)
    elapsed.value = (elapsed.value + dt) % 1000;
  raf = requestAnimationFrame(tick);
};
onMounted(() => {
  raf = requestAnimationFrame(tick);
});
onBeforeUnmount(() => cancelAnimationFrame(raf));

const lambda1 = LAMBDA1;
const lambda2 = computed(() => LAMBDA1 * ratio.value);

/** 某一介质中的波峰横坐标：phase = k(x − XI) − ωt */
const crestsOf = (lambda: number, xMin: number, xMax: number): number[] => {
  const k = (2 * Math.PI) / lambda;
  const omega = OMEGA;
  const base = omega * elapsed.value;
  const list: number[] = [];
  const nMin = Math.ceil((k * (xMin - XI) - base) / (2 * Math.PI));
  const nMax = Math.floor((k * (xMax - XI) - base) / (2 * Math.PI));
  for (let n = nMin; n <= nMax; n += 1) {
    const x = XI + (2 * Math.PI * n + base) / k;
    if (x >= xMin && x <= xMax) list.push(x);
  }
  return list;
};

const deepCrests = computed(() => crestsOf(lambda1, 30, XI));
const shallowCrests = computed(() => crestsOf(lambda2.value, XI, 532));
const ratioText = computed(() => ratio.value.toFixed(2));
</script>

<template>
  <div ref="root" class="speed-lab">
    <div class="speed-stage">
      <svg
        :viewBox="`0 0 ${W} ${H}`"
        class="speed-svg"
        role="img"
        aria-label="波从深水区进入浅水区时波前间距变化的动态示意图"
      >
        <defs>
          <linearGradient id="speed-deep-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgb(59 130 246 / 16%)" />
            <stop offset="100%" stop-color="rgb(59 130 246 / 6%)" />
          </linearGradient>
          <linearGradient id="speed-shallow-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgb(245 158 11 / 14%)" />
            <stop offset="100%" stop-color="rgb(245 158 11 / 5%)" />
          </linearGradient>
          <radialGradient id="speed-deep-aura">
            <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.16" />
            <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="speed-shallow-aura">
            <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.14" />
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0" />
          </radialGradient>
          <linearGradient
            id="speed-deep-crest"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="52"
            x2="0"
            y2="176"
          >
            <stop offset="0%" stop-color="#e0f2fe" />
            <stop offset="50%" stop-color="#7dd3fc" />
            <stop offset="100%" stop-color="#2b9fe0" />
          </linearGradient>
          <linearGradient
            id="speed-shallow-crest"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="52"
            x2="0"
            y2="176"
          >
            <stop offset="0%" stop-color="#fff1c4" />
            <stop offset="50%" stop-color="#fbbf24" />
            <stop offset="100%" stop-color="#d97706" />
          </linearGradient>
          <linearGradient
            id="speed-interface"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="22"
            x2="0"
            y2="204"
          >
            <stop offset="0%" stop-color="#93c5fd" />
            <stop offset="46%" stop-color="#e0f2fe" />
            <stop offset="54%" stop-color="#fef3c7" />
            <stop offset="100%" stop-color="#fbbf24" />
          </linearGradient>
        </defs>
        <rect x="20" y="34" width="260" height="158" rx="14" fill="url(#speed-deep-bg)" />
        <rect x="280" y="34" width="260" height="158" rx="14" fill="url(#speed-shallow-bg)" />
        <ellipse cx="150" cy="112" rx="118" ry="72" fill="url(#speed-deep-aura)" />
        <ellipse cx="410" cy="112" rx="118" ry="72" fill="url(#speed-shallow-aura)" />
        <line
          :x1="XI"
          y1="22"
          :x2="XI"
          y2="204"
          stroke="url(#speed-interface)"
          stroke-width="2"
          opacity="0.9"
        />
        <text x="34" y="24" fill="#93c5fd" font-size="18" font-family="system-ui, sans-serif">
          深水区
        </text>
        <text x="436" y="24" fill="#fbbf24" font-size="18" font-family="system-ui, sans-serif">
          浅水区
        </text>

        <g stroke="#7dd3fc" stroke-width="12" stroke-linecap="round" opacity="0.08">
          <line
            v-for="(x, i) in deepCrests"
            :key="`deep-halo-${i}`"
            :x1="x"
            y1="52"
            :x2="x"
            y2="176"
          />
        </g>
        <g stroke="#7dd3fc" stroke-width="6" stroke-linecap="round" opacity="0.18">
          <line
            v-for="(x, i) in deepCrests"
            :key="`deep-glow-${i}`"
            :x1="x"
            y1="52"
            :x2="x"
            y2="176"
          />
        </g>
        <g stroke="url(#speed-deep-crest)" stroke-width="3.4" stroke-linecap="round" opacity="0.95">
          <line v-for="(x, i) in deepCrests" :key="`deep-${i}`" :x1="x" y1="52" :x2="x" y2="176" />
        </g>
        <g stroke="#fbbf24" stroke-width="12" stroke-linecap="round" opacity="0.08">
          <line
            v-for="(x, i) in shallowCrests"
            :key="`shallow-halo-${i}`"
            :x1="x"
            y1="52"
            :x2="x"
            y2="176"
          />
        </g>
        <g stroke="#fbbf24" stroke-width="6" stroke-linecap="round" opacity="0.18">
          <line
            v-for="(x, i) in shallowCrests"
            :key="`shallow-glow-${i}`"
            :x1="x"
            y1="52"
            :x2="x"
            y2="176"
          />
        </g>
        <g
          stroke="url(#speed-shallow-crest)"
          stroke-width="3.4"
          stroke-linecap="round"
          opacity="0.95"
        >
          <line
            v-for="(x, i) in shallowCrests"
            :key="`shallow-${i}`"
            :x1="x"
            y1="52"
            :x2="x"
            y2="176"
          />
        </g>

        <CourseArrow
          :from="{ x: 72, y: 220 }"
          :to="{ x: 178, y: 220 }"
          stroke="#7dd3fc"
          :stroke-width="2.2"
        />
        <text x="190" y="226" fill="#93c5fd" font-size="17" font-family="system-ui, sans-serif">
          波的前进方向
        </text>
        <CourseArrow
          :from="{ x: 332, y: 220 }"
          :to="{ x: 438, y: 220 }"
          stroke="#fbbf24"
          :stroke-width="2.2"
        />
      </svg>
    </div>

    <div class="speed-panel">
      <div class="speed-prop" :class="{ 'is-revealed': step >= 1 }">
        <div class="speed-prop-head">
          <span>频率 <Latex tex="f" /></span><strong class="speed-tag">不变</strong>
        </div>
        <div class="speed-desc">由波源决定，进入不同介质频率不变。</div>
      </div>
      <div class="speed-prop speed-prop--blue" :class="{ 'is-revealed': step >= 2 }">
        <div class="speed-prop-head">
          <span>波速 <Latex tex="v" /></span><strong class="speed-tag">改变</strong>
        </div>
        <div class="speed-desc">由介质本身的性质决定。</div>
      </div>
      <div class="speed-prop speed-prop--gold" :class="{ 'is-revealed': step >= 3 }">
        <div class="speed-prop-head">
          <span>波长 <Latex tex="\lambda" /></span><strong class="speed-tag">改变</strong>
        </div>
        <div class="speed-desc">
          由 <Latex tex="v=\lambda f" />，<Latex tex="\lambda" /> 随 <Latex tex="v" /> 改变。
        </div>
      </div>
      <div class="speed-slider">
        <div class="speed-slider-label">两区波速之比 <Latex tex="\dfrac{v_2}{v_1}" /></div>
        <CourseSlider
          v-model="ratio"
          :min="0.35"
          :max="1"
          :step="0.01"
          layout="bare"
          accent="gold"
          aria-label="改变浅水区与深水区的波速之比"
        />
        <div class="speed-slider-value"><Latex :tex="`\\dfrac{v_2}{v_1}=${ratioText}`" /></div>
      </div>
    </div>
  </div>
</template>
