<script setup lang="ts">
/** 第 7 页右下角的摄像头入口：点击后以弹窗展示共享 addon 的 PhoneCam。 只有在带 `#k=` 上课时才注入密码；无密码时整个入口不渲染。 */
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

  cursor: pointer;

  backdrop-filter: blur(10px);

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

  padding: 2rem;

  background: rgb(3 7 18 / 72%);
  backdrop-filter: blur(6px);
}

.phone-cam-dialog {
  position: relative;
  display: flex;
  justify-content: center;

  width: min(92vw, 1180px);
  padding: 1.5rem;
  border: 1px solid rgb(255 255 255 / 14%);
  border-radius: 1.5rem;

  background: rgb(10 15 28 / 96%);
  box-shadow: 0 24px 70px rgb(0 0 0 / 55%);
}

.phone-cam-dialog :deep(.phone-cam) {
  align-items: center;
  width: min(100%, 760px);
}

.phone-cam-dialog :deep(.phone-cam-frame) {
  width: 100%;
}

.phone-cam-close {
  position: absolute;
  top: 0.7rem;
  right: 0.7rem;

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
