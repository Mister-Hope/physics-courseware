<script setup lang="ts">
/**
 * 第 10 页：纵轴的折断——用锯齿折断线示意纵轴原点附近省略了一段，避免把数据点挤在上方窄带里。
 * 坐标轴交给共享 CoordAxes（与第 13、14 页同一套轴语言）；只定性示意，不标数字，折断线画在 #overlay。
 */
const VIEW_WIDTH = 400;
const VIEW_HEIGHT = 252;
const X_RANGE: [number, number] = [0, 6.4];
const Y_RANGE: [number, number] = [0, 4.4];
/** 锯齿折断线：沿纵轴由下往上两段斜切，半宽 9px，分别离底 16→27px、29→40px */
const BREAK_HALF = 9;
const BREAK_LINES: readonly { readonly from: number; readonly to: number }[] = [
  { from: 16, to: 27 },
  { from: 29, to: 40 },
];
</script>

<template>
  <div class="broken-axis">
    <CoordAxes
      :x-range="X_RANGE"
      :y-range="Y_RANGE"
      :x-axis="{ quantity: 't' }"
      :y-axis="{ quantity: 'v' }"
      :ticks="{ x: [1, 2, 3, 4, 5, 6], y: [1, 2, 3, 4], labels: false }"
      :view="{ width: VIEW_WIDTH, height: VIEW_HEIGHT }"
    >
      <template #overlay="{ x, y, plot, px2user }">
        <!-- 纵轴折断线：两条金色斜切线压在纵轴上，外带柔光 -->
        <g :stroke-width="9 * px2user" stroke="var(--c-accent)" stroke-linecap="round" opacity="0.16">
          <line
            v-for="(segment, index) in BREAK_LINES"
            :key="`glow-${index}`"
            :x1="x(0) - BREAK_HALF * px2user"
            :y1="y(0) - segment.from * px2user"
            :x2="x(0) + BREAK_HALF * px2user"
            :y2="y(0) - segment.to * px2user"
          />
        </g>
        <g :stroke-width="2.8 * px2user" stroke="var(--c-accent)" stroke-linecap="round">
          <line
            v-for="(segment, index) in BREAK_LINES"
            :key="`break-${index}`"
            :x1="x(0) - BREAK_HALF * px2user"
            :y1="y(0) - segment.from * px2user"
            :x2="x(0) + BREAK_HALF * px2user"
            :y2="y(0) - segment.to * px2user"
          />
        </g>
      </template>
    </CoordAxes>
  </div>
</template>

<style scoped>
.broken-axis {
  width: 100%;
  min-width: 0;
  max-width: 400px;
  margin: 0 auto;
}
</style>
