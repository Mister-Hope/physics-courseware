import type { App, InjectionKey, Ref } from "vue";
import { ref } from "vue";

/** 手机摄像头密码在 Vue 依赖注入里的 key */
export const PHONE_CAM_KEY = Symbol.for("courseware.phone-cam-key") as InjectionKey<Ref<string>>;

/** SessionStorage 的 key：只用于刷新兜底，关闭标签页即销毁 */
export const PHONE_CAM_STORAGE_KEY = "courseware.phone-cam-key";

/** Slidev 路由器中本模块用到的最小接口，避免新增 vue-router 直接依赖 */
export interface PhoneCamRouter {
  isReady: () => Promise<unknown>;
}

/** 从整段 URL 里找 `#k=` / `?k=` / `&k=`（hash 路由下也能命中） */
const KEY_PATTERN = /(?:^|[#&?])k=(?<key>[^&#]*)/u;

/**
 * 解码 URL 参数；密码里出现非法百分号编码时保持原样，不让整个启动流程崩掉。
 *
 * @param value - 原始 URL 参数值
 * @returns 解码后的值
 */
const safeDecode = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

/**
 * 从 URL 中提取 `k` 参数。
 *
 * 只认 `#k=`、`?k=`、`&k=` 三种写法，避免把路径里恰好出现的 `k=` 误当成密码。
 *
 * @param rawUrl - 完整 URL
 * @returns 密码；没有 `k` 参数时返回 null
 */
export const extractCamKey = (rawUrl: string): string | null => {
  const matched = KEY_PATTERN.exec(rawUrl);

  if (!matched) return null;

  return safeDecode(matched.groups?.key ?? "");
};

/**
 * 去掉 query 里的 `k`，其余参数保持原始顺序与编码。
 *
 * @param query - 不含 `?` 的 query 字符串
 * @returns 去掉 `k` 之后的 query
 */
const withoutKeyParam = (query: string): string =>
  query
    .split("&")
    .filter((part) => part !== "" && part !== "k" && !part.startsWith("k="))
    .join("&");

/**
 * 擦除 URL 里的密码，返回可直接交给 `history.replaceState` 的同源路径。
 *
 * - 支持 `?k=`、`#k=`、`#/route?k=` 三种位置；
 * - 只删 `k`，保留其余 query / hash（包括 Vue Router 的 `#/3?clicks=1`）；
 * - 不碰 origin，调用方用 `history.state` 作为第一个参数即可保留路由状态。
 *
 * @param rawUrl - 完整 URL
 * @returns 擦除密码后的同源路径
 */
export const stripCamKey = (rawUrl: string): string => {
  const url = new URL(rawUrl);
  let changed = false;

  const search = url.search.slice(1);
  const cleanedSearch = withoutKeyParam(search);

  if (cleanedSearch !== search) {
    url.search = cleanedSearch;
    changed = true;
  }

  const hash = url.hash.slice(1);

  if (hash) {
    const queryIndex = hash.indexOf("?");
    const isHashRoute = hash.startsWith("/");
    let hashPath = "";
    let hashQuery = "";

    if (queryIndex === -1) {
      if (isHashRoute) hashPath = hash;
      else hashQuery = hash;
    } else {
      hashPath = hash.slice(0, queryIndex);
      hashQuery = hash.slice(queryIndex + 1);
    }

    const cleanedHashQuery = withoutKeyParam(hashQuery);

    if (cleanedHashQuery !== hashQuery) {
      const nextHash = hashPath
        ? `${hashPath}${cleanedHashQuery ? `?${cleanedHashQuery}` : ""}`
        : cleanedHashQuery;

      url.hash = nextHash;
      changed = true;
    }
  }

  return changed ? `${url.pathname}${url.search}${url.hash}` : rawUrl;
};

/** 首次路由导航结束后再擦一次：Vue Router 启动时会把带 `#k=` 的旧地址写回 */
const cleanPhoneCamHash = (): void => {
  if (globalThis.window == null) return;

  globalThis.window.history.replaceState(
    globalThis.window.history.state,
    "",
    stripCamKey(globalThis.window.location.href),
  );
};

/**
 * 在应用启动、第 1 页挂载前截获密码并擦除地址栏。
 *
 * 顺序很重要：先读 URL，再 `replaceState`，最后 provide。密码只在内存 / 当前标签页的 sessionStorage 里，刷新能续上，关掉标签页就没了。
 *
 * @param app - Slidev 客户端应用实例
 * @param router - Slidev 客户端路由器
 * @returns 无
 */
export const setupPhoneCam = (app: App, router: PhoneCamRouter): void => {
  if (globalThis.window == null) return;

  const currentUrl = globalThis.window.location.href;
  const urlKey = extractCamKey(currentUrl);

  if (urlKey != null) {
    globalThis.window.history.replaceState(
      globalThis.window.history.state,
      "",
      stripCamKey(currentUrl),
    );

    try {
      if (urlKey) globalThis.window.sessionStorage.setItem(PHONE_CAM_STORAGE_KEY, urlKey);
      else globalThis.window.sessionStorage.removeItem(PHONE_CAM_STORAGE_KEY);
    } catch {
      // 无痕模式或存储被禁用时忽略：内存里的 key 仍然可用
    }
  }

  let camKey = urlKey ?? "";

  if (!camKey) {
    try {
      camKey = globalThis.window.sessionStorage.getItem(PHONE_CAM_STORAGE_KEY) ?? "";
    } catch {
      camKey = "";
    }
  }

  app.provide(PHONE_CAM_KEY, ref(camKey));

  // Vue Router 在 app.use(router) 时就带着旧 hash 启动了首次导航，
  // 仅靠上面的 replaceState 会被随后的 history.replace 覆盖，因此等导航落定后再清一次。
  void router.isReady().then(cleanPhoneCamHash);
};

export interface ViewerUrlOptions {
  /** 自托管 VDO.Ninja 首页，如 `https://cam.example.com` */
  host: string;
  /** 与手机端 `&push=` 一致的流 ID */
  streamId: string;
  /** 同时充当 VDO.Ninja 流密码与 Coturn 密码 */
  camKey: string;
  /** 信令地址，默认 `<host>/ws` */
  wss?: string;
  /** STUN 地址，默认 `stun:<host>:3478` */
  stun?: string;
  /** Coturn 用户名，默认 `teacher` */
  turnUser?: string;
  /** Coturn 地址里的主机名，默认取 `host` 的 hostname */
  turnHost?: string;
}

/**
 * 拼拉流 iframe 的 URL。
 *
 * TURN 凭据和 `p` 都放在 `#` 后面：VDO.Ninja 会从 fragment 读取，但浏览器不会把它们 发给服务器，所以 nginx 访问日志里不会出现密码。不要加
 * `&relay`，让浏览器按 HOST → SRFLX → TURN 的顺序自己选。
 *
 * @param options - 拉流地址参数
 * @returns 可直接作为 iframe `src` 的 URL
 */
export const buildViewerUrl = (options: ViewerUrlOptions): string => {
  const { host, streamId, camKey, wss, stun, turnUser = "teacher", turnHost } = options;
  const url = new URL(host);
  const hostname = turnHost ?? url.hostname;
  const params = url.searchParams;

  params.set("view", streamId);
  if (wss) params.set("wss", wss);
  if (stun) params.set("stun", stun);

  const search = params.toString();
  const flags = "cleanoutput&noaudio&transparent";
  const turn = `${turnUser};${camKey};turn:${hostname}:3478`;

  url.search = search ? `${search}&${flags}` : flags;
  url.hash = camKey ? `turn=${encodeURIComponent(turn)}&p=${encodeURIComponent(camKey)}` : "";

  return url.toString();
};
