<!-- 救护车驶过：一个向右运动的波源连续发出圆形波前，观察者在路旁听音调的变化 -->
<template>
  <div ref="root" class="dp-siren-wrap">
    <canvas ref="canvas" :width="W" :height="H" class="dp-siren-canvas" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const W = 760;
const H = 246;
const Y = 142;
const F0 = 2;
const LAMBDA_PX = 72;
const V_PX = LAMBDA_PX * F0;
const RATIO = 0.45;
const OBS_X = 432;
const START_X = 112;
const END_X = 650;
const PREWARM = 2;
const FADE_TIME = 0.28;

const root = ref<HTMLElement | null>(null);
const canvas = ref<HTMLCanvasElement | null>(null);

let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let resumeTimer: ReturnType<typeof setInterval> | 0 = 0;
let last = 0;
let time = PREWARM;
let sourceX = START_X + V_PX * RATIO * time;
let nextEmit = Math.floor(time / 0.5) * 0.5;
let waves: { x: number; born: number }[] = [];
let sceneAlpha = 1;
let fadeState: "run" | "out" | "in" = "run";
let resizeObserver: ResizeObserver | undefined;

const sourceAt = (t: number): number => START_X + V_PX * RATIO * t;

const resetScene = (): void => {
  time = PREWARM;
  sourceX = sourceAt(time);
  waves = [];
  for (let k = 0; k * 0.5 < time; k++) {
    const born = k * 0.5;
    waves.push({ x: sourceAt(born), born });
  }
  nextEmit = Math.floor(time / 0.5) * 0.5;
};

/* oxlint-disable-next-line max-statements -- 波前、观察者、多普勒标记共用一个 760×246 画布，拆开需传递大量局部坐标 */
const draw = (): void => {
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "rgba(9, 16, 32, 0.97)");
  bg.addColorStop(1, "rgba(6, 11, 24, 0.97)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const ambient = ctx.createRadialGradient(sourceX, Y, 8, sourceX, Y, W * 0.65);
  ambient.addColorStop(0, "rgba(255, 190, 92, 0.16)");
  ambient.addColorStop(0.5, "rgba(255, 190, 92, 0.04)");
  ambient.addColorStop(1, "rgba(255, 190, 92, 0)");
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, W, H);

  // 路面与观察者所在位置
  ctx.save();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.23)";
  ctx.lineWidth = 1;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(24, Y);
  ctx.lineTo(W - 18, Y);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgba(96, 165, 250, 0.42)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 7]);
  ctx.beginPath();
  ctx.moveTo(OBS_X, 34);
  ctx.lineTo(OBS_X, Y + 58);
  ctx.stroke();
  ctx.restore();

  // 波前：圆心是发射时的波源位置
  ctx.save();
  ctx.lineCap = "round";
  for (const wave of waves) {
    const r = V_PX * (time - wave.born);
    if (r <= 0 || r > 1100) continue;
    const alpha = Math.max(0.13, 0.8 - r / 1500) * sceneAlpha;
    if (alpha <= 0) continue;

    const sheen = ctx.createLinearGradient(wave.x - r, Y - r, wave.x + r, Y + r);
    sheen.addColorStop(0, `rgba(255, 233, 182, ${alpha})`);
    sheen.addColorStop(0.5, `rgba(238, 180, 86, ${alpha})`);
    sheen.addColorStop(1, `rgba(184, 121, 39, ${alpha})`);
    ctx.beginPath();
    ctx.arc(wave.x, Y, r, 0, Math.PI * 2);
    ctx.strokeStyle = sheen;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 9;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2.1;
    ctx.stroke();
  }
  ctx.restore();

  // 观察者
  const obsGlow = ctx.createRadialGradient(OBS_X, Y, 2, OBS_X, Y, 28);
  obsGlow.addColorStop(0, "rgba(96, 165, 250, 0.62)");
  obsGlow.addColorStop(1, "rgba(96, 165, 250, 0)");
  ctx.fillStyle = obsGlow;
  ctx.beginPath();
  ctx.arc(OBS_X, Y, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(196, 222, 255, 0.4)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(OBS_X, Y, 11.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#e4efff";
  ctx.beginPath();
  ctx.arc(OBS_X, Y, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3b82f6";
  ctx.beginPath();
  ctx.arc(OBS_X, Y, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  ctx.beginPath();
  ctx.arc(OBS_X - 2.6, Y - 3, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(233, 239, 251, 0.92)";
  ctx.font = "16px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("你", OBS_X, Y + 38);

  // 波源光晕与向右运动的箭头
  ctx.save();
  ctx.globalAlpha = sceneAlpha;
  const glow = ctx.createRadialGradient(sourceX, Y, 2, sourceX, Y, 26);
  glow.addColorStop(0, "rgba(255, 197, 99, 0.88)");
  glow.addColorStop(1, "rgba(255, 197, 99, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sourceX, Y, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffce75";
  ctx.beginPath();
  ctx.arc(sourceX, Y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff3d6";
  ctx.beginPath();
  ctx.arc(sourceX, Y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 224, 150, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(sourceX, Y, 13 + 2 * Math.sin(time * Math.PI * 4), 0, Math.PI * 2);
  ctx.stroke();

  const ax = sourceX + 16;
  const bx = Math.min(W - 30, sourceX + 66);
  ctx.strokeStyle = "rgba(255, 225, 164, 0.95)";
  ctx.fillStyle = "rgba(255, 225, 164, 0.95)";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.shadowColor = "rgba(255, 206, 122, 0.55)";
  ctx.shadowBlur = 9;
  ctx.beginPath();
  ctx.moveTo(ax, 104);
  ctx.lineTo(bx, 104);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx, 104);
  ctx.lineTo(bx - 9, 99.5);
  ctx.lineTo(bx - 9, 108.5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(233, 239, 251, 0.86)";
  ctx.font = "14px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("波源", sourceX, Y + 66);
  ctx.restore();
};

const tick = (now: number): void => {
  raf = 0;
  const el = root.value;
  if (!el || el.getClientRects().length === 0 || document.hidden) return;

  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  if (fadeState === "out") {
    sceneAlpha = Math.max(0, sceneAlpha - dt / FADE_TIME);
    if (sceneAlpha <= 0) {
      resetScene();
      fadeState = "in";
    }
  } else if (fadeState === "in") {
    sceneAlpha = Math.min(1, sceneAlpha + dt / FADE_TIME);
    if (sceneAlpha >= 1) fadeState = "run";
  }

  if (fadeState !== "out") {
    time += dt;
    sourceX = sourceAt(time);
    if (sourceX > END_X) {
      fadeState = "out";
    } else {
      while (time >= nextEmit) {
        waves.push({ x: sourceX, born: time });
        nextEmit += 0.5;
      }
      waves = waves.filter((wave) => V_PX * (time - wave.born) < 1100);
    }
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
  resetScene();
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
.dp-siren-wrap {
  width: 100%;
  min-width: 0;
}

.dp-siren-canvas {
  display: block;

  width: 100%;
  height: auto;
  border-radius: 0.75rem;

  background: #080d1c;
  box-shadow: inset 0 0 0 1px rgb(148 163 184 / 16%);
}
</style>
