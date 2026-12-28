<script setup lang="ts">
import { computed, useId } from "vue";

type Mode = "nacl" | "amorphous" | "graphene" | "grains";
interface Ion {
  key: string;
  x: number;
  y: number;
  plus: boolean;
}
interface Bond {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}
interface Hex {
  key: string;
  points: string;
}
interface Grain {
  key: string;
  points: string;
  color: string;
  angle: number;
  cx: number;
  cy: number;
}
interface Point {
  key: string;
  x: number;
  y: number;
}
interface Link {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const uid = useId().replaceAll(":", "");
const gid = (name: string): string => `${uid}-${name}`;

const { mode = "nacl", showCell = false } = defineProps<{
  mode?: Mode;
  showCell?: boolean;
}>();

const SPACING = 46;
const COLS = 13;
const ROWS = 6;
const X0 = 100;
const Y0 = 40;

const buildIons = (): Ion[] => {
  const result: Ion[] = [];
  for (let row = 0; row < ROWS; row += 1)
    for (let col = 0; col < COLS; col += 1) result.push({ key: `${row}-${col}`, x: X0 + col * SPACING, y: Y0 + row * SPACING, plus: (row + col) % 2 === 0 });
  return result;
};

const buildBonds = (): Bond[] => {
  const result: Bond[] = [];
  for (let row = 0; row < ROWS; row += 1) {
    for (let col = 0; col < COLS; col += 1) {
      if (col < COLS - 1)
        result.push({ key: `h${row}-${col}`, x1: X0 + col * SPACING, y1: Y0 + row * SPACING, x2: X0 + (col + 1) * SPACING, y2: Y0 + row * SPACING });
      if (row < ROWS - 1)
        result.push({ key: `v${row}-${col}`, x1: X0 + col * SPACING, y1: Y0 + row * SPACING, x2: X0 + col * SPACING, y2: Y0 + (row + 1) * SPACING });
    }
  }
  return result;
};

const ions = computed(buildIons);
const bonds = computed(buildBonds);

// 非晶体：密集但错位的短程连接，没有整齐的行列周期。
const buildAmorphous = (): { points: Point[]; links: Link[] } => {
  let seed = 20240524;
  const next = (): number => {
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };
  const points: Point[] = [];
  const cols = 17;
  const rows = 6;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = 74 + col * 43 + (next() - 0.5) * 24;
      const y = 52 + row * 38 + (next() - 0.5) * 22;
      points.push({ key: `p-${row}-${col}`, x, y });
    }
  }
  const links: Link[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const i = row * cols + col;
      const p = points[i];
      if (col < cols - 1) {
        const q = points[i + 1];
        links.push({ key: `lr-${row}-${col}`, x1: p.x, y1: p.y, x2: q.x, y2: q.y });
      }
      if (row < rows - 1) {
        const q = points[i + cols];
        links.push({ key: `ld-${row}-${col}`, x1: p.x, y1: p.y, x2: q.x, y2: q.y });
      }
    }
  }
  return { points, links };
};
const amorphous = computed(buildAmorphous);

const buildHexagons = (): Hex[] => {
  const size = 30;
  const stepX = size * 1.5;
  const stepY = size * Math.sqrt(3);
  const result: Hex[] = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 15; col += 1) {
      const cx = 100 + col * stepX;
      const cy = 70 + row * stepY + (col % 2 === 0 ? 0 : stepY / 2);
      const points: string[] = [];
      for (let k = 0; k < 6; k += 1) {
        const angle = (Math.PI / 3) * k;
        points.push(`${(cx + size * Math.cos(angle)).toFixed(1)},${(cy + size * Math.sin(angle)).toFixed(1)}`);
      }
      result.push({ key: `${row}-${col}`, points: points.join(" ") });
    }
  }
  return result;
};
const hexagons = computed(buildHexagons);

// 石墨烯的每个顶点只画一次原子，避免相邻六边形重叠描点。
const grapheneNodes = computed(() => {
  const seen = new Map<string, { key: string; x: number; y: number }>();
  for (const hex of hexagons.value) {
    for (const pair of hex.points.split(" ")) {
      const [x, y] = pair.split(",").map(Number);
      seen.set(pair, { key: pair, x, y });
    }
  }
  return [...seen.values()];
});

const grainDefs = [
  { key: "g1", points: "54,64 150,38 238,76 214,170 112,192 44,132", color: "var(--c-sky)", angle: 24 },
  { key: "g2", points: "238,76 330,52 404,96 378,184 286,196 214,170", color: "var(--c-accent)", angle: -28 },
  { key: "g3", points: "404,96 492,60 566,104 538,190 448,208 378,184", color: "var(--c-physics)", angle: 62 },
  { key: "g4", points: "566,104 654,72 726,118 700,204 610,214 538,190", color: "var(--c-sky)", angle: -12 },
  { key: "g5", points: "112,192 214,170 286,196 262,254 156,262 58,236", color: "var(--c-physics)", angle: 78 },
  { key: "g6", points: "286,196 378,184 448,208 424,264 318,268 262,254", color: "var(--c-accent)", angle: 8 },
  { key: "g7", points: "448,208 538,190 610,214 586,264 480,270 424,264", color: "var(--c-sky)", angle: -52 },
  { key: "g8", points: "610,214 700,204 744,236 724,268 586,264", color: "var(--c-physics)", angle: 34 },
];
const grains: Grain[] = grainDefs.map((grain) => {
  const nums = grain.points.split(" ").map((pair) => pair.split(",").map(Number));
  const cx = nums.reduce((sum, [x]) => sum + x, 0) / nums.length;
  const cy = nums.reduce((sum, [, y]) => sum + y, 0) / nums.length;
  return { key: grain.key, points: grain.points, color: grain.color, angle: grain.angle, cx, cy };
});
</script>

<template>
  <svg :viewBox="showCell ? '0 0 320 200' : '0 0 840 280'" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient :id="gid('na')" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#fecaca" />
        <stop offset="45%" stop-color="#f87171" />
        <stop offset="100%" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient :id="gid('cl')" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#bfdbfe" />
        <stop offset="45%" stop-color="#60a5fa" />
        <stop offset="100%" stop-color="#1d4ed8" />
      </radialGradient>
      <linearGradient :id="gid('bg')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e293b" stop-opacity="0.78" />
        <stop offset="100%" stop-color="#0b1220" stop-opacity="0.55" />
      </linearGradient>
      <radialGradient :id="gid('glow-sky')" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.32" />
        <stop offset="100%" stop-color="#60a5fa" stop-opacity="0" />
      </radialGradient>
      <radialGradient :id="gid('glow-gold')" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#e2a846" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter :id="gid('soft-glow')" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>
    <defs v-if="mode === 'grains'">
      <template v-for="grain in grains" :key="`def-${grain.key}`">
        <pattern
          :id="`grain-pattern-${grain.key}`"
          width="15"
          height="15"
          patternUnits="userSpaceOnUse"
          :patternTransform="`rotate(${grain.angle} ${grain.cx} ${grain.cy})`"
        >
          <path d="M 15 0 L 0 0 0 15" fill="none" :stroke="grain.color" stroke-width="1.25" opacity="0.55" />
        </pattern>
        <clipPath :id="`grain-clip-${grain.key}`"><polygon :points="grain.points" /></clipPath>
      </template>
    </defs>

    <rect v-if="!showCell" x="22" y="8" width="796" height="264" rx="20" :fill="`url(#${gid('bg')})`" stroke="rgba(148, 163, 184, 0.22)" stroke-width="1.2" />
    <ellipse v-if="!showCell && mode === 'nacl'" cx="376" cy="146" rx="332" ry="122" :fill="`url(#${gid('glow-sky')})`" />
    <ellipse v-if="!showCell && mode === 'graphene'" cx="420" cy="126" rx="318" ry="104" :fill="`url(#${gid('glow-gold')})`" opacity="0.8" />

    <g v-if="mode === 'nacl'">
      <line v-for="bond in bonds" :key="bond.key" :x1="bond.x1" :y1="bond.y1" :x2="bond.x2" :y2="bond.y2" stroke="var(--c-line)" stroke-width="1.5" />
      <circle
        v-for="ion in ions"
        :key="ion.key"
        :cx="ion.x"
        :cy="ion.y"
        r="8.6"
        :fill="ion.plus ? `url(#${gid('na')})` : `url(#${gid('cl')})`"
        stroke="rgba(9, 13, 26, 0.75)"
        stroke-width="1.4"
      />
      <g v-if="!showCell" font-size="11" font-weight="700" text-anchor="middle" fill="rgba(255, 255, 255, 0.88)">
        <text v-for="ion in ions" :key="`sign-${ion.key}`" :x="ion.x" :y="ion.y + 3.6">{{ ion.plus ? "+" : "−" }}</text>
      </g>
      <g v-if="showCell">
        <rect x="92" y="32" width="62" height="62" rx="3" fill="none" stroke="var(--c-accent)" stroke-width="2" stroke-dasharray="6 4" />
        <g v-click="1">
          <line x1="100" y1="40" x2="146" y2="86" stroke="var(--c-accent)" stroke-width="2" />
          <text x="123" y="26" text-anchor="middle" font-size="22" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">a/2</text>
          <text x="152" y="72" font-size="22" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">d</text>
        </g>
      </g>
      <g v-if="!showCell">
        <circle cx="742" cy="58" r="7" fill="var(--c-force)" stroke="var(--c-bg)" stroke-width="1.5" />
        <text x="756" y="65" font-size="19" font-family="KaTeX_Main" fill="var(--c-text)">Na⁺</text>
        <circle cx="742" cy="92" r="7" fill="var(--c-velocity)" stroke="var(--c-bg)" stroke-width="1.5" />
        <text x="756" y="99" font-size="19" font-family="KaTeX_Main" fill="var(--c-text)">Cl⁻</text>
      </g>
    </g>

    <g v-else-if="mode === 'amorphous'">
      <line
        v-for="link in amorphous.links"
        :key="`l-${link.key}`"
        :x1="link.x1"
        :y1="link.y1"
        :x2="link.x2"
        :y2="link.y2"
        stroke="var(--c-line)"
        stroke-width="1.5"
        opacity="0.8"
      />
      <g fill="var(--c-sky)" opacity="0.92">
        <circle v-for="point in amorphous.points" :key="`c-${point.key}`" :cx="point.x" :cy="point.y" r="5" />
        <circle v-for="point in amorphous.points" :key="`h-${point.key}`" :cx="point.x - 1.4" :cy="point.y - 1.5" r="1.5" fill="rgba(255, 255, 255, 0.55)" />
      </g>
    </g>

    <g v-else-if="mode === 'graphene'">
      <polygon
        v-for="hex in hexagons"
        :key="hex.key"
        :points="hex.points"
        fill="rgba(226, 168, 70, 0.055)"
        stroke="var(--c-accent-2)"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <g fill="var(--c-accent-2)">
        <circle v-for="node in grapheneNodes" :key="node.key" :cx="node.x" :cy="node.y" r="4.8" />
      </g>
      <g fill="rgba(255, 255, 255, 0.55)">
        <circle v-for="node in grapheneNodes" :key="`hl-${node.key}`" :cx="node.x - 1.2" :cy="node.y - 1.2" r="1.35" />
      </g>
    </g>

    <g v-else>
      <template v-for="grain in grains" :key="grain.key">
        <polygon :points="grain.points" :fill="grain.color" opacity="0.34" :filter="`url(#${gid('soft-glow')})`" />
        <polygon :points="grain.points" :fill="`url(#grain-pattern-${grain.key})`" />
        <polygon :points="grain.points" :fill="grain.color" opacity="0.12" />
        <polygon :points="grain.points" fill="none" :stroke="grain.color" stroke-width="2.6" stroke-linejoin="round" />
        <circle :cx="grain.cx" :cy="grain.cy" r="5" :fill="grain.color" opacity="0.75" />
        <g v-click="1">
          <line
            :x1="grain.cx - 16"
            :y1="grain.cy + 10"
            :x2="grain.cx + 16"
            :y2="grain.cy - 10"
            :stroke="grain.color"
            stroke-width="3"
            stroke-linecap="round"
            :transform="`rotate(${grain.angle} ${grain.cx} ${grain.cy})`"
          />
          <polygon
            :points="`${grain.cx + 21},${grain.cy - 13} ${grain.cx + 15},${grain.cy - 4} ${grain.cx + 25},${grain.cy - 4}`"
            :fill="grain.color"
            :transform="`rotate(${grain.angle} ${grain.cx} ${grain.cy})`"
          />
        </g>
      </template>
    </g>
  </svg>
</template>
