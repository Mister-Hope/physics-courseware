<!-- 观察者运动：波源不动，波前间距不变；观察者靠近或远离时，每秒相遇的波峰数变化 -->
<template>
  <div ref="root" class="dp-ob-lab">
    <canvas ref="canvas" :width="W" :height="H" class="dp-ob-canvas" aria-hidden="true" />

    <div class="dp-ob-controls">
      <div class="dp-ob-toggle" role="group" aria-label="观察者运动方向">
        <button
          type="button"
          :class="{ 'is-active': direction === 'toward' }"
          :aria-pressed="direction === 'toward'"
          @click="setDirection('toward')"
        >
          靠近波源
        </button>
        <button
          type="button"
          :class="{ 'is-active': direction === 'away' }"
          :aria-pressed="direction === 'away'"
          @click="setDirection('away')"
        >
          远离波源
        </button>
      </div>
      <CourseSlider
        v-model="speed"
        :min="0"
        :max="0.6"
        :step="0.05"
        label="速度"
        label-tex="u/v"
        label-width="4.6rem"
        accent="blue"
        aria-label="观察者速度与波速之比"
      />
      <div class="dp-ob-speed"><Latex :tex="`u=${u.toFixed(2)}\\,\\text{m/s}`" /></div>
    </div>

    <div class="dp-ob-reads">
      <div class="dp-ob-read">
        <span class="dp-ob-read-label">波长（介质中）</span>
        <span class="dp-ob-read-value"><Latex tex="\lambda=\lambda_0=2.00\,\text{m}" /></span>
        <span class="dp-ob-read-note">不变</span>
      </div>
      <div class="dp-ob-read">
        <span class="dp-ob-read-label">每秒相遇的波峰数</span>
        <span class="dp-ob-read-value dp-ob-frequency"
          ><Latex :tex="`f'=${fRec.toFixed(2)}\\,\\text{Hz}`"
        /></span>
        <span class="dp-ob-read-note">
          <Latex :tex="comparisonTex" />
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const W = 760;
const H = 204;
const Y = 122;
const F0 = 2;
const VELOCITY = 4;
const LAMBDA_PX = 72;
const F0_PX = F0;
const V_PX = LAMBDA_PX * F0_PX;
const OBS_MIN_X = 365;
const OBS_MAX_X = 680;
const OBS_NEAR_START = 612;
const OBS_AWAY_START = 398;
const FADE_TIME = 0.28;

const direction = ref<"toward" | "away">("toward");
const speed = ref(0.3);

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let elapsed = 0;
let observerX = 612;
let observerAlpha = 1;
let fadeState: "run" | "out" | "in" = "run";
let resizeObserver: ResizeObserver | undefined;

const sign = computed(() => (direction.value === "toward" ? 1 : -1));
const u = computed(() => speed.value * VELOCITY);
const fRec = computed(() => (F0 * (VELOCITY + sign.value * u.value)) / VELOCITY);
const comparisonTex = computed(() => {
  if (speed.value < 0.001) return "f'=f_0";
  return direction.value === "toward" ? "f'>f_0" : "f'<f_0";
});

const setDirection = (next: "toward" | "away"): void => {
  if (direction.value === next) return;
  direction.value = next;
  observerX = next === "toward" ? OBS_NEAR_START : OBS_AWAY_START;
  observerAlpha = 1;
  fadeState = "run";
};

/* oxlint-disable-next-line max-statements -- 波场、波源、观察者和读数共用一个 760×204 画布，拆开需传递大量局部坐标 */
const draw = (): void => {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "rgba(10, 17, 35, 0.95)");
  bg.addColorStop(1, "rgba(7, 12, 26, 0.95)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const ambient = ctx.createRadialGradient(44, Y, 8, 44, Y, W * 0.62);
  ambient.addColorStop(0, "rgba(226, 168, 70, 0.16)");
  ambient.addColorStop(0.42, "rgba(226, 168, 70, 0.05)");
  ambient.addColorStop(1, "rgba(226, 168, 70, 0)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.24)";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 6]);
  ctx.beginPath();
  ctx.moveTo(32, Y);
  ctx.lineTo(W - 24, Y);
  ctx.stroke();
  ctx.restore();

  const phase = (elapsed * F0_PX) % 1;
  const x0 = 44 + phase * LAMBDA_PX;
  const waveAlpha = Math.min(1, elapsed * 2.5);

  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 11; i++) {
    const x = x0 + i * LAMBDA_PX;
    if (x > W - 8) break;
    const frontGlow = ctx.createLinearGradient(0, Y - 58, 0, Y + 58);
    frontGlow.addColorStop(0, "rgba(226, 168, 70, 0)");
    frontGlow.addColorStop(0.24, `rgba(226, 168, 70, ${0.16 * waveAlpha})`);
    frontGlow.addColorStop(0.5, `rgba(255, 222, 148, ${0.95 * waveAlpha})`);
    frontGlow.addColorStop(0.76, `rgba(226, 168, 70, ${0.16 * waveAlpha})`);
    frontGlow.addColorStop(1, "rgba(226, 168, 70, 0)");
    ctx.strokeStyle = frontGlow;
    ctx.beginPath();
    ctx.moveTo(x, Y - 58);
    ctx.lineTo(x, Y + 58);
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    const bead = ctx.createRadialGradient(x, Y, 0, x, Y, 9);
    bead.addColorStop(0, `rgba(255, 244, 212, ${0.95 * waveAlpha})`);
    bead.addColorStop(0.32, `rgba(244, 188, 91, ${0.34 * waveAlpha})`);
    bead.addColorStop(1, "rgba(244, 188, 91, 0)");
    ctx.fillStyle = bead;
    ctx.beginPath();
    ctx.arc(x, Y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 248, 224, ${0.92 * waveAlpha})`;
    ctx.beginPath();
    ctx.arc(x, Y, 1.9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 相邻波前的距离始终相等于 λ0
  const bracketA = x0 + 2 * LAMBDA_PX;
  const bracketB = bracketA + LAMBDA_PX;
  if (bracketB < W - 20) {
    ctx.save();
    ctx.strokeStyle = "rgba(248, 250, 252, 0.65)";
    ctx.fillStyle = "rgba(248, 250, 252, 0.82)";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(bracketA, 48);
    ctx.lineTo(bracketA, 64);
    ctx.moveTo(bracketB, 48);
    ctx.lineTo(bracketB, 64);
    ctx.moveTo(bracketA, 56);
    ctx.lineTo(bracketB, 56);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bracketA, 56);
    ctx.lineTo(bracketA + 7, 52);
    ctx.lineTo(bracketA + 7, 60);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(bracketB, 56);
    ctx.lineTo(bracketB - 7, 52);
    ctx.lineTo(bracketB - 7, 60);
    ctx.closePath();
    ctx.fill();
    const bracketMid = (bracketA + bracketB) / 2;
    ctx.textAlign = "center";
    ctx.font = "italic 17px KaTeX_Math, serif";
    ctx.fillText("λ", bracketMid - 4, 41);
    ctx.font = "italic 11px KaTeX_Math, serif";
    ctx.fillText("0", bracketMid + 7, 45);
    ctx.restore();
  }

  // 波源
  const glow = ctx.createRadialGradient(44, Y, 2, 44, Y, 24);
  glow.addColorStop(0, "rgba(226, 168, 70, 0.7)");
  glow.addColorStop(1, "rgba(226, 168, 70, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(44, Y, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f1b751";
  ctx.beginPath();
  ctx.arc(44, Y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 224, 150, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(44, Y, 10 + 2.4 * Math.sin(elapsed * Math.PI * 4), 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(233, 239, 251, 0.84)";
  ctx.font = "15px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("波源", 44, Y + 36);

  // 观察者；到达运动范围边界后先淡出，再在另一侧淡入，避免整帧瞬移。
  ctx.save();
  ctx.globalAlpha = observerAlpha;
  const nearFront =
    Math.abs(x0 + Math.round((observerX - x0) / LAMBDA_PX) * LAMBDA_PX - observerX) < 5;
  if (nearFront && speed.value > 0.001) {
    ctx.save();
    ctx.strokeStyle = "rgba(96, 165, 250, 0.2)";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(observerX, Y, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(96, 165, 250, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(observerX, Y, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  const obsGlow = ctx.createRadialGradient(observerX, Y, 2, observerX, Y, 25);
  obsGlow.addColorStop(0, "rgba(96, 165, 250, 0.58)");
  obsGlow.addColorStop(1, "rgba(96, 165, 250, 0)");
  ctx.fillStyle = obsGlow;
  ctx.beginPath();
  ctx.arc(observerX, Y, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#d9e8ff";
  ctx.beginPath();
  ctx.arc(observerX, Y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3b82f6";
  ctx.beginPath();
  ctx.arc(observerX, Y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
  ctx.beginPath();
  ctx.arc(observerX - 2.2, Y - 2.6, 1.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(233, 239, 251, 0.84)";
  ctx.font = "15px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("观察者", observerX, Y + 38);

  // 表示观察者运动方向的小箭头
  if (speed.value > 0.001) {
    const dir = direction.value === "toward" ? -1 : 1;
    const ax = observerX + dir * 19;
    const bx = observerX + dir * 48;
    ctx.save();
    ctx.strokeStyle = "rgba(147, 197, 253, 0.95)";
    ctx.fillStyle = "rgba(147, 197, 253, 0.95)";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.shadowColor = "rgba(147, 197, 253, 0.55)";
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(ax, 100);
    ctx.lineTo(bx, 100);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx, 100);
    ctx.lineTo(bx - dir * 9, 95.5);
    ctx.lineTo(bx - dir * 9, 104.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  elapsed += dt;

  if (speed.value > 0.001) {
    if (direction.value === "toward") observerX -= V_PX * speed.value * dt;
    else observerX += V_PX * speed.value * dt;

    if (fadeState === "run" && (observerX < OBS_MIN_X || observerX > OBS_MAX_X)) fadeState = "out";
  }

  if (fadeState === "out") {
    observerAlpha = Math.max(0, observerAlpha - dt / FADE_TIME);
    if (observerAlpha <= 0) {
      observerX = direction.value === "toward" ? OBS_NEAR_START : OBS_AWAY_START;
      fadeState = "in";
    }
  } else if (fadeState === "in") {
    observerAlpha = Math.min(1, observerAlpha + dt / FADE_TIME);
    if (observerAlpha >= 1) fadeState = "run";
  }

  draw();
  raf = requestAnimationFrame(tick);
};

const ensureLoop = (): void => {
  const el = root.value;
  if (raf || !el || el.getClientRects().length === 0 || document.hidden) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
};

onMounted(() => {
  const el = canvas.value;
  const target = root.value;
  if (!el || !target) return;
  ctx = el.getContext("2d");
  if (!ctx) return;
  draw();
  resizeObserver = new ResizeObserver(ensureLoop);
  resizeObserver.observe(target);
  resumeTimer = globalThis.setInterval(ensureLoop, 400);
  document.addEventListener("visibilitychange", ensureLoop);
  ensureLoop();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  raf = 0;
  clearInterval(resumeTimer);
  resizeObserver?.disconnect();
  document.removeEventListener("visibilitychange", ensureLoop);
});
</script>

<style scoped>
.dp-ob-lab {
  display: flex;
  flex-direction: column;
  gap: 0.38rem;

  width: 100%;
  min-width: 0;
}

.dp-ob-canvas {
  display: block;

  width: 100%;
  height: auto;
  border-radius: 0.75rem;

  background: #080d1c;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}

.dp-ob-controls {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.8rem;
  align-items: center;

  min-width: 0;
  padding: 0 0.1rem;
}

.dp-ob-toggle {
  display: inline-flex;
  gap: 0.25rem;

  padding: 0.18rem;
  border: 1px solid rgb(148 163 184 / 20%);
  border-radius: 999px;

  background: rgb(15 23 42 / 70%);
}

.dp-ob-toggle button {
  padding: 0.2rem 0.55rem;
  border: 0;
  border-radius: 999px;

  background: transparent;
  color: var(--c-text-dim);

  font-size: 0.72rem;
  line-height: 1.35;
  white-space: nowrap;

  cursor: pointer;
}

.dp-ob-toggle button.is-active {
  background: rgb(59 130 246 / 35%);
  color: #e6f1ff;
}

.dp-ob-speed {
  min-width: 5.6rem;

  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.dp-ob-reads {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  width: 100%;
}

.dp-ob-read {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.55rem;
  align-items: center;

  min-width: 0;
  padding: 0.3rem 0.65rem;
  border: 1px solid rgb(148 163 184 / 15%);
  border-radius: 0.6rem;

  background: rgb(15 23 42 / 55%);

  font-size: 0.78rem;
  line-height: 1.35;
}

.dp-ob-read-label,
.dp-ob-read-note {
  color: var(--c-text-dim);
  white-space: nowrap;
}

.dp-ob-read-value {
  color: var(--c-text);
  text-align: center;
  white-space: nowrap;
}
</style>
