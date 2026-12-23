<!-- 第 3 页：机械波通过狭缝的对照。竖直振动的横波只通过竖直狭缝；前后振动的纵波两种狭缝都能通过 -->
<template>
  <svg viewBox="0 0 880 306" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <mask id="pz-slit-vertical" maskUnits="userSpaceOnUse" x="448" y="8" width="54" height="92">
        <rect x="450" y="10" width="50" height="88" rx="8" fill="#fff" />
        <rect x="466" y="14" width="18" height="80" rx="8" fill="#000" />
      </mask>
      <mask id="pz-slit-horizontal" maskUnits="userSpaceOnUse" x="448" y="110" width="54" height="92">
        <rect x="450" y="112" width="50" height="88" rx="8" fill="#fff" />
        <rect x="458" y="149" width="34" height="14" rx="7" fill="#000" />
      </mask>
      <mask id="pz-slit-round" maskUnits="userSpaceOnUse" x="448" y="212" width="54" height="92">
        <rect x="450" y="214" width="50" height="88" rx="8" fill="#fff" />
        <circle cx="475" cy="258" r="15" fill="#000" />
      </mask>
      <linearGradient id="pz-mech-panel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f8fafc" stop-opacity="0.065" />
        <stop offset="0.5" stop-color="#94a3b8" stop-opacity="0.025" />
        <stop offset="1" stop-color="#0f172a" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id="pz-mech-slit" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#475569" />
        <stop offset="0.5" stop-color="#cbd5e1" />
        <stop offset="1" stop-color="#64748b" />
      </linearGradient>
    </defs>
    <g>
      <rect x="0" y="10" width="880" height="88" rx="16" fill="url(#pz-mech-panel)" stroke="#60a5fa" stroke-opacity="0.16" stroke-width="1.2" />
      <line x1="22" y1="17" x2="410" y2="17" stroke="#e2a846" stroke-width="1.2" opacity="0.24" />
      <text x="18" y="48" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="var(--c-physics)">横波</text>
      <text x="18" y="74" font-family="system-ui, sans-serif" font-size="16" fill="var(--c-text-dim)">上下振动 · 竖直狭缝</text>
      <path :d="waveIn" fill="none" stroke="var(--c-physics)" stroke-width="4" stroke-linecap="round" />
      <g v-if="step >= 1">
        <path :d="wavePass" fill="none" stroke="var(--c-physics)" stroke-width="4" stroke-linecap="round" />
        <text x="846" y="37" text-anchor="end" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--c-ok)">能通过</text>
      </g>
      <text v-else x="660" y="66" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" fill="var(--c-neutral-600)">?</text>
      <rect x="450" y="10" width="50" height="88" rx="8" fill="url(#pz-mech-slit)" mask="url(#pz-slit-vertical)" />
      <path d="M 475 14 L 475 94" stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.7" />
    </g>
    <g v-if="step >= 2">
      <rect x="0" y="112" width="880" height="88" rx="16" fill="url(#pz-mech-panel)" stroke="#60a5fa" stroke-opacity="0.16" stroke-width="1.2" />
      <line x1="22" y1="119" x2="410" y2="119" stroke="#e2a846" stroke-width="1.2" opacity="0.24" />
      <text x="18" y="150" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="var(--c-physics)">横波</text>
      <text x="18" y="176" font-family="system-ui, sans-serif" font-size="16" fill="var(--c-text-dim)">上下振动 · 水平狭缝</text>
      <path :d="waveBlocked" fill="none" stroke="var(--c-physics)" stroke-width="4" stroke-linecap="round" />
      <path d="M 503 156 L 846 156" stroke="var(--c-neutral-500)" stroke-width="3.5" stroke-linecap="round" />
      <text x="846" y="137" text-anchor="end" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--c-danger)">不能通过</text>
      <rect x="450" y="112" width="50" height="88" rx="8" fill="url(#pz-mech-slit)" mask="url(#pz-slit-horizontal)" />
      <path d="M 458 156 L 492 156" stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.75" />
    </g>
    <g v-if="step >= 3">
      <rect x="0" y="214" width="880" height="88" rx="16" fill="url(#pz-mech-panel)" stroke="#60a5fa" stroke-opacity="0.16" stroke-width="1.2" />
      <line x1="22" y1="221" x2="410" y2="221" stroke="#2dd4bf" stroke-width="1.2" opacity="0.24" />
      <text x="18" y="252" font-family="system-ui, sans-serif" font-size="20" font-weight="700" fill="var(--c-velocity)">纵波</text>
      <text x="18" y="278" font-family="system-ui, sans-serif" font-size="16" fill="var(--c-text-dim)">前后振动 · 任意狭缝</text>
      <line x1="192" y1="258" x2="840" y2="258" stroke="var(--c-velocity)" stroke-width="2.2" opacity="0.55" />
      <line
        v-for="(x, index) in springTicks"
        :key="index"
        :x1="x"
        y1="242"
        :x2="x"
        y2="274"
        stroke="var(--c-velocity)"
        stroke-width="3.2"
        stroke-linecap="round"
      />
      <rect x="450" y="214" width="50" height="88" rx="8" fill="url(#pz-mech-slit)" mask="url(#pz-slit-round)" />
      <circle cx="475" cy="258" r="15" fill="none" stroke="var(--c-neutral-300)" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.75" />
      <text x="846" y="239" text-anchor="end" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="var(--c-ok)">能通过</text>
    </g>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ step: number }>();

interface WaveOptions {
  x0: number;
  x1: number;
  cy: number;
  amp: number;
  cycles: number;
  phase?: number;
}

const wavePath = ({ x0, x1, cy, amp, cycles, phase = 0 }: WaveOptions): string => {
  const points: string[] = [];
  const count = 76;
  for (let index = 0; index <= count; index++) {
    const t = index / count;
    const x = x0 + (x1 - x0) * t;
    const y = cy - amp * Math.sin(phase + t * cycles * Math.PI * 2);
    points.push(`${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return points.join(" ");
};

const waveIn = wavePath({ x0: 192, x1: 450, cy: 54, amp: 29, cycles: 2.5 });
const wavePass = wavePath({ x0: 500, x1: 846, cy: 54, amp: 29, cycles: 2.5 });
const waveBlocked = wavePath({ x0: 192, x1: 450, cy: 156, amp: 29, cycles: 2.5 });

const springTicks = Array.from({ length: 43 }, (_, index) => {
  const u = index / 42;
  return 214 + 600 * u + 13 * Math.sin(2 * Math.PI * 3 * u);
});
</script>
