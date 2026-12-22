<script setup lang="ts">
/** 5.4 第三课时：平抛与类平抛的受力、初速度与轨迹对照。 */
const { showForces = false } = defineProps<{ showForces?: boolean }>();

const PATH = Array.from({ length: 25 }, (_, i) => {
  const s = i / 24;
  return { x: 92 + 410 * s, y: 76 + 62 * s * s };
});
const path = PATH.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
const samples = [0.24, 0.5, 0.76, 1].map((s) => ({ x: 92 + 410 * s, y: 76 + 62 * s * s }));
</script>

<template>
  <div class="class-projectile">
    <svg viewBox="0 0 620 374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平抛与类平抛的初速度、恒力和轨迹对照">
      <rect
        x="14"
        y="10"
        width="592"
        height="168"
        rx="18"
        fill="color-mix(in srgb, var(--c-text-dim) 7%, transparent)"
        stroke="var(--c-border)"
        stroke-width="1.6"
      />
      <text x="34" y="44" font-family="KaTeX_Main" font-size="24" font-weight="700" fill="var(--c-accent)">(a) 平抛（侧视）</text>
      <text x="342" y="44" font-family="KaTeX_Main" font-size="21" fill="var(--c-text-dim)">只受重力</text>
      <line x1="42" y1="156" x2="582" y2="156" stroke="color-mix(in srgb, var(--c-text-dim) 42%, transparent)" stroke-width="2" stroke-dasharray="7 6" />
      <path :d="path" fill="none" stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round" />
      <circle v-for="p in samples" :key="p.x" :cx="p.x" :cy="p.y" r="4" fill="var(--c-accent)" />
      <circle cx="82" cy="76" r="10" fill="var(--c-accent)" />
      <CourseArrow :from="{ x: 98, y: 76 }" :to="{ x: 188, y: 76 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text x="132" y="64" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-velocity-light)">
        v<tspan font-size="15" dy="4">0</tspan>
      </text>
      <g v-if="showForces">
        <CourseArrow :from="{ x: 82, y: 76 }" :to="{ x: 82, y: 137 }" stroke="var(--c-force)" :stroke-width="3.4" />
        <text x="55" y="119" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-force)">G</text>
      </g>
      <text x="520" y="70" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text-dim)">a=g</text>
      <rect
        x="14"
        y="192"
        width="592"
        height="168"
        rx="18"
        fill="color-mix(in srgb, var(--c-text-dim) 7%, transparent)"
        stroke="var(--c-border)"
        stroke-width="1.6"
      />
      <text x="34" y="226" font-family="KaTeX_Main" font-size="24" font-weight="700" fill="var(--c-accent)">(b) 类平抛（光滑水平面，俯视）</text>
      <path :d="path" transform="translate(0 182)" fill="none" stroke="var(--c-accent)" stroke-width="3.4" stroke-linecap="round" />
      <circle v-for="p in samples" :key="`b-${p.x}`" :cx="p.x" :cy="p.y + 182" r="4" fill="var(--c-accent)" />
      <circle cx="82" cy="258" r="10" fill="var(--c-accent)" />
      <CourseArrow :from="{ x: 98, y: 258 }" :to="{ x: 188, y: 258 }" stroke="var(--c-velocity)" :stroke-width="3.2" />
      <text x="132" y="246" font-family="KaTeX_Math" font-style="italic" font-size="23" fill="var(--c-velocity-light)">
        v<tspan font-size="15" dy="4">0</tspan>
      </text>
      <g v-if="showForces">
        <CourseArrow :from="{ x: 82, y: 258 }" :to="{ x: 82, y: 326 }" stroke="var(--c-force)" :stroke-width="3.4" />
        <text x="54" y="303" font-family="KaTeX_Math" font-style="italic" font-size="24" fill="var(--c-force)">F</text>
      </g>
      <text x="493" y="260" font-family="KaTeX_Math" font-style="italic" font-size="21" fill="var(--c-text-dim)">a=F/m</text>
    </svg>
  </div>
</template>

<style scoped>
.class-projectile {
  min-width: 0;
}

.class-projectile svg {
  display: block;
  width: 100%;
  height: auto;
}
</style>
