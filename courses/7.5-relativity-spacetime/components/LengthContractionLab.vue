<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 第 6 页：长度收缩实验——同一根杆，与杆相对静止的人测得 l₀（上图始终满格）， 以 v 沿杆方向运动的人测得 l = l₀√(1−(v/c)²)（下图按同一比例缩短）。
 *
 * 两条长条共用同一个长度比例：l₀ 满格 = 100%，测得长度 l 的宽度就是 √(1−(v/c)²)×100%， 即 1/γ —— 数值随滑块真实变化，没有拍脑袋的系数。
 */

/** 当前 v/c */
const beta = ref(0.8);
/** γ = 1/√(1−(v/c)²) */
const gamma = computed(() => 1 / Math.sqrt(1 - beta.value ** 2));
/** 测得长度与固有长度之比 l/l₀ = √(1−(v/c)²) = 1/γ */
const ratio = computed(() => 1 / gamma.value);
</script>

<template>
  <div class="lc">
    <div class="lc-bar-row">
      <div class="lc-tag"><Latex tex="l_0" />｜与杆相对静止时测得</div>
      <div class="lc-track">
        <div class="lc-bar lc-bar-fixed" style="width: 100%">
          <span class="lc-end lc-end-l" />
          <span class="lc-end lc-end-r" />
        </div>
      </div>
    </div>

    <div class="lc-bar-row">
      <div class="lc-tag">
        <Latex tex="l" />｜以 <Latex :tex="`v = ${beta.toFixed(2)}c`" /> 沿杆方向运动时测得
      </div>
      <div class="lc-track">
        <div class="lc-bar lc-bar-moving" :style="{ width: `${(ratio * 100).toFixed(2)}%` }">
          <span class="lc-end lc-end-l" />
          <span class="lc-end lc-end-r" />
        </div>
      </div>
    </div>

    <div class="lc-ctrl">
      <CourseSlider
        v-model="beta"
        class="lc-slider"
        layout="bare"
        :min="0.1"
        :max="0.999"
        :step="0.001"
        aria-label="速度与光速的比值"
      />
      <div class="lc-read">
        <Latex :tex="`\\gamma = ${gamma.toFixed(3)}`" />
        <span class="lc-sep">·</span>
        <Latex :tex="`l = \\dfrac{l_0}{\\gamma} = ${(ratio * 100).toFixed(1)}\\%\\ l_0`" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.lc {
  display: flex;
  flex-direction: column;
  gap: 0.46rem;

  width: 100%;
  min-width: 0;
}

.lc-bar-row {
  display: flex;
  flex-direction: column;
  gap: 0.16rem;
  min-width: 0;
}

.lc-tag {
  display: flex;
  gap: 0.34rem;
  align-items: baseline;

  color: #cbd5e1;

  font-size: 0.82rem;
  line-height: 1.35;
}

.lc-tag::before {
  content: "";

  flex: none;

  width: 0.36rem;
  height: 0.36rem;
  border-radius: 50%;

  background: #cbd5e1;
  box-shadow: 0 0 6px rgb(203 213 225 / 55%);

  transform: translateY(-0.04rem);
}

.lc-bar-row:nth-child(2) .lc-tag {
  color: #fde68a;
}

.lc-bar-row:nth-child(2) .lc-tag::before {
  background: #fbbf24;
  box-shadow: 0 0 7px rgb(251 191 36 / 80%);
}

.lc-track {
  position: relative;

  display: flex;
  align-items: center;

  min-width: 0;
  height: 1.58rem;
  padding: 0 1px;
  border-radius: 0.42rem;

  background: linear-gradient(180deg, rgb(15 23 42 / 58%), rgb(15 23 42 / 18%));
}

.lc-track::before {
  content: "";

  position: absolute;
  right: 0.45rem;
  bottom: 0;
  left: 0.45rem;

  height: 0.28rem;

  background: repeating-linear-gradient(90deg, rgb(148 163 184 / 42%) 0 1px, transparent 1px 5%);

  opacity: 0.8;
  pointer-events: none;
}

.lc-bar {
  position: relative;
  box-sizing: border-box;
  height: 0.92rem;
  border-radius: 999px;
}

.lc-bar::after {
  content: "";

  position: absolute;
  top: 0.1rem;
  right: 0.35rem;
  left: 0.35rem;

  height: 0.2rem;
  border-radius: 999px;

  background: linear-gradient(
    90deg,
    rgb(255 255 255 / 10%),
    rgb(255 255 255 / 55%),
    rgb(255 255 255 / 10%)
  );

  pointer-events: none;
}

.lc-bar-fixed {
  border: 1px solid rgb(226 232 240 / 68%);
  background:
    linear-gradient(180deg, rgb(255 255 255 / 14%), transparent 46%),
    linear-gradient(90deg, #475569 0%, #cbd5e1 24%, #94a3b8 50%, #e2e8f0 78%, #64748b 100%);
  color: #e2e8f0;
  box-shadow:
    0 2px 10px rgb(148 163 184 / 22%),
    inset 0 1px rgb(255 255 255 / 30%);
}

.lc-bar-moving {
  border: 1px solid rgb(253 230 138 / 82%);

  background:
    linear-gradient(180deg, rgb(255 255 255 / 18%), transparent 48%),
    linear-gradient(90deg, #92400e 0%, #f59e0b 27%, #fde68a 52%, #e2a846 76%, #b45309 100%);
  color: #fde68a;
  box-shadow:
    0 0 16px rgb(251 191 36 / 42%),
    0 2px 8px rgb(180 83 9 / 35%),
    inset 0 1px rgb(255 255 255 / 32%);

  transition: width 0.12s linear;

  animation: lc-glow 2.6s ease-in-out infinite;
}

.lc-end {
  position: absolute;
  top: -0.255rem;

  width: 3px;
  height: 1.43rem;
  border-radius: 3px;

  background: currentcolor;
  box-shadow:
    0 0 0 2px rgb(8 15 27 / 62%),
    0 0 6px currentcolor;

  opacity: 0.96;
}

.lc-end-l {
  left: -1px;
}

.lc-end-r {
  right: -1px;
}

.lc-ctrl {
  display: flex;
  gap: 0.6rem;
  align-items: center;
  min-width: 0;
}

.lc-slider {
  flex: 1;
  min-width: 0;
}

.lc-read {
  display: flex;
  gap: 0.28rem;
  align-items: baseline;

  padding: 0.07rem 0.36rem;
  border: 1px solid rgb(226 168 70 / 22%);
  border-radius: 0.62rem;

  background: linear-gradient(180deg, rgb(226 168 70 / 10%), rgb(226 168 70 / 4%));
  color: #fcd34d;

  font-size: 0.9rem;
  white-space: nowrap;
}

.lc-sep {
  color: rgb(253 230 138 / 55%);
}

@keyframes lc-glow {
  0%,
  100% {
    box-shadow:
      0 0 13px rgb(251 191 36 / 32%),
      0 2px 8px rgb(180 83 9 / 32%),
      inset 0 1px rgb(255 255 255 / 32%);
  }

  50% {
    box-shadow:
      0 0 20px rgb(251 191 36 / 50%),
      0 2px 10px rgb(180 83 9 / 38%),
      inset 0 1px rgb(255 255 255 / 38%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lc-bar-moving {
    animation: none;
  }
}
</style>
