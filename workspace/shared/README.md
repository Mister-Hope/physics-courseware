# 东北育才 公开课共享 Addon

跨课件复用的公共资源，基于 Slidev 官方 **addon** 机制。所有课件只需在 `slides.md` 的 headmatter 中引用即可自动获得：

- `CourseTopBar` 组件 — 顶栏（封面章节名 ↔ 内页课题名切换动画 + 学校 logo）。**logo 支持 URL 三态**：无参数→东北育才；`?logo=hide`→隐藏；`?logo=<姓名>`→取本机按该姓名存过的自定义图（主页「我要上课」上传时按姓名写入 localStorage），本机没有则隐藏
- `CourseBottomBar` 组件 — 底栏装饰线（无页码）
- `Latex` 组件 — 在 Vue 组件内渲染 KaTeX 公式（`<Latex tex="x_1" />`，`display` prop 切块级）
- `CourseSlider` 组件 — **全库统一的滑块**（原生 `input[type=range]` + `accent-color`，标签 + 滑块 + 读数一行；各课不要再自己写 `::-webkit-slider-thumb` 那套）
- 学科图形组件（同样自动注册、课件里不用 import）：`SpringScale` 弹簧测力计、`CourseArrow` 矢量箭头、`SurfaceHatch` 接触面、`Ruler` 刻度尺、`CoordAxes` / `NumberAxis` / `SimpleAxis` 坐标轴、`ChartLabel` 图注、`BarMagnet` 条形磁体、`Solenoid` 螺线管、`Galvanometer` 灵敏电流计
  - **29 个全局组件的用途与 props 全表**：[`.agents/notes/shared-components.md`](../../.agents/notes/shared-components.md)
  - 三个大组件各有专篇：[坐标轴](../../.agents/notes/coordinate-axes.md)、[弹簧测力计](../../.agents/notes/spring-scale.md)、[手部 `GripHand`](../../.agents/notes/grip-hand.md)
- `base-flex` 布局（`layouts/base-flex.vue`）— 通用页面外壳：flex 列 + 收紧内边距；撑满整页的正文（`.page-grow`）依赖它
- `course-cover` 布局（`layouts/course-cover.vue`）— 封面专用：`chapter-no` / `chapter` / `lesson` / `subtitle` / `classroom` / `teacher`（默认张伯望），课题名取本页 `title`，装饰 SVG 走默认插槽；底部固定一行 14px 的「原创：东北育才学校 张伯望」（各课件不要再手写封面 HTML）。**「授课教师」行可用 URL 覆盖**：`?teacher=<姓名>`（主页「我要上课」生成；Slidev 翻页原样保留 query，整节课有效）
- 通用设计系统 `common.css` — 玻璃态卡片、聊天气泡、动效、封面样式等
- 通用版式原子 `layout.css` — `.page-grow` / `.stack` / `.half-grid` / `.three-col` / `.divider-l` / `.ask` / `.key` / `.mini-title` / `.mini-note` 等
- `logo.png` — 学校 logo（组件内自动引入）
- `utils/lesson-params.ts` — 授课参数解析（`?teacher` / `?logo` 三态与本地存储 key 约定，顶栏与封面共用；**key 约定与主页端一致：`courseware.logo:<姓名>`**）
- 校徽 favicon（`setup/main.ts` 运行时挂载）— 替换 Slidev 默认的 jsdelivr 图标，dev / build 与任意 `--base` 子路径都生效
- `PhoneCam` 组件 — 公开课手机实拍：带 `#k=` 打开时显示「打开手机画面」按钮，点击后才挂 VDO.Ninja iframe；无 `#k=` 时组件完全不渲染。密码在 `setup/main.ts` 首屏阶段截获并擦除，经 `provide/inject` 下发，刷新由 `sessionStorage` 兜底
- `utils/phone-cam.ts` — 手机实拍密码解析 / 地址擦除 / VDO.Ninja 拉流 URL 拼装（`PhoneCam` 与 setup 共用）

> ⚠️ **命名注意**：组件刻意命名为 `CourseTopBar` / `CourseBottomBar` 而非 `GlobalTop` / `GlobalBottom`。后者是 Slidev 保留的全局层组件名，重名会导致循环引用栈溢出。

## 使用方式

在课件的 `slides.md` headmatter 中添加：

```yaml
---
addons:
  - ../workspace/shared
---
```

> ⚠️ addon 相对路径的基准是 `courses/`（课件目录的**父目录**，Slidev 的 userRoot 解析行为），所以从 `courses/<slug>/` 引用要写 `../workspace/shared`，而不是 `../../workspace/shared`。

顶底栏由 addon 根目录的 `global-top.vue` / `global-bottom.vue` **自动全局挂载**，单课目录下无需再建同名文件；`CourseTopBar` 会自动读 `slides.md` headmatter 的 `chapter` / `title`：

```vue
<!-- 仅某门课确需特殊定制时才在 courses/<slug>/ 下放一个同名文件 -->
<template>
  <CourseTopBar chapter="第十章 静电场" section="电容器的电容" />
</template>
```

`CourseTopBar` 的 `chapter` / `section` 都可省略（缺省读 headmatter）：

| prop      | 说明                        | 示例          |
| --------- | --------------------------- | ------------- |
| `chapter` | 封面（第 1 页）显示的章节名 | 第十章 静电场 |
| `section` | 内页显示的课题名            | 电容器的电容  |

可选 prop：`logoAlt`（默认 `东北育才学校`）。`CourseBottomBar` 无 props。

### URL 授课参数（主页「我要上课」生成，见 `utils/lesson-params.ts`）

| 参数        | 作用                                     | 取值                                                                  |
| ----------- | ---------------------------------------- | --------------------------------------------------------------------- |
| `?teacher=` | 封面「授课教师」行（优先于 frontmatter） | 姓名，如 `张三` （自动 URL 编码）                                     |
| `?logo=`    | 顶栏校徽三态                             | 缺省→东北育才；`hide`→隐藏；`<姓名>`→本机该姓名的自定义图，没有则隐藏 |

`course-cover` 每页可传 `teacher` prop（默认张伯望），URL 参数优先。

### 手机实拍 `PhoneCam`

在需要手机画面的那一页写一行即可（组件自动全局注册，不用 import）：

```md
<PhoneCam />
```

打开课件时在地址后加 `#k=<密码>`；addon 会在首屏挂载前截获并擦除它，再通过 `provide/inject` 交给组件。没有 `#k=`（且当前标签页 sessionStorage 里也没有）时组件完全不渲染，普通访客无感知。

可选 props：`stream-id`（默认 `courseware_cam`，与手机书签 `&push=` 一致）、`host`（默认 `https://cam.mister-hope.com`）、`wss` / `stun`（默认由 `host` 推导）、`turn-user`（默认 `teacher`）、`turn-host`（默认取 `host` 的 hostname）、`bare`（默认 `false`；只渲染画面、不渲染开关按钮与工具栏，供课件自己的弹窗内嵌，仍受 `#k=` 门控）。

尺寸由父容器决定：组件默认 `width: 100%; height: 100%` 撑满所在容器（父容器给半屏就占半屏，给全屏就全屏）；非 `bare` 模式下画面区在父容器未限定高度时保持 16:9。弹窗用法见本仓 `courses/o2-3.3-transformer-openclass/components/PhoneCamModal.vue`（近全屏圆角弹窗、留边距、带弹入/弹出动画；iframe 四边外扩 2px 裁掉拉流页的细白边）。

部署（宝塔 + 宿主机 Node 信令 + Coturn）、手机书签、128 套课件的接入与验收步骤见 [`deploy/phone-cam/README.md`](../../deploy/phone-cam/README.md)。

## 目录结构

```
workspace/shared/
  package.json           # addon 声明（slidev-addon-courseware）
  components/
    PhoneCam.vue         # 手机实拍（#k= 门控 + VDO.Ninja iframe）
    CourseTopBar.vue     # 顶栏组件
    CourseBottomBar.vue  # 底栏组件
    Latex.vue            # 组件内 KaTeX 公式渲染（依赖 katex，已在 addon 声明）
    ChartLabel.vue       # 图内标注（HTML 覆盖层，能渲染真 KaTeX）
    CoordAxes.vue / NumberAxis.vue / SimpleAxis.vue   # 坐标图三件套
    CourseArrow.vue      # 矢量箭头（自动 marker + 回退线段）
    SurfaceHatch.vue     # 接触面 + 斜线阴影
    Ruler.vue            # 刻度尺
    SpringScale.vue      # 弹簧测力计
    GripHand.vue         # 手捏住拉环 / 细绳往外拉
    label-text.ts        # ChartLabel / CoordAxes 共用的标注文字拼装
  layouts/
    base-flex.vue        # 通用页面外壳（layout: base-flex）
  utils/
    lesson-params.ts     # 授课参数解析（?teacher / ?logo 三态 + 本机 logo 存储 key 约定）
    phone-cam.ts         # #k= 截获 / 地址擦除 / VDO.Ninja 拉流 URL 拼装
  setup/
    main.ts              # 客户端 setup：校徽 favicon + 手机实拍密码截获（Slidev 自动加载）
    comp-block.ts        # `comp` 代码块解析
    transformers.ts      # `comp` 代码块 → 组件标签
  styles/
    index.css            # addon 样式入口（自动注入）
    common.css           # 通用设计系统
    layout.css           # 通用版式原子（.page-grow / .stack / .key / …）
  assets/
    logo.png             # 学校 logo（顶栏 / 封面用）
    favicon.png          # 校徽 favicon：192×192、透明底，只含方形校徽几何体（不含中英文校名）
```

## 注意事项

- addon 的 `components/` 会自动注册为全局组件，`layouts/` 会自动注册为可用 layout（`layout: base-flex`），`styles/` 会自动注入全局样式
- 课件自己的 `style.css` 会在 addon 样式之后加载，可覆盖通用样式
- 通用版式原子的**密度**用两个变量控制：`--page-gap`（`.page-grow` 行间距，默认 `1.05rem`）、`--stack-gap`（`.stack` 行间距，默认 `0.95rem`）；个别课件按内容密度在自己的 `:root` 里覆盖
- 新课件无需复制任何组件或图片，直接引用 addon 即可
