<script setup lang="ts">
import { computed, ref } from "vue";

/**
 * 判方向：物块轻放到向右匀速运动的传送带上，它刚放上去时受到的摩擦力朝哪边？
 *
 * 物块初速度为零、传送带向右运动 → 物块相对传送带向左运动 → 滑动摩擦力与相对运动方向相反 → 物块受到向右的摩擦力。 该摩擦力与物块的运动方向相同，所以摩擦力可以是动力（结论在页面上的
 * `.key` 里给出）。
 */

type Pick = "right" | "left";

const ANSWER: Pick = "right";

const picked = ref<Pick | null>(null);

const correct = computed<boolean>(() => picked.value === ANSWER);
const revealed = computed<boolean>(() => picked.value != null);
</script>

<template>
  <div class="fdj-wrap">
    <div class="fdj-figure">
      <svg viewBox="0 0 560 240" width="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="fdj-belt" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stop-color="color-mix(in srgb, var(--c-neutral-300) 26%, transparent)"
            />
            <stop
              offset="100%"
              stop-color="color-mix(in srgb, var(--c-neutral-600) 46%, transparent)"
            />
          </linearGradient>
          <linearGradient id="fdj-block" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stop-color="color-mix(in srgb, var(--c-accent-light) 34%, transparent)"
            />
            <stop offset="100%" stop-color="color-mix(in srgb, var(--c-accent) 10%, transparent)" />
          </linearGradient>
        </defs>

        <!-- 传送带机身：深色皮带底面 -->
        <rect
          x="30"
          y="120"
          width="500"
          height="58"
          rx="29"
          fill="url(#fdj-belt)"
          stroke="var(--c-neutral-300)"
          stroke-width="2.6"
        />

        <!-- 左滚筒：钢蓝渐变轮槽 + 轮辐 + 轮毂（随皮带向右运动而顺时针转） -->
        <circle
          cx="59"
          cy="149"
          r="29"
          fill="color-mix(in srgb, var(--c-accent-2) 16%, transparent)"
          stroke="var(--c-accent-2)"
          stroke-width="3"
        />
        <circle
          cx="59"
          cy="149"
          r="23"
          fill="none"
          stroke="color-mix(in srgb, var(--c-accent-2) 55%, transparent)"
          stroke-width="1.2"
        />
        <g class="fdj-spin fdj-spin-l">
          <g
            stroke="color-mix(in srgb, var(--c-accent-2) 75%, transparent)"
            stroke-width="3"
            stroke-linecap="round"
          >
            <line x1="65" y1="149" x2="82" y2="149" />
            <line x1="53" y1="149" x2="36" y2="149" />
            <line x1="59" y1="155" x2="59" y2="172" />
            <line x1="59" y1="143" x2="59" y2="126" />
          </g>
        </g>
        <circle
          cx="59"
          cy="149"
          r="6.5"
          fill="var(--c-bg-soft)"
          stroke="var(--c-accent-2)"
          stroke-width="2.2"
        />
        <circle cx="59" cy="149" r="2" fill="var(--c-accent-2)" />

        <!-- 右滚筒 -->
        <circle
          cx="501"
          cy="149"
          r="29"
          fill="color-mix(in srgb, var(--c-accent-2) 16%, transparent)"
          stroke="var(--c-accent-2)"
          stroke-width="3"
        />
        <circle
          cx="501"
          cy="149"
          r="23"
          fill="none"
          stroke="color-mix(in srgb, var(--c-accent-2) 55%, transparent)"
          stroke-width="1.2"
        />
        <g class="fdj-spin fdj-spin-r">
          <g
            stroke="color-mix(in srgb, var(--c-accent-2) 75%, transparent)"
            stroke-width="3"
            stroke-linecap="round"
          >
            <line x1="507" y1="149" x2="524" y2="149" />
            <line x1="495" y1="149" x2="478" y2="149" />
            <line x1="501" y1="155" x2="501" y2="172" />
            <line x1="501" y1="143" x2="501" y2="126" />
          </g>
        </g>
        <circle
          cx="501"
          cy="149"
          r="6.5"
          fill="var(--c-bg-soft)"
          stroke="var(--c-accent-2)"
          stroke-width="2.2"
        />
        <circle cx="501" cy="149" r="2" fill="var(--c-accent-2)" />

        <!-- 皮带花纹：上表面向右、下表面向左（与机身“向右匀速运动”一致） -->
        <g
          fill="none"
          stroke="var(--c-accent-light)"
          stroke-width="2"
          stroke-linecap="round"
          opacity="0.75"
        >
          <line x1="96" y1="126.5" x2="464" y2="126.5" stroke-dasharray="10 10" class="fdj-tread" />
          <line x1="464" y1="171.5" x2="96" y2="171.5" stroke-dasharray="10 10" class="fdj-tread" />
        </g>

        <rect
          x="118"
          y="72"
          width="74"
          height="48"
          rx="7"
          fill="url(#fdj-block)"
          stroke="var(--c-accent)"
          stroke-width="2.4"
        />
        <line
          x1="126"
          y1="77"
          x2="176"
          y2="77"
          stroke="color-mix(in srgb, var(--c-accent-light) 65%, transparent)"
          stroke-width="1.6"
          stroke-linecap="round"
        />
        <text
          x="155"
          y="102"
          text-anchor="middle"
          font-size="20"
          fill="var(--c-accent)"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          A
        </text>
        <text x="155" y="58" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">
          <tspan font-family="KaTeX_Math" font-style="italic">v</tspan>
          <tspan dy="4" font-size="11">0</tspan>
          <tspan dy="-4">= 0</tspan>
        </text>
        <CourseArrow
          :from="{ x: 340, y: 104 }"
          :to="{ x: 430, y: 104 }"
          stroke="var(--c-physics)"
          stroke-width="3"
        />
        <text
          x="442"
          y="110"
          font-size="16"
          fill="var(--c-physics)"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          v
        </text>
        <g v-if="revealed">
          <CourseArrow
            :from="{ x: 160, y: 40 }"
            :to="{ x: 70, y: 40 }"
            stroke="var(--c-text-dim)"
            stroke-width="2.6"
            stroke-dasharray="8 5"
          />
          <text x="196" y="38" font-size="15" fill="var(--c-text-dim)">相对传送带向左运动</text>
          <CourseArrow
            :from="{ x: 155, y: 120 }"
            :to="{ x: 250, y: 120 }"
            stroke="var(--c-accent)"
            stroke-width="3.4"
          />
          <text x="258" y="114" font-size="16" fill="var(--c-accent)">
            <tspan font-family="KaTeX_Math" font-style="italic">F</tspan>
            <tspan dy="4" font-size="11">f</tspan>
          </text>
        </g>
      </svg>
    </div>

    <div class="fdj-side">
      <div class="fdj-ask">物块受到的摩擦力朝哪边？</div>
      <div class="fdj-options">
        <button
          type="button"
          class="fdj-btn"
          :class="{
            'fdj-btn-right': picked === 'right',
            'fdj-btn-wrong': picked === 'right' && !correct,
          }"
          @click="picked = 'right'"
        >
          向右
        </button>
        <button
          type="button"
          class="fdj-btn"
          :class="{
            'fdj-btn-left': picked === 'left',
            'fdj-btn-wrong': picked === 'left' && !correct,
          }"
          @click="picked = 'left'"
        >
          向左
        </button>
      </div>
      <div class="fdj-feedback">
        <template v-if="revealed">
          <div v-if="correct" class="fdj-verdict fdj-ok"><mdi-check-circle /> 判断正确</div>
          <div v-else class="fdj-verdict fdj-no"><mdi-close-circle /> 再想想</div>
          <div class="fdj-why">
            物块初速度为零、传送带向右运动，物块<b class="text-accent-2">相对传送带向左</b
            >运动；滑动摩擦力的方向与 <b class="text-accent-2">相对运动</b>方向相反，所以物块受到<b
              class="text-accent"
              >向右</b
            >的摩擦力。
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fdj-wrap {
  display: flex;
  gap: 1.1rem;
  align-items: center;
  min-width: 0;
}

.fdj-figure {
  display: flex;
  flex: 1 1 58%;
  align-items: center;

  min-width: 0;
  max-width: 32rem;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-lg);

  background: color-mix(in srgb, var(--c-bg-soft) 45%, transparent);
}

.fdj-side {
  display: flex;
  flex: 1 1 42%;
  flex-direction: column;
  gap: 0.6rem;

  min-width: 0;
}

.fdj-ask {
  font-weight: 700;
  font-size: 1.05rem;
}

.fdj-options {
  display: flex;
  gap: 0.7rem;
}

.fdj-btn {
  flex: 1;

  min-width: 0;
  padding: 0.42rem 1.1rem;
  border: 1px solid color-mix(in srgb, var(--c-text-dim) 35%, transparent);
  border-radius: var(--radius-md);

  background: color-mix(in srgb, var(--c-text-dim) 8%, transparent);
  color: var(--c-text);

  font-size: 0.98rem;

  cursor: pointer;

  transition: all 0.18s ease;
}

.fdj-btn:hover {
  border-color: var(--c-accent);
  background: var(--c-accent-soft);
}

.fdj-btn-right {
  border-color: var(--c-accent);
  background: var(--c-accent-soft);
}

.fdj-btn-left {
  border-color: var(--c-accent-2);
  background: var(--c-accent-2-soft);
}

.fdj-btn-wrong {
  border-color: var(--c-danger);
  background: var(--c-danger-soft);
}

.fdj-feedback {
  min-height: 6.2rem;
  font-size: 0.9rem;
  line-height: 1.6;
}

.fdj-verdict {
  display: flex;
  gap: 0.35rem;
  align-items: center;

  margin-bottom: 0.3rem;

  font-weight: 700;
}

.fdj-ok {
  color: var(--c-accent-2);
}

.fdj-no {
  color: var(--c-danger);
}

.fdj-why {
  color: var(--c-text-dim);
}

/* 皮带花纹匀速“走带”（上表面向右、下表面向左） */
.fdj-tread {
  animation: fdj-tread-flow 0.5s linear infinite;
  stroke-dashoffset: 0;
}

/* 两滚筒随皮带顺时针转：转一周对应带面走过一个周长（40px/s × 2π×29px/40px/s ≈ 4.56s） */
.fdj-spin {
  transform-box: view-box;
  animation: fdj-roll 4.56s linear infinite;
}

.fdj-spin-l {
  transform-origin: 59px 149px;
}

.fdj-spin-r {
  transform-origin: 501px 149px;
}

@keyframes fdj-tread-flow {
  to {
    stroke-dashoffset: -20;
  }
}

@keyframes fdj-roll {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .fdj-tread,
  .fdj-spin {
    animation: none;
  }
}
</style>
