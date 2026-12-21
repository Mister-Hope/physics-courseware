<!-- 4.3 第 3 页：独立灯泡的相位随机变化；同一束光分成两束才是相干光 -->
<template>
  <svg viewBox="0 0 840 238" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="10" y="10" width="400" height="218" rx="22" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="1.5" />
    <rect x="430" y="10" width="400" height="218" rx="22" fill="var(--c-surface)" stroke="var(--c-border)" stroke-width="1.5" />
    <text x="210" y="42" font-size="25" font-weight="700" fill="var(--c-velocity-light)" text-anchor="middle">两只独立的灯泡</text>
    <text x="630" y="42" font-size="25" font-weight="700" fill="var(--c-accent-light)" text-anchor="middle">同一束光分成两束</text>
    <circle cx="58" cy="98" r="16" fill="var(--c-accent)" opacity="0.9" />
    <circle cx="58" cy="156" r="16" fill="var(--c-accent)" opacity="0.9" />
    <path :d="independentTop" fill="none" stroke="var(--c-accent)" stroke-width="3" opacity="0.9" />
    <path :d="independentBottom" fill="none" stroke="var(--c-accent)" stroke-width="3" opacity="0.9" />
    <line x1="366" y1="62" x2="366" y2="192" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" opacity="0.65" />
    <text x="92" y="101" font-size="24" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">S<tspan dy="5" font-size="17">1</tspan></text>
    <text x="92" y="159" font-size="24" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">S<tspan dy="5" font-size="17">2</tspan></text>
    <text x="210" y="213" font-size="22" fill="var(--c-text)" text-anchor="middle">相位差随机变化，无稳定干涉</text>
    <circle cx="476" cy="127" r="17" fill="var(--c-accent)" opacity="0.95" />
    <line x1="493" y1="127" x2="566" y2="95" stroke="var(--c-accent-light)" stroke-width="3.2" />
    <line x1="493" y1="127" x2="566" y2="159" stroke="var(--c-accent-light)" stroke-width="3.2" />
    <path d="M 566 95 Q 602 95 634 95" fill="none" stroke="var(--c-accent-light)" stroke-width="3.1" />
    <path d="M 566 159 Q 602 159 634 159" fill="none" stroke="var(--c-accent-light)" stroke-width="3.1" />
    <line x1="748" y1="60" x2="748" y2="194" stroke="var(--c-text-dim)" stroke-width="4" stroke-linecap="round" opacity="0.65" />
    <text x="450" y="133" font-size="24" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">S</text>
    <text x="592" y="88" font-size="23" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">S<tspan dy="5" font-size="16">1</tspan></text>
    <text x="592" y="179" font-size="23" fill="var(--c-text)" font-family="KaTeX_Math" font-style="italic">S<tspan dy="5" font-size="16">2</tspan></text>
    <text x="630" y="213" font-size="22" fill="var(--c-text)" text-anchor="middle">频率、振动方向相同，相位差恒定</text>
  </svg>
</template>

<script setup lang="ts">
interface WaveOptions {
  x0: number;
  x1: number;
  y: number;
  amp: number;
  cycles: number;
  phase: number;
}

const wavePath = ({ x0, x1, y, amp, cycles, phase }: WaveOptions): string => {
  const steps = 120;
  const points: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const ratio = i / steps;
    const x = x0 + (x1 - x0) * ratio;
    const py = y + amp * Math.sin(ratio * cycles * Math.PI * 2 + phase);
    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${py.toFixed(1)}`);
  }
  return points.join(" ");
};

const independentTop = wavePath({ x0: 80, x1: 354, y: 98, amp: 9, cycles: 4, phase: 0.2 });
const independentBottom = wavePath({ x0: 80, x1: 354, y: 156, amp: 9, cycles: 5.2, phase: 1.8 });
</script>
