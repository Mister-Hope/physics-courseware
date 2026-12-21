<!-- 4.5 单缝宽窄对比：宽缝/窄缝的入射波前、缝后衍射波前与屏上单缝强度分布，强度由 sinc² 计算 -->
<template>
  <svg class="ssc-svg" viewBox="0 0 900 306" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="宽缝和窄缝的衍射对比：缝越窄，中央亮纹越宽">
    <defs>
      <clipPath id="ssc-top-wave">
        <rect x="19" y="42" width="670" height="98" />
      </clipPath>
      <clipPath id="ssc-bottom-wave">
        <rect x="147" y="194" width="542" height="96" />
      </clipPath>
    </defs>
    <g fill="var(--c-neutral-900)" stroke="var(--c-border)" stroke-width="1.4">
      <rect x="16" y="6" width="868" height="138" rx="12" />
      <rect x="16" y="152" width="868" height="138" rx="12" />
    </g>
    <g font-family="'Noto Sans SC', 'PingFang SC', sans-serif" font-weight="700" font-size="22">
      <text x="34" y="35" fill="var(--c-accent-2)">
        宽缝：<tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">a</tspan> ≫
        <tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">λ</tspan>
      </text>
      <text x="870" y="35" text-anchor="end" fill="var(--c-text-dim)" font-weight="500" font-size="21">中央亮纹窄，衍射不明显</text>
      <text x="34" y="181" fill="var(--c-accent)">窄缝：<tspan font-family="KaTeX_Math" font-style="italic" font-weight="400">a</tspan> 较小</text>
      <text x="870" y="181" text-anchor="end" fill="var(--c-text)" font-weight="500" font-size="21">中央亮纹宽，衍射明显</text>
    </g>
    <g clip-path="url(#ssc-top-wave)" fill="none" stroke-linecap="round">
      <line v-for="x in topIncoming" :key="'ti' + x" :x1="x" y1="56" :x2="x" y2="125" stroke="var(--c-accent-2)" stroke-width="3" opacity="0.62" />
      <line
        v-for="x in topOutgoing"
        :key="'to' + x"
        :x1="x"
        :y1="topEdge(x)"
        :x2="x"
        :y2="bottomEdge(x)"
        stroke="var(--c-accent-2)"
        stroke-width="3"
        opacity="0.85"
      />
      <path d="M 196 150 H 688" stroke="var(--c-accent-2)" stroke-width="1.6" opacity="0.42" stroke-dasharray="6 8" />
    </g>
    <g fill="var(--c-neutral-300)">
      <rect x="174" y="46" width="12" height="14" rx="2" />
      <rect x="174" y="115" width="12" height="16" rx="2" />
      <rect x="174" y="192" width="12" height="40" rx="2" />
      <rect x="174" y="246" width="12" height="40" rx="2" />
    </g>
    <g clip-path="url(#ssc-bottom-wave)" fill="none" stroke-linecap="round">
      <line v-for="x in bottomIncoming" :key="'bi' + x" :x1="x" y1="202" :x2="x" y2="266" stroke="var(--c-accent)" stroke-width="3" opacity="0.58" />
      <path v-for="(r, i) in arcs" :key="'ar' + r" :d="arcPath(r)" stroke="var(--c-accent)" :stroke-width="i < 3 ? 3 : 2.5" :opacity="i < 3 ? 0.86 : 0.62" />
      <path d="M 194 239 H 686" stroke="var(--c-accent)" stroke-width="1.6" opacity="0.38" stroke-dasharray="6 8" />
    </g>
    <g>
      <rect x="700" y="40" width="160" height="98" rx="5" fill="var(--c-neutral-900)" stroke="var(--c-border)" stroke-width="1.3" />
      <rect v-for="(c, i) in topBars" :key="'tb' + i" :x="c.x" y="45" width="1.55" height="88" fill="var(--c-accent)" :opacity="c.o" />
      <rect x="700" y="198" width="160" height="88" rx="5" fill="var(--c-neutral-900)" stroke="var(--c-border)" stroke-width="1.3" />
      <rect v-for="(c, i) in bottomBars" :key="'bb' + i" :x="c.x" y="203" width="1.55" height="78" fill="var(--c-accent)" :opacity="c.o" />
    </g>
  </svg>
</template>

<script setup lang="ts">
interface Bar {
  x: number;
  o: number;
}

const topIncoming = [36, 68, 100, 132, 158];
const topOutgoing = Array.from({ length: 11 }, (_, i) => 216 + i * 43);
const bottomIncoming = [34, 66, 98, 130, 158];
const arcs = [32, 64, 98, 134, 172, 212, 252];
const slitX = 704;
const slitY = 239;
const topEdge = (x: number): number => 60 - (8 * (x - 180)) / 520;
const bottomEdge = (x: number): number => 114 + (8 * (x - 180)) / 520;
const arcPath = (r: number): string => {
  const a = (-78 * Math.PI) / 180;
  const b = (78 * Math.PI) / 180;
  const x1 = slitX + r * Math.cos(a);
  const y1 = slitY + r * Math.sin(a);
  const x2 = slitX + r * Math.cos(b);
  const y2 = slitY + r * Math.sin(b);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};
const makeBars = (ratio: number): Bar[] =>
  Array.from({ length: 98 }, (_, i) => {
    const x = 706 + i * 1.52;
    const u = (x - 780) / 128;
    const phase = Math.PI * ratio * u;
    const amp = Math.abs(phase) < 1e-7 ? 1 : Math.sin(phase) / phase;
    const intensity = amp * amp;
    const o = Math.max(0, intensity) ** 0.36 * 0.95;
    return { x, o: Number(o.toFixed(3)) };
  });
const topBars = makeBars(6);
const bottomBars = makeBars(2);
</script>

<style scoped>
.ssc-svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
