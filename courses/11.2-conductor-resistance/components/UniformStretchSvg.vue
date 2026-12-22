<script setup lang="ts">
/**
 * 第 12 页：一根均匀电阻丝拉长 n 倍（体积不变）的几何示意。
 * step ≥ 1 出现拉长后的细丝；标注 l→nl、S→S/n，与页面上的 R'=n²R 推导对应。
 */
const { step = 0 } = defineProps<{ step?: number }>();
</script>

<template>
  <div class="figure">
    <svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="均匀电阻丝拉长后长度变为 n 倍、横截面积变为 1/n 的示意">
      <defs>
        <linearGradient id="stretch-wire" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.75" />
          <stop offset="0.5" stop-color="var(--c-accent-2)" stop-opacity="0.22" />
          <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.55" />
        </linearGradient>
        <linearGradient id="stretch-wire-thin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.85" />
          <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.22" />
          <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.62" />
        </linearGradient>
      </defs>

      <!-- 拉长前：粗而短 -->
      <g>
        <rect x="58" y="66" width="196" height="48" rx="5" fill="url(#stretch-wire)" stroke="var(--c-accent-2)" stroke-width="1.8" />
        <path d="M 58 66 v 48 M 254 66 v 48" stroke="var(--c-text-dim)" stroke-width="1.4" stroke-dasharray="4 3" />
        <text x="156" y="126" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">l</text>
        <text x="38" y="97" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">S</text>
        <path d="M 48 84 v -8 h 9 M 48 96 v 8 h 9" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" />
        <text x="156" y="42" text-anchor="middle" font-size="15" fill="var(--c-text-dim)">均匀电阻丝（材料一定）</text>
      </g>

      <!-- 拉长后：细而长 -->
      <g v-if="step >= 1">
        <CourseArrow :from="{ x: 282, y: 90 }" :to="{ x: 342, y: 90 }" stroke="var(--c-accent)" :stroke-width="2.4" :head-size="8" />
        <rect x="366" y="79" width="368" height="22" rx="4" fill="url(#stretch-wire-thin)" stroke="var(--c-accent)" stroke-width="1.8" />
        <text x="550" y="126" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">nl</text>
        <text x="712" y="126" text-anchor="middle" font-family="KaTeX_Math" font-style="italic" font-size="19" fill="var(--c-text)">S/n</text>
        <path d="M 744 83 v -7 h 8 M 744 97 v 7 h 8" fill="none" stroke="var(--c-text-dim)" stroke-width="1.4" />
        <text x="550" y="42" text-anchor="middle" font-size="15" fill="var(--c-accent)">拉长 n 倍 · 体积不变</text>
      </g>
    </svg>
  </div>
</template>

<style scoped>
.figure {
  display: flex;
  justify-content: center;
  min-width: 0;
}

svg {
  display: block;
  width: min(100%, 620px);
  height: auto;
}
</style>
