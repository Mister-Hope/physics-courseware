<!--
  第 3 页的弹簧振子演示：点 1 把小球拉到右端，点 2 放开后按 x = A cos(2πt/T) 往复振动。
  动画只改 SpringOscillatorSvg 的 x（以振幅为单位），不改变页面尺寸。
-->
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from "vue";

import SpringOscillatorSvg from "./SpringOscillatorSvg.vue";

const { step = 0 } = defineProps<{ step?: number }>();

/** 演示用的周期（秒）；真实简谐运动 x = A cos(2πt/T)，t=0 时在右端 */
const T = 2.2;
const x = ref(0);
const stage = ref<InstanceType<typeof SpringOscillatorSvg> | null>(null);
let frame = 0;
let startTime = 0;

const tick = (now: number): void => {
  if (startTime === 0) startTime = now;
  const stageEl = stage.value?.$el as Element | undefined;
  if (stageEl && stageEl.getClientRects().length > 0 && !document.hidden) {
    const t = (now - startTime) / 1000;
    x.value = Math.cos((2 * Math.PI * t) / T);
  }
  frame = requestAnimationFrame(tick);
};

const stop = (): void => {
  cancelAnimationFrame(frame);
  frame = 0;
  startTime = 0;
};

watch(
  () => step,
  (current) => {
    if (current >= 2) {
      if (frame === 0) {
        x.value = 1;
        frame = requestAnimationFrame(tick);
      }
      return;
    }

    stop();
    x.value = current === 1 ? 1 : 0;
  },
  { immediate: true },
);

onBeforeUnmount(stop);
</script>

<template>
  <SpringOscillatorSvg ref="stage" :x="x" />
</template>
