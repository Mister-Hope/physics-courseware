<!--
  第 2 页引课 / 小结前回扣：天宫二号绕地球做匀速圆周运动。
  点一下图形，卫星沿轨道平滑转过一小段（42°），速度箭头始终沿切线、长度不变 ——
  用"箭头方向变、长度不变"直观说明线速度大小不变、方向时刻改变。
  show-acc：再画一支沿半径指向地心的加速度箭头（小结前回扣页用）。
  地球用共享的 CelestialEarth 图元（禁手画天体），自带大气辉光。
-->
<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";

const { showAcc = false } = defineProps<{ showAcc?: boolean }>();

const CX = 280;
const CY = 200;
const R = 150; // 轨道半径
const EARTH_R = 96; // 地球半径
const V = 66; // 速度箭头长度（线速度大小不变 → 长度恒定）
const ACC = 48; // 加速度箭头长度（showAcc 时）
const STEP = 42; // 每点一次转过的角度
const SPIN_MS = 420; // 一次旋转的时长
const D2R = Math.PI / 180;

/** 卫星所在方位角（-90°＝正上方） */
const angle = ref(-90);
let raf = 0;

const pos = computed(() => ({
  x: CX + R * Math.cos(angle.value * D2R),
  y: CY + R * Math.sin(angle.value * D2R),
}));

/** 速度沿切线（半径方向再转 90°），长度恒为 V */
const tip = computed(() => {
  const a = angle.value * D2R;

  return {
    x: pos.value.x - V * Math.sin(a),
    y: pos.value.y + V * Math.cos(a),
  };
});

/** 卫星名画在径向外侧：越接近水平方向向外推得越多，免得压住太阳翼 */
const nameLabel = computed(() => {
  const a = angle.value * D2R;
  const nx = Math.cos(a);
  const ny = Math.sin(a);
  const off = 15 + 38 * Math.abs(nx) + 10 * Math.abs(ny);

  return { x: pos.value.x + nx * off, y: pos.value.y + ny * off + 7 };
});

/** V 画在箭头中点、沿半径向内的环形空当里：不压箭头，也让开卫星名与地球 */
const vLabel = computed(() => {
  const a = angle.value * D2R;
  const nx = Math.cos(a);
  const ny = Math.sin(a);

  return {
    x: (pos.value.x + tip.value.x) / 2 - nx * 26,
    y: (pos.value.y + tip.value.y) / 2 - ny * 26 + 6,
  };
});

/** 卫星整体随轨道转向：机体短边朝地球、太阳翼始终沿切线 */
const satelliteTransform = computed(
  () => `translate(${pos.value.x} ${pos.value.y}) rotate(${angle.value + 90})`,
);

/** 加速度沿半径指向圆心：由卫星位置向内收 ACC */
const accTip = computed(() => {
  const a = angle.value * D2R;

  return {
    x: pos.value.x - ACC * Math.cos(a),
    y: pos.value.y - ACC * Math.sin(a),
  };
});

/** 卫星身后最近 46° 的轨道尾迹（随角度实时重算，闭合到当前卫星位置） */
const trailPath = computed(() => {
  const a0 = (angle.value - 46) * D2R;
  const a1 = angle.value * D2R;
  const sx = CX + R * Math.cos(a0);
  const sy = CY + R * Math.sin(a0);
  const ex = CX + R * Math.cos(a1);
  const ey = CY + R * Math.sin(a1);

  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${R} ${R} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
});

/** A 画在箭头中点、沿切线背离 v 的一侧：让开速度箭头与卫星太阳翼 */
const aLabel = computed(() => {
  const a = angle.value * D2R;

  return {
    x: pos.value.x - (ACC / 2) * Math.cos(a) + Math.sin(a) * 17,
    y: pos.value.y - (ACC / 2) * Math.sin(a) - Math.cos(a) * 17,
  };
});

/** 点一下：从当前角度平滑转过 42°，缓出收尾（转到位轻轻停住） */
const spin = (): void => {
  const from = angle.value;
  const to = from + STEP;
  const start = performance.now();

  cancelAnimationFrame(raf);

  const tick = (now: number): void => {
    const t = Math.min(1, (now - start) / SPIN_MS);
    const eased = 1 - (1 - t) ** 3;

    angle.value = from + (to - from) * eased;
    if (t < 1) raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);
};

onUnmounted(() => cancelAnimationFrame(raf));
</script>

<template>
  <svg
    viewBox="0 0 560 400"
    width="100%"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    class="orbit-demo"
    aria-label="天宫二号绕地球做匀速圆周运动：速度方向始终沿切线、大小不变"
    @click="spin"
  >
    <defs>
      <linearGradient id="odPanel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#e0f2fe" />
        <stop offset="45%" stop-color="var(--c-velocity-light)" />
        <stop offset="100%" stop-color="var(--c-velocity)" />
      </linearGradient>
      <linearGradient id="odPanelShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#0b1220" stop-opacity="0.35" />
      </linearGradient>
      <radialGradient id="odBody" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stop-color="#fff7e6" />
        <stop offset="45%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </radialGradient>
      <radialGradient id="odGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.34" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="odEarthHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-velocity)" stop-opacity="0" />
        <stop offset="62%" stop-color="var(--c-velocity)" stop-opacity="0.07" />
        <stop offset="100%" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
    </defs>
    <!-- 地球外圈大气辉光（不遮挡共享地球图元） -->
    <circle :cx="CX" :cy="CY" :r="R - 6" fill="url(#odEarthHalo)" />
    <!-- 轨道：冷蓝柔光底 + 金色虚线主轨 + 卫星身后渐隐尾迹 -->
    <circle
      :cx="CX"
      :cy="CY"
      :r="R"
      fill="none"
      stroke="var(--c-velocity)"
      stroke-width="13"
      opacity="0.09"
    />
    <circle
      :cx="CX"
      :cy="CY"
      :r="R"
      fill="none"
      stroke="var(--c-accent-2)"
      stroke-width="2.8"
      stroke-dasharray="10 9"
      opacity="0.72"
    />
    <path
      :d="trailPath"
      fill="none"
      stroke="var(--c-accent)"
      stroke-width="13"
      opacity="0.1"
      stroke-linecap="round"
    />
    <path
      :d="trailPath"
      fill="none"
      stroke="var(--c-accent-light)"
      stroke-width="4.2"
      opacity="0.42"
      stroke-linecap="round"
    />
    <CelestialEarth :x="CX" :y="CY" :r="EARTH_R" />
    <text
      :x="CX"
      :y="CY + 46"
      text-anchor="middle"
      font-family="KaTeX_Main"
      font-size="21"
      fill="var(--c-velocity-light)"
    >
      地球
    </text>
    <CourseArrow :from="pos" :to="tip" stroke="var(--c-accent)" :stroke-width="3.6" />
    <CourseArrow
      v-if="showAcc"
      :from="pos"
      :to="accTip"
      stroke="var(--c-accent-2)"
      :stroke-width="3.6"
    />
    <g :transform="satelliteTransform">
      <!-- 卫星本体柔光 -->
      <circle cx="0" cy="0" r="30" fill="url(#odGlow)" opacity="0.7" />
      <!-- 太阳翼：金属蓝渐变 + 白色上沿 + 电池片分格 -->
      <polygon
        points="-8,-5.4 -26,-6.6 -26,6.6 -8,5.4"
        fill="url(#odPanel)"
        stroke="var(--c-velocity-light)"
        stroke-width="1.2"
      />
      <polygon
        points="8,-5.4 26,-6.6 26,6.6 8,5.4"
        fill="url(#odPanel)"
        stroke="var(--c-velocity-light)"
        stroke-width="1.2"
      />
      <polygon points="-8,-5.4 -26,-6.6 -26,6.6 -8,5.4" fill="url(#odPanelShade)" />
      <polygon points="8,-5.4 26,-6.6 26,6.6 8,5.4" fill="url(#odPanelShade)" />
      <g stroke="#0b1220" stroke-width="0.9" opacity="0.4">
        <line x1="-17" y1="-6.1" x2="-17" y2="6.1" />
        <line x1="17" y1="-6.1" x2="17" y2="6.1" />
        <line x1="-25" y1="0" x2="-9" y2="0" />
        <line x1="9" y1="0" x2="25" y2="0" />
      </g>
      <!-- 金色舱体：径向渐变 + 白描边 + 高光与天线 -->
      <rect
        x="-9.4"
        y="-7.4"
        width="18.8"
        height="14.8"
        rx="3.4"
        fill="url(#odBody)"
        stroke="#fff3d1"
        stroke-width="0.9"
      />
      <line
        x1="-5.4"
        y1="-4.6"
        x2="5.4"
        y2="-4.6"
        stroke="#ffffff"
        stroke-width="1.2"
        opacity="0.55"
        stroke-linecap="round"
      />
      <circle cx="0" cy="0" r="2.4" fill="#ffffff" opacity="0.5" />
      <line
        x1="0"
        y1="7.4"
        x2="0"
        y2="12.5"
        stroke="var(--c-accent-light)"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <circle cx="0" cy="13.2" r="1.8" fill="var(--c-accent-light)" />
    </g>
    <text
      :x="nameLabel.x"
      :y="nameLabel.y"
      text-anchor="middle"
      font-family="KaTeX_Main"
      font-size="19"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="4"
      paint-order="stroke"
    >
      天宫二号
    </text>
    <text
      :x="vLabel.x"
      :y="vLabel.y"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-accent)"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      v
    </text>
    <text
      v-if="showAcc"
      :x="aLabel.x"
      :y="aLabel.y"
      text-anchor="middle"
      font-family="KaTeX_Math"
      font-style="italic"
      font-size="26"
      fill="var(--c-accent-2)"
      stroke="var(--c-bg-soft)"
      stroke-width="5"
      paint-order="stroke"
    >
      a
    </text>
  </svg>
</template>

<style scoped>
.orbit-demo {
  cursor: pointer;
  user-select: none;
  transition: filter 0.25s ease;
}

.orbit-demo:hover {
  filter: brightness(1.07);
}
</style>
