<!-- 第 5 页：P、Q 两偏振片。滑块改变 Q 与 P 透振方向的夹角 θ，按马吕斯定律 I=I0 cos²θ 真算透射光强 -->
<template>
  <div class="pz-pair-lab">
    <svg viewBox="0 0 880 274" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pz-panel-p" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#0f766e" stop-opacity="0.07" />
        </linearGradient>
        <linearGradient id="pz-panel-q" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e2a846" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#92400e" stop-opacity="0.07" />
        </linearGradient>
        <radialGradient id="pz-pair-halo-p" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#2dd4bf" stop-opacity="0.22" />
          <stop offset="1" stop-color="#2dd4bf" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="pz-pair-halo-q" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#e2a846" stop-opacity="0.22" />
          <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="pz-pair-sheen" cx="30%" cy="22%" r="82%">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.2" />
          <stop offset="0.6" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>
        <linearGradient
          id="pz-pair-wave-p"
          x1="324"
          y1="0"
          x2="494"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.62" />
          <stop offset="0.45" stop-color="var(--c-accent-light)" />
          <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.62" />
        </linearGradient>
        <linearGradient
          id="pz-pair-wave-q"
          x1="626"
          y1="0"
          x2="856"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.7" />
          <stop offset="0.5" stop-color="var(--c-accent-light)" />
          <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.7" />
        </linearGradient>
        <filter id="pz-pair-bloom" x="-16%" y="-30%" width="132%" height="160%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <text
        x="98"
        y="34"
        text-anchor="middle"
        font-family="system-ui, sans-serif"
        font-size="20"
        font-weight="700"
        fill="var(--c-text-dim)"
      >
        自然光
      </text>
      <text
        x="258"
        y="34"
        text-anchor="middle"
        font-family="system-ui, sans-serif"
        font-size="20"
        font-weight="700"
        fill="var(--c-physics)"
      >
        P（起偏器）
      </text>
      <text
        x="552"
        y="34"
        text-anchor="middle"
        font-family="system-ui, sans-serif"
        font-size="20"
        font-weight="700"
        fill="var(--c-accent)"
      >
        Q（检偏器）
      </text>
      <text
        x="748"
        y="34"
        text-anchor="middle"
        font-family="system-ui, sans-serif"
        font-size="20"
        font-weight="700"
        fill="var(--c-accent)"
      >
        透射光
      </text>
      <g>
        <template v-for="(item, index) in naturalArrows" :key="`nat-${index}`">
          <CourseArrow
            :from="item.from"
            :to="item.to"
            stroke="var(--c-neutral-300)"
            :stroke-width="2.1"
            opacity="0.76"
          />
        </template>
        <circle cx="98" cy="140" r="6" fill="var(--c-accent)" opacity="0.72" />
      </g>
      <circle cx="258" cy="140" r="80" fill="url(#pz-pair-halo-p)" />
      <g>
        <path
          :d="discPath(258, 140)"
          fill="url(#pz-panel-p)"
          stroke="var(--c-physics)"
          stroke-width="2.5"
        />
        <path :d="discPath(258, 140)" fill="url(#pz-pair-sheen)" pointer-events="none" />
        <line
          v-for="(line, index) in pChords"
          :key="`pc-${index}`"
          :x1="line.x1"
          :y1="line.y1"
          :x2="line.x2"
          :y2="line.y2"
          stroke="var(--c-physics)"
          stroke-width="1.35"
          opacity="0.28"
        />
        <CourseArrow
          :from="{ x: 258, y: 140 }"
          :to="{ x: 258, y: 76 }"
          stroke="var(--c-physics)"
          :stroke-width="3.2"
        />
        <CourseArrow
          :from="{ x: 258, y: 140 }"
          :to="{ x: 258, y: 204 }"
          stroke="var(--c-physics)"
          :stroke-width="3.2"
        />
        <circle cx="258" cy="140" r="5" fill="var(--c-physics)" />
      </g>
      <circle cx="552" cy="140" r="80" fill="url(#pz-pair-halo-q)" />
      <g>
        <path
          :d="discPath(552, 140)"
          fill="url(#pz-panel-q)"
          stroke="var(--c-accent)"
          stroke-width="2.5"
        />
        <path :d="discPath(552, 140)" fill="url(#pz-pair-sheen)" pointer-events="none" />
        <line
          v-for="(line, index) in qChords"
          :key="`qc-${index}`"
          :x1="line.x1"
          :y1="line.y1"
          :x2="line.x2"
          :y2="line.y2"
          stroke="var(--c-accent)"
          stroke-width="1.35"
          opacity="0.24"
        />
        <line
          v-if="theta > 0"
          x1="552"
          y1="140"
          x2="552"
          y2="72"
          stroke="var(--c-physics)"
          stroke-width="1.8"
          stroke-dasharray="5 5"
          opacity="0.8"
        />
        <CourseArrow
          :from="{ x: 552, y: 140 }"
          :to="qAxisUp"
          stroke="var(--c-accent)"
          :stroke-width="3.4"
        />
        <CourseArrow
          :from="{ x: 552, y: 140 }"
          :to="qAxisDown"
          stroke="var(--c-accent)"
          :stroke-width="3.4"
        />
        <circle cx="552" cy="140" r="5" fill="var(--c-accent)" />
      </g>
      <g v-if="theta > 0">
        <path
          :d="angleArc"
          fill="none"
          stroke="var(--c-accent)"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <text
          :x="angleLabel.x"
          :y="angleLabel.y"
          text-anchor="middle"
          font-family="KaTeX_Math"
          font-style="italic"
          font-size="22"
          fill="var(--c-accent)"
        >
          θ
        </text>
      </g>
      <g>
        <path
          :d="waveAfterP"
          fill="none"
          stroke="url(#pz-pair-wave-p)"
          stroke-width="11"
          stroke-linecap="round"
          opacity="0.18"
        />
        <path
          :d="waveAfterP"
          fill="none"
          stroke="url(#pz-pair-wave-p)"
          stroke-width="4"
          stroke-linecap="round"
        />
        <path
          class="pz-pair-flow"
          :d="waveAfterP"
          fill="none"
          stroke="var(--c-accent-light)"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-dasharray="2 21"
          opacity="0.78"
        />
      </g>
      <text
        x="408"
        y="80"
        text-anchor="middle"
        font-family="system-ui, sans-serif"
        font-size="18"
        fill="var(--c-accent)"
        opacity="0.92"
      >
        线偏振光
      </text>
      <path
        :d="waveAfterQ"
        fill="none"
        stroke="url(#pz-pair-wave-q)"
        stroke-width="11"
        stroke-linecap="round"
        :stroke-opacity="intensity * 0.18"
      />
      <path
        :d="waveAfterQ"
        fill="none"
        stroke="url(#pz-pair-wave-q)"
        stroke-width="4.2"
        stroke-linecap="round"
        :stroke-opacity="intensity"
      />
      <path
        class="pz-pair-flow"
        :d="waveAfterQ"
        fill="none"
        stroke="var(--c-accent-light)"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-dasharray="2 21"
        :style="{ opacity: intensity }"
      />
      <line
        x1="624"
        y1="140"
        x2="856"
        y2="140"
        stroke="var(--c-neutral-600)"
        stroke-width="1.8"
        stroke-dasharray="4 7"
        opacity="0.55"
      />
    </svg>
    <div class="pz-pair-controls">
      <div class="pz-pair-readout">
        <div class="pz-pair-angle">
          <span>Q 与 P 的透振方向夹角</span>
          <span class="pz-pair-theta"><Latex :tex="`\\theta=${theta}^\\circ`" /></span>
        </div>
        <div class="pz-pair-intensity">
          <span>透射光强</span>
          <strong class="pz-pair-percent">{{ percent }}%</strong>
        </div>
      </div>
      <CourseSlider
        v-model="theta"
        layout="bare"
        :min="0"
        :max="90"
        :step="5"
        accent="gold"
        aria-label="Q 与 P 的透振方向夹角"
      />
      <div class="pz-pair-foot">
        <span
          >理想偏振片：<Latex tex="I=I_0\cos^2\theta" />（<Latex tex="I_0" /> 为 P 后光强）</span
        >
        <span class="pz-pair-state" :class="`is-${state.tone}`">{{ state.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

interface Point {
  x: number;
  y: number;
}
interface Chord {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
}

const theta = ref(0);
const DEG = Math.PI / 180;
const R = 70;
const CX_P = 258;
const CX_Q = 552;
const CY = 140;
const DEPTH = { x: 0.82, y: 0.42 };

const transverse = (angle: number): Point => ({
  x: Math.sin(angle) * DEPTH.x,
  y: -Math.cos(angle) + Math.sin(angle) * DEPTH.y,
});

const around = (center: Point, vector: Point, length: number): Point => ({
  x: center.x + vector.x * length,
  y: center.y + vector.y * length,
});

const discPath = (cx: number, cy: number): string => {
  const points: string[] = [];
  for (let index = 0; index <= 64; index++) {
    const phi = (index / 64) * Math.PI * 2;
    const point = { x: cx, y: cy };
    const coordinate = around(point, transverse(phi), R);
    points.push(`${index === 0 ? "M" : "L"} ${coordinate.x.toFixed(1)} ${coordinate.y.toFixed(1)}`);
  }
  return `${points.join(" ")} Z`;
};

const chordsAt = (cx: number, angle: number): Chord[] => {
  const axis = transverse(angle);
  const across = transverse(angle + Math.PI / 2);
  const center = { x: cx, y: CY };
  return [-0.72, -0.48, -0.24, 0, 0.24, 0.48, 0.72].map((offset) => {
    const half = R * Math.sqrt(1 - offset ** 2);
    const middle = around(center, across, R * offset);
    const start = { x: middle.x - axis.x * half, y: middle.y - axis.y * half };
    const end = { x: middle.x + axis.x * half, y: middle.y + axis.y * half };
    return {
      x1: start.x.toFixed(1),
      y1: start.y.toFixed(1),
      x2: end.x.toFixed(1),
      y2: end.y.toFixed(1),
    };
  });
};

const pChords = chordsAt(CX_P, 0);
const qChords = computed(() => chordsAt(CX_Q, theta.value * DEG));

const qAxisUp = computed(() => around({ x: CX_Q, y: CY }, transverse(theta.value * DEG), R * 0.86));
const qAxisDown = computed(() =>
  around({ x: CX_Q, y: CY }, transverse(theta.value * DEG), -R * 0.86),
);

const angleArc = computed(() => {
  const points: string[] = [];
  for (let index = 0; index <= 28; index++) {
    const phi = (index / 28) * theta.value * DEG;
    const point = around({ x: CX_Q, y: CY }, transverse(phi), 35);
    points.push(`${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`);
  }
  return points.join(" ");
});
const angleLabel = computed(() => {
  const point = around({ x: CX_Q, y: CY }, transverse((theta.value * DEG) / 2), 49);
  return { x: point.x.toFixed(1), y: (point.y + 7).toFixed(1) };
});

const waveAfterP = ((): string => {
  const points: string[] = [];
  const count = 96;
  for (let index = 0; index <= count; index++) {
    const u = index / count;
    const x = 324 + 170 * u;
    const y = CY - 30 * Math.sin(u * Math.PI * 2 * 2.35);
    points.push(`${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
})();

const intensity = computed(() => {
  const cosine = Math.cos(theta.value * DEG);
  return cosine * cosine;
});

const waveAfterQ = computed(() => {
  const rad = theta.value * DEG;
  const direction = transverse(rad);
  const amplitude = Math.cos(rad) < 1e-10 ? 0 : 44 * Math.cos(rad);
  const points: string[] = [];
  const count = 120;
  for (let index = 0; index <= count; index++) {
    const u = index / count;
    const baseX = 626 + 228 * u;
    const displacement = amplitude * Math.sin(u * Math.PI * 2 * 2.55);
    const x = baseX + displacement * direction.x;
    const y = CY + displacement * direction.y;
    points.push(`${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
});

const percent = computed(() => (intensity.value * 100).toFixed(1));

const state = computed(() => {
  if (theta.value === 0) return { label: "平行：透光最强", tone: "max" };
  if (theta.value === 90) return { label: "垂直：几乎无光", tone: "zero" };
  return { label: "斜交：部分透光", tone: "mid" };
});

const naturalArrows = [0, 30, 60, 90, 120, 150].flatMap((degree) => {
  const direction = transverse(degree * DEG);
  return [1, -1].map((sign) => {
    const center = { x: 98, y: CY };
    return {
      from: around(center, direction, sign * 10),
      to: around(center, direction, sign * 44),
    };
  });
});
</script>

<style scoped>
.pz-pair-lab {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  width: 100%;
}

.pz-pair-lab svg {
  display: block;
  width: 100%;
  height: auto;
}

.pz-pair-controls {
  display: flex;
  flex-direction: column;
  gap: 0.16rem;
  min-width: 0;
}

.pz-pair-readout,
.pz-pair-foot {
  display: flex;
  gap: 1rem;
  align-items: baseline;
  justify-content: space-between;

  min-width: 0;

  line-height: 1.35;
}

.pz-pair-readout {
  font-size: 0.94rem;
}

.pz-pair-angle,
.pz-pair-intensity {
  display: inline-flex;
  gap: 0.48rem;
  align-items: baseline;
  white-space: nowrap;
}

.pz-pair-theta {
  color: var(--c-text);
  font-size: 1.08rem;
}

.pz-pair-intensity {
  color: var(--c-text-dim);
}

.pz-pair-percent {
  display: inline-block;

  min-width: 4.8ch;

  color: var(--c-accent);

  font-size: 1.55rem;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  text-align: right;
}

.pz-pair-foot {
  color: var(--c-text-dim);
  font-size: 0.86rem;
}

.pz-pair-state {
  flex: none;
  font-weight: 700;
}

.pz-pair-state.is-max {
  color: var(--c-accent);
}

.pz-pair-state.is-mid {
  color: var(--c-physics);
}

.pz-pair-state.is-zero {
  color: var(--c-danger);
}

.pz-pair-flow {
  animation: pz-pair-flow 1.8s linear infinite;
}

@keyframes pz-pair-flow {
  to {
    stroke-dashoffset: -23;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pz-pair-flow {
    animation: none;
  }
}
</style>
