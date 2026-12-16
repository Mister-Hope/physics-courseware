<script setup lang="ts">
/** 第 7 页右下角的摄像头入口：点击后以近全屏的圆角弹窗展示共享 addon 的 PhoneCam（保留边距，带弹入/弹出动画）。 只有在带 `#k=` 上课时才注入密码；无密码时整个入口不渲染。 */
import { Icon } from "@iconify/vue";
import { inject, ref } from "vue";

import { PHONE_CAM_KEY } from "../../../workspace/shared/utils/phone-cam";

const camKey = inject(PHONE_CAM_KEY, ref(""));
const open = ref(false);
</script>

<template>
  <div v-if="camKey" class="phone-cam-fab-wrap">
    <button
      type="button"
      class="phone-cam-fab"
      aria-label="打开手机摄像头画面"
      @click="open = true"
    >
      <Icon icon="mdi:camera" class="icon-md" />
    </button>

    <Teleport to="body">
      <Transition name="phone-cam" appear>
        <div
          v-if="open"
          class="phone-cam-modal"
          role="dialog"
          aria-modal="true"
          aria-label="手机摄像头画面"
          @click.self="open = false"
        >
          <div class="phone-cam-dialog">
            <button type="button" class="phone-cam-close" aria-label="关闭" @click="open = false">
              <Icon icon="mdi:close" class="icon-md" />
            </button>
            <PhoneCam bare />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.phone-cam-fab-wrap {
  position: absolute;
  right: 0;
  bottom: 0;
  z-index: 30;
}

.phone-cam-fab {
  display: grid;
  place-items: center;

  width: 2.1rem;
  height: 2.1rem;
  padding: 0;
  border: 1px solid rgb(226 168 70 / 42%);
  border-radius: 999px;

  background: rgb(10 15 28 / 78%);
  color: var(--c-accent);
  box-shadow: 0 8px 22px rgb(0 0 0 / 30%);

  backdrop-filter: blur(10px);
  cursor: pointer;

  transition:
    transform 0.2s ease,
    border-color 0.2s ease;
}

.phone-cam-fab:hover {
  border-color: var(--c-accent);
  transform: translateY(-1px);
}

.phone-cam-modal {
  position: fixed;
  inset: 0;
  z-index: 9999;

  display: grid;
  place-items: center;

  padding: clamp(0.75rem, 2.2vh, 1.5rem);

  background: rgb(3 7 18 / 72%);

  backdrop-filter: blur(8px);
}

.phone-cam-dialog {
  position: relative;

  overflow: hidden;

  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border: 1px solid rgb(226 168 70 / 26%);
  border-radius: 1.35rem;

  background: #000;
  box-shadow: 0 30px 90px rgb(0 0 0 / 62%);
}

.phone-cam-dialog :deep(.phone-cam) {
  gap: 0;
  align-items: stretch;

  width: 100%;
  height: 100%;
  min-height: 0;
}

.phone-cam-dialog :deep(.phone-cam-frame) {
  flex: 1 1 auto;

  width: 100%;
  height: 100%;
  min-height: 0;
  aspect-ratio: auto;
  border: 0;
  border-radius: 0;

  background: #000;
  box-shadow: none;
}

/* 拉流页自身可能带 1–2px 的边距：放大 2px 并负向外扩，由外层裁掉 */
.phone-cam-dialog :deep(.phone-cam-frame iframe) {
  width: calc(100% + 4px);
  height: calc(100% + 4px);
  margin: -2px;
}

/* 弹入 / 弹出：遮罩淡入，弹窗从略小并轻微上浮放大到位 */
.phone-cam-enter-active {
  transition: opacity 0.28s ease;
}

.phone-cam-leave-active {
  transition: opacity 0.22s ease;
}

.phone-cam-enter-active .phone-cam-dialog {
  transition:
    opacity 0.24s ease,
    transform 0.36s cubic-bezier(0.16, 1, 0.3, 1);
}

.phone-cam-leave-active .phone-cam-dialog {
  transition:
    opacity 0.2s ease-in,
    transform 0.22s ease-in;
}

.phone-cam-enter-from,
.phone-cam-leave-to {
  opacity: 0;
}

.phone-cam-enter-from .phone-cam-dialog,
.phone-cam-leave-to .phone-cam-dialog {
  opacity: 0;
  transform: scale(0.94) translateY(1rem);
}

.phone-cam-close {
  position: absolute;
  top: max(0.9rem, env(safe-area-inset-top));
  right: max(0.9rem, env(safe-area-inset-right));
  z-index: 2;

  display: grid;
  place-items: center;

  width: 2rem;
  height: 2rem;
  padding: 0;
  border: 1px solid rgb(255 255 255 / 16%);
  border-radius: 999px;

  background: rgb(30 41 59 / 82%);
  color: var(--c-text);

  cursor: pointer;
}
</style>

@media (prefers-reduced-motion: reduce) {
  .phone-cam-enter-active,
  .phone-cam-leave-active,
  .phone-cam-enter-active .phone-cam-dialog,
  .phone-cam-leave-active .phone-cam-dialog {
    transition-duration: 0.01ms;
  }
}
