<!-- 1.4 第 4 页：温度与分子平均动能。滑块改变温度 T，分子速率按 √T 改变，平均动能条按 T 实时变化（理想气体模型） -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const temperature = ref(300);

/** 平均动能与热力学温度成正比（模型）；条长按 0–600 K 归一化 */
const kePercent = computed(() => Math.min(100, (temperature.value / 600) * 100));

const canvas = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
let raf = 0;
let last = 0;

const W = 460;
const H = 230;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const particles: Particle[] = [];
let seed = 20261222;
/** 等价于 >>> 0 的无符号回绕（LCG 的中间值在 32 位范围内） */
const toUnsigned = (value: number): number => (value < 0 ? value + 4294967296 : value);
const random = (): number => {
  seed = toUnsigned(Math.imul(seed, 1664525) + 1013904223);
  return seed / 4294967296;
};

let palette: string[] = ["#e2a846", "#60a5fa", "#f87171", "#34d399"];

const buildParticles = (): void => {
  particles.length = 0;
  for (let i = 0; i < 28; i++) {
    const angle = random() * Math.PI * 2;
    // 速率取 0.55–1.35 之间的中间多、两头少分布（示意用，整体随 √T 缩放）
    const bell = (random() + random() + random()) / 3;
    const speed = 0.55 + bell * 0.8;
    particles.push({
      x: 24 + random() * (W - 48),
      y: 24 + random() * (H - 48),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 3.6 + random() * 2.6,
      color: palette[Math.floor(random() * palette.length)],
    });
  }
};

const moveParticles = (dt: number, speedPx: number): void => {
  for (const p of particles) {
    p.x += p.vx * speedPx * dt;
    p.y += p.vy * speedPx * dt;
    const pad = 18;
    if (p.x < pad) {
      p.x = pad;
      p.vx = Math.abs(p.vx);
    }
    if (p.x > W - pad) {
      p.x = W - pad;
      p.vx = -Math.abs(p.vx);
    }
    if (p.y < pad) {
      p.y = pad;
      p.vy = Math.abs(p.vy);
    }
    if (p.y > H - pad) {
      p.y = H - pad;
      p.vy = -Math.abs(p.vy);
    }
  }
};

const drawContainer = (context: CanvasRenderingContext2D, heat: number): void => {
  // 容器：玻璃器壁 + 随温度升高的暖色内晕
  context.save();
  const bg = context.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "rgba(17, 34, 61, 0.95)");
  bg.addColorStop(1, "rgba(7, 18, 35, 0.95)");
  context.fillStyle = bg;
  context.beginPath();
  context.roundRect(4, 4, W - 8, H - 8, 18);
  context.fill();
  if (heat > 0) {
    const warm = context.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 270);
    warm.addColorStop(0, `rgba(226, 168, 70, ${(0.03 + 0.1 * heat).toFixed(3)})`);
    warm.addColorStop(1, "rgba(226, 168, 70, 0)");
    context.fillStyle = warm;
    context.fill();
  }
  context.strokeStyle = "rgba(148, 163, 184, 0.4)";
  context.lineWidth = 1.5;
  context.stroke();
  context.beginPath();
  context.moveTo(24, 7.5);
  context.lineTo(W - 24, 7.5);
  context.strokeStyle = "rgba(255, 255, 255, 0.16)";
  context.lineWidth = 1;
  context.stroke();
  context.restore();
};

const paintParticles = (context: CanvasRenderingContext2D, speedPx: number): void => {
  // 分子与拖影（拖影长度正比于速率）
  const trail = 0.16;
  for (const p of particles) {
    const tx = p.x - p.vx * speedPx * trail;
    const ty = p.y - p.vy * speedPx * trail;
    context.strokeStyle = p.color;
    context.globalAlpha = 0.45;
    context.lineWidth = p.r * 0.62;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(tx, ty);
    context.lineTo(p.x, p.y);
    context.stroke();

    context.save();
    context.globalAlpha = 0.95;
    context.shadowColor = p.color;
    context.shadowBlur = 9;
    context.beginPath();
    context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    context.fillStyle = p.color;
    context.fill();
    context.restore();

    // 球面高光
    context.beginPath();
    context.arc(p.x - p.r * 0.3, p.y - p.r * 0.33, p.r * 0.3, 0, Math.PI * 2);
    context.fillStyle = "rgba(255, 255, 255, 0.5)";
    context.fill();
  }
  context.globalAlpha = 1;
};

const draw = (now: number): void => {
  const context = ctx;
  const canvasEl = canvas.value;
  if (!context || !canvasEl) return;
  const dt = Math.min(0.04, (now - last) / 1000 || 0.016);
  last = now;

  context.clearRect(0, 0, W, H);
  const scale = Math.sqrt(temperature.value / 300);
  const speedPx = 82 * scale;

  moveParticles(dt, speedPx);
  drawContainer(context, Math.min(1, Math.max(0, (temperature.value - 100) / 500)));
  paintParticles(context, speedPx);

  raf = requestAnimationFrame(draw);
};

onMounted(() => {
  const canvasEl = canvas.value;
  if (!canvasEl) return;
  canvasEl.width = W * 2;
  canvasEl.height = H * 2;
  ctx = canvasEl.getContext("2d");
  if (!ctx) return;
  ctx.scale(2, 2);
  const styles = getComputedStyle(canvasEl.parentElement ?? canvasEl);
  const tokens = ["--c-accent", "--c-physics", "--c-danger", "--c-accent-2"].map((name) =>
    styles.getPropertyValue(name).trim(),
  );
  if (tokens.every(Boolean)) palette = tokens;
  buildParticles();
  last = performance.now();
  raf = requestAnimationFrame(draw);
});

onBeforeUnmount(() => cancelAnimationFrame(raf));
</script>

<template>
  <div class="tkl">
    <div class="tkl-figure">
      <canvas ref="canvas" class="tkl-canvas" aria-label="气体分子运动示意图" />
    </div>
    <div class="tkl-panel">
      <CourseSlider
        v-model="temperature"
        :min="100"
        :max="600"
        :step="10"
        label="温度"
        label-tex="T"
        label-width="4.2rem"
      >
        <template #value>{{ temperature }}<Latex tex="\ \text{K}" /></template>
      </CourseSlider>
      <div class="tkl-meter">
        <div class="tkl-meter-head">
          <Latex tex="\overline{E_{\mathrm{k}}}" /><span>平均动能</span>
        </div>
        <div class="tkl-track">
          <div class="tkl-fill" :style="{ width: kePercent + '%' }" />
        </div>
      </div>
      <div class="tkl-caption">拖影越长，分子运动越快</div>
    </div>
  </div>
</template>

<style scoped>
.tkl {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
  gap: 1.1rem;
  align-items: center;

  width: 100%;
}

.tkl-figure {
  min-width: 0;
}

.tkl-canvas {
  display: block;

  width: 100%;
  height: auto;
  border-radius: 1rem;

  background: color-mix(in srgb, var(--c-surface) 55%, transparent);
}

.tkl-panel {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  min-width: 0;
}

.tkl-meter {
  padding: 0.55rem 0.75rem;
  border: 1px solid rgb(255 255 255 / 12%);
  border-radius: 0.85rem;
  background: rgb(255 255 255 / 4%);
}

.tkl-meter-head {
  display: flex;
  gap: 0.45rem;
  align-items: baseline;
  font-size: 0.9rem;
}

.tkl-meter-head span {
  color: var(--c-text-dim);
  font-size: 0.78rem;
}

.tkl-track {
  overflow: hidden;

  height: 0.62rem;
  margin-top: 0.45rem;
  border-radius: 999px;

  background: rgb(255 255 255 / 10%);
}

.tkl-fill {
  height: 100%;
  border-radius: 999px;

  background: linear-gradient(90deg, var(--c-velocity), var(--c-accent));
  box-shadow: 0 0 10px rgb(226 168 70 / 35%);

  transition: width 0.15s linear;
}

.tkl-caption {
  color: var(--c-text-dim);
  font-size: 0.78rem;
  line-height: 1.4;
}
</style>
