<template>
  <section v-if="camKey" class="phone-cam">
    <div v-if="!bare" class="phone-cam-bar">
      <button
        type="button"
        class="phone-cam-button"
        :aria-expanded="isOpen"
        aria-controls="phone-cam-frame"
        @click="isOpen = !isOpen"
      >
        {{ isOpen ? "关闭手机画面" : "打开手机画面" }}
      </button>
      <button
        v-if="isOpen"
        type="button"
        class="phone-cam-button phone-cam-button-ghost"
        @click="reloadToken += 1"
      >
        重新连接
      </button>
    </div>
    <div v-if="showFrame" id="phone-cam-frame" class="phone-cam-frame">
      <iframe
        :key="`${viewerUrl}-${reloadToken}`"
        :src="viewerUrl"
        title="手机摄像头实时画面"
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowfullscreen
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, inject, ref } from "vue";

import { PHONE_CAM_KEY, buildViewerUrl } from "../utils/phone-cam";

const {
  streamId = "courseware_cam",
  host = "https://cam.mister-hope.com",
  wss = "",
  stun = "",
  turnUser = "teacher",
  turnHost = "",
  bare = false,
} = defineProps<{
  /** 与手机端书签 `&push=` 一致的流 ID；多机位/多教室时传不同值隔离 */
  streamId?: string;
  /** 自托管 VDO.Ninja 首页 */
  host?: string;
  /** 信令 WebSocket 地址，默认 `wss://<host>/ws` */
  wss?: string;
  /** STUN 地址，默认 `stun:<host>:3478` */
  stun?: string;
  /** Coturn 用户名，默认 `teacher` */
  turnUser?: string;
  /** Coturn 主机名，默认取 `host` 的 hostname */
  turnHost?: string;
  /** 只渲染画面、不渲染开关按钮/工具栏（供课件自己的弹窗内嵌）；仍受 `#k=` 门控 */
  bare?: boolean;
}>();

const camKey = inject(PHONE_CAM_KEY, ref(""));
const isOpen = ref(false);
const reloadToken = ref(0);
const showFrame = computed(() => bare || isOpen.value);

const hostUrl = computed(() => {
  try {
    return new URL(host);
  } catch {
    return new URL("https://cam.mister-hope.com");
  }
});

const resolvedWss = computed(() => wss || `wss://${hostUrl.value.host}/ws`);
const resolvedStun = computed(() => stun || `stun:${hostUrl.value.hostname}:3478`);

const viewerUrl = computed(() =>
  buildViewerUrl({
    host,
    streamId,
    camKey: camKey.value,
    wss: resolvedWss.value,
    stun: resolvedStun.value,
    turnUser,
    ...(turnHost ? { turnHost } : {}),
  }),
);
</script>

<style scoped>
.phone-cam {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: stretch;

  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
}

.phone-cam-bar {
  display: flex;
  flex: 0 0 auto;
  gap: 0.6rem;
  align-items: center;
}

.phone-cam-button {
  padding: 0.55rem 1.35rem;
  border: 1px solid rgb(226 168 70 / 45%);
  border-radius: 999px;

  background: linear-gradient(135deg, #f3c66d, #e2a846);
  color: #0b1120;
  box-shadow: 0 6px 18px rgb(226 168 70 / 22%);

  font: inherit;
  font-weight: 600;
  font-size: 0.95rem;

  cursor: pointer;

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.phone-cam-button:hover {
  box-shadow: 0 8px 22px rgb(226 168 70 / 32%);
  transform: translateY(-1px);
}

.phone-cam-button:active {
  transform: translateY(0);
}

.phone-cam-button-ghost {
  border-color: rgb(148 163 184 / 28%);
  background: rgb(30 41 59 / 78%);
  color: #e2e8f0;
  box-shadow: none;
}

.phone-cam-frame {
  position: relative;

  flex: 1 1 auto;

  overflow: hidden;

  width: 100%;
  height: 100%;
  min-height: 0;
  aspect-ratio: 16 / 9;
  border: 1px solid rgb(148 163 184 / 20%);
  border-radius: 1rem;

  background: #05070d;
  box-shadow: 0 18px 45px rgb(0 0 0 / 35%);
}

.phone-cam-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}
</style>
