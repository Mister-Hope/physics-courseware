<!-- 2.5 液体 P4–P5：表面层分子（r > r₀，引力）与表面张力方向（与液面相切、垂直于分界线） -->
<script setup lang="ts">
const { mode = "molecules", step = 0 } = defineProps<{
  mode?: "molecules" | "tension";
  step?: number;
}>();
</script>

<template>
  <svg v-if="mode === 'molecules'" viewBox="0 0 440 292" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="20" y="72" width="400" height="164" rx="8" fill="rgba(96,165,250,0.10)" />
    <line x1="20" y1="72" x2="420" y2="72" stroke="var(--c-velocity)" stroke-width="2.4" />
    <text x="24" y="46" font-size="15" fill="var(--c-text-dim)">空气</text>
    <text x="402" y="226" font-size="15" fill="var(--c-text-dim)" text-anchor="end">液体</text>

    <g fill="var(--c-accent)">
      <circle v-for="(x, i) in [60, 130, 200, 270, 340, 410]" :key="`s${i}`" :cx="x" cy="96" r="7.5" />
    </g>
    <g fill="var(--c-velocity)" opacity="0.8">
      <template v-for="(y, row) in [142, 178, 214]" :key="`row${row}`">
        <circle v-for="x in [28, 62, 96, 130, 164, 198, 232, 266, 300, 334, 368, 402]" :key="`m${row}-${x}`" :cx="x" :cy="y" r="6.5" />
      </template>
    </g>

    <g v-if="step >= 1">
      <circle cx="232" cy="178" r="11" fill="none" stroke="var(--c-danger)" stroke-width="2.2" />
      <circle cx="266" cy="178" r="11" fill="none" stroke="var(--c-danger)" stroke-width="2.2" />
      <g stroke="var(--c-danger)" stroke-width="3.4" stroke-linecap="round">
        <line x1="221" y1="178" x2="183" y2="178" />
        <line x1="277" y1="178" x2="315" y2="178" />
      </g>
      <polygon points="171,178 186,171 186,185" fill="var(--c-danger)" />
      <polygon points="327,178 312,171 312,185" fill="var(--c-danger)" />
      <text x="220" y="258" text-anchor="middle" font-size="15" fill="var(--c-danger)">
        <tspan>内部：</tspan><tspan font-family="KaTeX_Math" font-style="italic">r</tspan><tspan> &lt; </tspan
        ><tspan font-family="KaTeX_Math" font-style="italic">r</tspan><tspan font-family="KaTeX_Math" font-style="italic">0</tspan
        ><tspan>，作用力表现为斥力</tspan>
      </text>
    </g>

    <g v-if="step >= 2">
      <circle cx="200" cy="96" r="11" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
      <circle cx="270" cy="96" r="11" fill="none" stroke="var(--c-accent)" stroke-width="2.2" />
      <g stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round">
        <line x1="212" y1="96" x2="229" y2="96" />
        <line x1="258" y1="96" x2="241" y2="96" />
      </g>
      <polygon points="238,96 227,89 227,103" fill="var(--c-accent)" />
      <polygon points="232,96 243,89 243,103" fill="var(--c-accent)" />
      <text x="220" y="282" text-anchor="middle" font-size="15" fill="var(--c-accent)">
        <tspan>表面层：</tspan><tspan font-family="KaTeX_Math" font-style="italic">r</tspan><tspan> &gt; </tspan
        ><tspan font-family="KaTeX_Math" font-style="italic">r</tspan><tspan font-family="KaTeX_Math" font-style="italic">0</tspan
        ><tspan>，分子力表现为引力</tspan>
      </text>
    </g>
  </svg>

  <svg v-else viewBox="0 0 440 272" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="24" y="86" width="392" height="154" rx="10" fill="rgba(96,165,250,0.12)" stroke="rgba(96,165,250,0.42)" stroke-width="1.4" />
    <line x1="24" y1="86" x2="416" y2="86" stroke="#93c5fd" stroke-width="2.6" />
    <text x="36" y="62" font-size="15" fill="var(--c-text-dim)">液体表面</text>
    <line x1="220" y1="54" x2="220" y2="126" stroke="var(--c-text)" stroke-width="1.8" stroke-dasharray="7 6" />
    <text x="232" y="50" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">M</text>
    <text x="232" y="146" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-text)">N</text>

    <g v-if="step >= 1">
      <g stroke="var(--c-accent)" stroke-width="4" stroke-linecap="round">
        <line x1="208" y1="86" x2="108" y2="86" />
        <line x1="232" y1="86" x2="332" y2="86" />
      </g>
      <polygon points="86,86 110,77 110,95" fill="var(--c-accent)" />
      <polygon points="354,86 330,77 330,95" fill="var(--c-accent)" />
      <text x="148" y="68" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">F</text>
      <text x="292" y="68" text-anchor="middle" font-size="17" font-family="KaTeX_Math" font-style="italic" fill="var(--c-accent)">F&#8242;</text>

      <text v-if="step === 1" x="220" y="264" text-anchor="middle" font-size="15" fill="var(--c-accent)">两侧液体间的相互作用力：大小相等、方向相反</text>
      <text v-else x="220" y="264" text-anchor="middle" font-size="15" fill="var(--c-accent)">方向与液面相切，且与分界线垂直</text>
    </g>
  </svg>
</template>
