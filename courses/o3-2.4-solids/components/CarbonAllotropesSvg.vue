<script setup lang="ts">
// 石墨与金刚石的微观结构：初态只给两种碳结构，点击后标出层间弱作用与空间强作用。
interface Atom {
  key: string;
  x: number;
  y: number;
}
interface Bond {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const LAYERS = [76, 140, 204];
const S = 10.5;
const HEX_W = Math.sqrt(3) * S;

const buildGraphite = (): { key: string; x: number; y: number; points: string }[] => {
  const centers: { key: string; x: number; y: number; points: string }[] = [];
  for (const [li, cy] of LAYERS.entries()) {
    for (const [ri, dy] of [-S, S * 0.5].entries()) {
      const offset = ri % 2 === 0 ? 0 : HEX_W / 2;
      for (let x = 59 + offset; x <= 294; x += HEX_W) {
        const y = cy + dy;
        const points = Array.from({ length: 6 }, (_, k) => {
          const angle = (Math.PI / 3) * k - Math.PI / 2;
          return `${(x + S * Math.cos(angle)).toFixed(1)},${(y + S * Math.sin(angle)).toFixed(1)}`;
        }).join(" ");
        centers.push({ key: `h-${li}-${ri}-${x.toFixed(1)}`, x, y, points });
      }
    }
  }
  return centers;
};
const graphiteHexes = buildGraphite();

const graphiteNodes = ((): Atom[] => {
  const seen = new Map<string, { key: string; x: number; y: number }>();
  for (const hex of graphiteHexes) {
    for (const pair of hex.points.split(" ")) {
      const [x, y] = pair.split(",").map(Number);
      seen.set(pair, { key: pair, x, y });
    }
  }
  return [...seen.values()];
})();

const ROWS = [
  { y: 100, xs: [486, 544, 602, 660] },
  { y: 154, xs: [515, 573, 631] },
  { y: 208, xs: [486, 544, 602, 660] },
];
const diamondAtoms: Atom[] = ROWS.flatMap((row, ri) => row.xs.map((x, ci) => ({ key: `a-${ri}-${ci}`, x, y: row.y })));
const diamondBonds: Bond[] = [];
for (let ri = 0; ri < ROWS.length - 1; ri += 1) {
  for (const [ci, x] of ROWS[ri].xs.entries()) {
    for (const [ni, nx] of ROWS[ri + 1].xs.entries())
      if (Math.abs(nx - x) <= 30) diamondBonds.push({ key: `b-${ri}-${ci}-${ni}`, x1: x, y1: ROWS[ri].y, x2: nx, y2: ROWS[ri + 1].y });
  }
}
</script>

<template>
  <svg viewBox="0 0 840 280" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="cat-layer" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#60a5fa" stop-opacity="0.07" />
      </linearGradient>
      <radialGradient id="cat-carbon" cx="34%" cy="30%" r="74%">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="45%" stop-color="#e2a846" />
        <stop offset="100%" stop-color="#92400e" />
      </radialGradient>
      <radialGradient id="cat-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.25" />
        <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="170" cy="143" rx="148" ry="120" fill="url(#cat-glow)" />
    <ellipse cx="582" cy="156" rx="152" ry="122" fill="url(#cat-glow)" opacity="0.8" />
    <text x="48" y="38" font-size="21" font-weight="600" fill="var(--c-text)">石墨</text>
    <text x="470" y="38" font-size="21" font-weight="600" fill="var(--c-text)">金刚石</text>

    <g>
      <rect x="48" y="55" width="252" height="42" rx="10" fill="url(#cat-layer)" stroke="rgba(96, 165, 250, 0.28)" stroke-width="1" />
      <rect x="42" y="119" width="264" height="42" rx="10" fill="url(#cat-layer)" stroke="rgba(96, 165, 250, 0.28)" stroke-width="1" />
      <rect x="48" y="183" width="252" height="42" rx="10" fill="url(#cat-layer)" stroke="rgba(96, 165, 250, 0.28)" stroke-width="1" />
      <polygon
        v-for="hex in graphiteHexes"
        :key="hex.key"
        :points="hex.points"
        fill="rgba(96, 165, 250, 0.05)"
        stroke="var(--c-sky)"
        stroke-width="1.5"
        stroke-linejoin="round"
      />
      <g fill="var(--c-sky)">
        <circle v-for="node in graphiteNodes" :key="node.key" :cx="node.x" :cy="node.y" r="2.8" />
      </g>
      <g v-click="1">
        <path
          d="M112 101 L112 115 M146 101 L146 115 M180 101 L180 115 M214 101 L214 115 M248 101 L248 115 M112 165 L112 179 M146 165 L146 179 M180 165 L180 179 M214 165 L214 179 M248 165 L248 179"
          stroke="var(--c-accent)"
          stroke-width="3"
          stroke-dasharray="3 4"
        />
        <text x="50" y="257" font-size="17" fill="var(--c-accent)">层间距离大，作用力弱</text>
      </g>
    </g>

    <g>
      <g stroke="var(--c-accent)" opacity="0.28" filter="url(#cat-glow)" stroke-width="7">
        <line v-for="bond in diamondBonds" :key="`g-${bond.key}`" :x1="bond.x1" :y1="bond.y1" :x2="bond.x2" :y2="bond.y2" />
      </g>
      <line
        v-for="bond in diamondBonds"
        :key="bond.key"
        :x1="bond.x1"
        :y1="bond.y1"
        :x2="bond.x2"
        :y2="bond.y2"
        stroke="var(--c-accent)"
        stroke-width="2.8"
        stroke-linecap="round"
      />
      <circle
        v-for="atom in diamondAtoms"
        :key="atom.key"
        :cx="atom.x"
        :cy="atom.y"
        r="8.6"
        fill="url(#cat-carbon)"
        stroke="rgba(9, 13, 26, 0.75)"
        stroke-width="1.5"
      />
      <g v-click="1">
        <text x="478" y="257" font-size="17" fill="var(--c-accent)">空间网状结构，作用力强</text>
      </g>
    </g>
  </svg>
</template>
