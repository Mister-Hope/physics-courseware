<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

/**
 * 2.1 第 2 页引课：固定的导热隔板两侧各封有气体，A 初温高于 B。
 * 点击后隔板导热：热量由 A 传向 B。用两团气体各自的热容量相等、
 * 热流与温差成正比（dΔT/dt = −ΔT/τ）的模型驱动温度：
 *   ΔT(t) = (T_A0 − T_B0) e^(−t/τ)，T_A + T_B 守恒。
 * 屏幕上只画相对温度计、分子运动快慢和传热方向，不显示数值。
 */
const { active } = defineProps<{ active?: boolean }>();

const canvas = ref<HTMLCanvasElement | null>(null);
const host = ref<HTMLDivElement | null>(null);

const W = 900;
const H = 228;
const TEQ = 250;
const TA0 = 400;
const TB0 = 100;
const TAU = 0.28;

interface Gas {
  x: number;
  y: number;
  angle: number;
  speedFactor: number;
  side: "A" | "B";
}

interface BoxShape {
  x: number;
  y: number;
  w: number;
  h: number;
  r: number;
}

const LEFT = { x0: 14, x1: 441 };
const RIGHT = { x0: 459, x1: 886 };
const Y = { top: 10, bottom: 134 };
const R = 3.9;

let particles: Gas[] = [];
let heatElapsed = 0;
let raf = 0;
let last = 0;
let running = false;
let observer: IntersectionObserver | null = null;

const seeded = (): (() => number) => {
  let s = 0x5eed1234;
  return (): number => {
    const next = Math.imul(s, 1664525) + 1013904223;
    s = next < 0 ? next + 4294967296 : next;
    return s / 4294967296;
  };
};

const reset = (): void => {
  const rand = seeded();
  particles = [];
  for (const side of ["A", "B"] as const) {
    const box = side === "A" ? LEFT : RIGHT;
    for (let i = 0; i < 38; i++) {
      particles.push({
        x: box.x0 + R + rand() * (box.x1 - box.x0 - 2 * R),
        y: Y.top + R + rand() * (Y.bottom - Y.top - 2 * R),
        angle: rand() * Math.PI * 2,
        speedFactor: 0.72 + rand() * 0.56,
        side,
      });
    }
  }
};

const tempOf = (side: "A" | "B"): number => {
  const half = Math.exp(-heatElapsed / TAU) * ((TA0 - TB0) / 2);
  return side === "A" ? TEQ + half : TEQ - half;
};

const SPEED_AT_250 = 150;
const speedOf = (T: number): number => SPEED_AT_250 * Math.sqrt(T / 250);

const mix = (a: number[], b: number[], k: number): number[] => {
  const t = Math.max(0, Math.min(1, k));
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
};

const BLUE = [96, 165, 250];
const GOLD = [226, 168, 70];
const HOT = [248, 113, 113];

const colorAt = (T: number): number[] => {
  if (T >= TEQ) return mix(GOLD, HOT, (T - TEQ) / (TA0 - TEQ));
  return mix(BLUE, GOLD, (T - TB0) / (TEQ - TB0));
};

const rgba = (c: number[], alpha = 1): string => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha})`;

const rounded = (context: CanvasRenderingContext2D, { x, y, w, h, r }: BoxShape): void => {
  const rad = Math.min(r, w / 2, h / 2);
  context.beginPath();
  context.moveTo(x + rad, y);
  context.lineTo(x + w - rad, y);
  context.quadraticCurveTo(x + w, y, x + w, y + rad);
  context.lineTo(x + w, y + h - rad);
  context.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  context.lineTo(x + rad, y + h);
  context.quadraticCurveTo(x, y + h, x, y + h - rad);
  context.lineTo(x, y + rad);
  context.quadraticCurveTo(x, y, x + rad, y);
  context.closePath();
};

const drawBar = (context: CanvasRenderingContext2D, label: string, T: number, y: number): void => {
  const bx = 172;
  const bw = 676;
  const bh = 11;
  const c = colorAt(T);
  context.fillStyle = "rgba(148, 163, 184, 0.9)";
  context.font = '600 16px "Nunito Sans", "Noto Sans SC", sans-serif';
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(label, 26, y + bh / 2);
  context.fillStyle = "rgba(148, 163, 184, 0.16)";
  rounded(context, { x: bx, y, w: bw, h: bh, r: bh / 2 });
  context.fill();
  context.fillStyle = rgba(c, 0.94);
  rounded(context, { x: bx, y, w: Math.max(bh, (bw * T) / 410), h: bh, r: bh / 2 });
  context.fill();
};

const drawChambers = (context: CanvasRenderingContext2D, TA: number, TB: number): void => {
  const cA = colorAt(TA);
  const cB = colorAt(TB);
  // 两侧气室
  for (const [side, c] of [
    ["A", cA],
    ["B", cB],
  ] as const) {
    const box = side === "A" ? LEFT : RIGHT;
    context.fillStyle = rgba(c, 0.075);
    rounded(context, { x: box.x0, y: Y.top, w: box.x1 - box.x0, h: Y.bottom - Y.top, r: 12 });
    context.fill();
    context.strokeStyle = "rgba(148, 163, 184, 0.38)";
    context.lineWidth = 1.5;
    context.stroke();
    context.fillStyle = rgba(c, 0.95);
    context.font = '700 21px "Nunito Sans", sans-serif';
    context.textAlign = "left";
    context.textBaseline = "top";
    context.fillText(side, box.x0 + 15, Y.top + 11);
  }
};

const drawMolecules = (context: CanvasRenderingContext2D, TA: number, TB: number): void => {
  // 分子：沿各自速度方向在气室内运动；速度 ∝ √T
  for (const p of particles) {
    const T = p.side === "A" ? TA : TB;
    const c = colorAt(T);
    context.beginPath();
    context.arc(p.x, p.y, R, 0, Math.PI * 2);
    context.fillStyle = rgba(c, 0.94);
    context.fill();
  }
};

const drawPartition = (context: CanvasRenderingContext2D, TA: number, TB: number): void => {
  // 固定的导热隔板
  const gap = Math.abs(TA - TB);
  context.fillStyle = gap > 1.5 ? rgba(GOLD, 0.82) : "rgba(148, 163, 184, 0.72)";
  rounded(context, { x: 447, y: Y.top + 2, w: 6, h: Y.bottom - Y.top - 4, r: 3 });
  context.fill();

  // 传热方向：热量由高温的 A 流向低温的 B（只有点击后才出现）
  if (active && gap > 0.8) {
    const a = Math.min(0.9, Math.max(0.15, gap / 280));
    context.strokeStyle = rgba(GOLD, a);
    context.fillStyle = rgba(GOLD, a);
    context.lineWidth = 2.4;
    context.beginPath();
    context.moveTo(393, 116);
    context.lineTo(492, 116);
    context.stroke();
    context.beginPath();
    context.moveTo(500, 116);
    context.lineTo(488, 108);
    context.lineTo(488, 124);
    context.closePath();
    context.fill();
    context.font = '600 15px "Nunito Sans", "Noto Sans SC", sans-serif';
    context.textAlign = "center";
    context.textBaseline = "bottom";
    context.fillText("热量", 443, 110);
  }
};

const drawBars = (context: CanvasRenderingContext2D, TA: number, TB: number): void => {
  // 相对温度计（无数值、无刻度，只比较高低）
  drawBar(context, "A 气体温度", TA, 166);
  drawBar(context, "B 气体温度", TB, 198);
};

const draw = (): void => {
  const el = canvas.value;
  const context = el?.getContext("2d");
  if (!context) return;
  const TA = tempOf("A");
  const TB = tempOf("B");
  context.clearRect(0, 0, W, H);
  drawChambers(context, TA, TB);
  drawMolecules(context, TA, TB);
  drawPartition(context, TA, TB);
  drawBars(context, TA, TB);
};

const stepFrame = (now: number): void => {
  if (!running) return;
  const dt = last === 0 ? 0 : Math.min(0.05, (now - last) / 1000);
  last = now;
  if (active) heatElapsed += dt;
  else heatElapsed = 0;
  const TA = tempOf("A");
  const TB = tempOf("B");
  for (const p of particles) {
    const T = p.side === "A" ? TA : TB;
    const v = speedOf(T) * p.speedFactor;
    p.x += Math.cos(p.angle) * v * dt;
    p.y += Math.sin(p.angle) * v * dt;
    const box = p.side === "A" ? LEFT : RIGHT;
    if (p.x < box.x0 + R) {
      p.x = box.x0 + R;
      p.angle = Math.PI - p.angle;
    }
    if (p.x > box.x1 - R) {
      p.x = box.x1 - R;
      p.angle = Math.PI - p.angle;
    }
    if (p.y < Y.top + R) {
      p.y = Y.top + R;
      p.angle = -p.angle;
    }
    if (p.y > Y.bottom - R) {
      p.y = Y.bottom - R;
      p.angle = -p.angle;
    }
  }
  draw();
  raf = requestAnimationFrame(stepFrame);
};

const start = (): void => {
  if (running) return;
  running = true;
  last = 0;
  raf = requestAnimationFrame(stepFrame);
};

const stop = (): void => {
  running = false;
  cancelAnimationFrame(raf);
  raf = 0;
};

watch(
  () => active,
  (on) => {
    if (!on) {
      heatElapsed = 0;
      draw();
    }
  },
);

onMounted(() => {
  reset();
  draw();
  if (typeof IntersectionObserver !== "undefined" && host.value) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) start();
        else stop();
      },
      { threshold: 0.01 },
    );
    observer.observe(host.value);
  } else {
    start();
  }
});

onBeforeUnmount(() => {
  stop();
  observer?.disconnect();
  observer = null;
});
</script>

<template>
  <div ref="host" class="tcl">
    <canvas
      ref="canvas"
      class="tcl-canvas"
      :width="W"
      :height="H"
      role="img"
      aria-label="导热隔板两侧的 A、B 气体：A 温度较高、分子运动较快，B 温度较低、分子运动较慢；点击后热量由 A 传向 B，两边的温度逐渐趋于相同。"
    />
  </div>
</template>

<style scoped>
.tcl {
  width: 100%;
}

.tcl-canvas {
  display: block;
  width: 100%;
  height: auto;
}
</style>
