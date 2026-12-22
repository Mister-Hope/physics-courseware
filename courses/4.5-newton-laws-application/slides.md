---
theme: default
title: "牛顿运动定律的应用"
titleTemplate: '%s'
highlighter: shiki
transition: fade
mdc: true
layout: course-cover
colorSchema: dark
clickAnimation: card
addons:
  - ../workspace/shared
fonts:
  sans: Nunito Sans
  mono: Fira Code
  provider: none
# 页面外壳用共享 addon 的 base-flex 布局（flex 列；正文 .page-grow 靠它撑满）
defaults:
  layout: base-flex
  transition: fade
chapter-no: "4.5"
chapter: 第四章 运动和力的关系
---

<CoverDecorationSvg />

---
layout: base-flex
clicks: 3
---

<div class="page-grow">
<div class="ask ask-lead">列车进站时，怎样才能准确停在站台上标注的车门位置？</div>

<div class="stack" v-click="1">
<div>要让列车在<b>规定的距离内</b>刚好停下，车载系统先得算出这段减速的加速度是多少。</div>
<div v-click="2">而这段加速度由制动力决定。</div>
</div>

<div class="tip-hint" v-click="3">把运动情况和受力情况连起来，正是牛顿第二定律要解决的问题。</div>
</div>

---
layout: base-flex
clicks: 3
---

# 解题的两条路径

<div class="page-grow">
<div class="ask">已知受力求运动、已知运动求力，分别走这条链上的哪一段？</div>

<BridgeChain :step="$clicks" />

<div class="tip-hint" v-click="3">两条路都要先求<b>加速度</b>：求运动要先求 <Latex tex="a" />，求力也要先求 <Latex tex="a" />。</div>
</div>

---
layout: base-flex
---

# 两类问题的解题步骤

<div class="page-grow">
<div class="half-grid">
<div class="stack">
<div class="mini-title"><mdi-arrow-right /> 从受力求运动</div>
<div>① 选定研究对象，做受力分析</div>
<div>② 求合力：定正方向，正交分解</div>
<div>③ 由 <Latex tex="F = ma" /> 求出加速度 <Latex tex="a" /></div>
<div>④ 用运动学公式求 <Latex tex="v" />、<Latex tex="x" />、<Latex tex="t" /></div>
</div>
<div class="stack divider-l">
<div class="mini-title"><mdi-arrow-left /> 从运动求受力</div>
<div>① 选定研究对象，分析它的运动</div>
<div>② 用运动学公式求出加速度 <Latex tex="a" /></div>
<div>③ 做受力分析：定正方向，正交分解</div>
<div>④ 由 <Latex tex="F = ma" /> 求出未知力</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 2
---

# 整体法与隔离法

<div class="page-grow">
<div class="ask">什么时候能把几个物体当成一个整体？什么时候必须把它们拆开？</div>

<div class="case-grid" v-click="1">
<div class="case-item">
<div class="case-name text-lg"><mdi-select-group class="mr-1 align-middle" />整体法</div>
<div>系统内各物体的<b>加速度相同</b>（大小、方向都相同）时，把系统当成一个物体列 <Latex tex="F_{\text{合}} = ma" />。</div>
<div class="mini-note">方程里只有外力，不出现物体间的内力</div>
</div>
<div class="case-item">
<div class="case-name text-lg"><mdi-call-split class="mr-1 align-middle" />隔离法</div>
<div>要求物体之间的作用力，或各物体<b>加速度不同</b>（大小不同，或方向不同）时，逐个拆开列方程。</div>
<div class="mini-note">内力这时才出现在方程里</div>
</div>
</div>

<div class="tip-hint" v-click="2">先用整体法求出共同的加速度，再隔离求出内力，是最省力的顺序；加速度方向不同时，只能隔离。</div>
</div>

---
layout: base-flex
clicks: 4
title: '例题一：跨过定滑轮的连接体'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><PulleyConnectedSvg :show-forces="$clicks >= 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例一</b>　定滑轮跨着轻绳，两端分别挂质量 <Latex tex="m" /> 和 <Latex tex="3m" /> 的物块。绳不可伸长、与滑轮无摩擦，求两物块的加速度和绳的张力。</div>
<div v-click="1">绳不可伸长，两物块的加速度<b>大小相同、方向相反</b>（<Latex tex="3m" /> 向下、<Latex tex="m" /> 向上）：不同向，只能隔离。</div>
<div v-click="2">绳上张力处处相等，设为 <Latex tex="F_T" />。隔离 <Latex tex="3m" />：<Latex tex="3mg - F_T = 3ma" />；隔离 <Latex tex="m" />：<Latex tex="F_T - mg = ma" />。</div>
<div v-click="3">两式联立解得 <Latex tex="a = \frac{g}{2}" />，<Latex tex="F_T = \frac{3}{2}mg" />。</div>
<div class="tip-hint" v-click="4">先看加速度方向决定用整体还是隔离；绳的张力，就是把两边连起来的那个量。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 2
title: '例题二：剪断最上端的绳'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><CutThreeBallSvg :step="$clicks" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例二</b>　绳系甲（<Latex tex="2m" />），甲下用绳系乙（<Latex tex="2m" />），乙下用弹簧系丙（<Latex tex="m" />），系统静止。剪断最上端绳的瞬间，三个球的加速度各是多大？</div>
<div v-click="1">弹簧的形变来不及改变，弹力仍是 <Latex tex="mg" />：向上拉丙、向下拉甲。丙的合外力为零，<Latex tex="a_{\text{丙}} = 0" />。</div>
<div v-click="2">绳的张力可以突变 —— 那甲、乙之间那根绳，此刻还绷得紧吗？</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 3
title: '例题二：剪断最上端的绳'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><CutThreeBallSvg :step="$clicks >= 1 ? 3 : 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask">假设甲、乙之间的绳仍然绷紧，它们一起向下加速，加速度设为 <Latex tex="a" />。</div>
<div v-click="1">对甲、乙整体：<Latex tex="4mg + mg = 4ma" />，得 <Latex tex="a = \frac{5}{4}g = 1.25g" />，方向向下。</div>
<div v-click="2">回验假设：对乙列式 <Latex tex="2mg + F_T = 2m \cdot \frac{5}{4}g" />，得 <Latex tex="F_T = 0.5mg > 0" /> —— 绳确实绷紧。</div>
<div class="tip-hint" v-click="3">先分清哪些力会突变、哪些不突变，再逐个列 <Latex tex="F = ma" />；算完还要回头检验自己设的"绳还绷着"。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '例题三：小车里的单摆'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><CartPendulumSvg :show-forces="$clicks >= 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例三</b>　小车上固定倒 L 形支架，顶端用轻绳悬挂小球。车沿水平方向运动时，悬线偏离竖直方向，偏角为 <Latex tex="\theta" />。求小车的加速度，并判断它的运动。</div>
<div v-click="1">小球只受重力 <Latex tex="mg" /> 与沿绳的拉力 <Latex tex="F_T" />；它的加速度沿水平方向，所以合力水平向左。</div>
<div v-click="2">竖直方向 <Latex tex="F_T\cos\theta = mg" />，水平方向 <Latex tex="F_T\sin\theta = ma" />，两式相除得 <Latex tex="a = g\tan\theta" />。</div>
<div v-click="3">合力向左 ⇒ 小车可能向左匀加速，也可能向右匀减速（刹车）。</div>
<div class="tip-hint" v-click="4">合力方向就是加速度方向：由它定方向，再由偏角 <Latex tex="\theta" /> 读出加速度的大小。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '临界态：恰好开始相对滑动'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><BoardBlockSvg :show-forces="$clicks >= 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　光滑水平面上放一块长木板 <Latex tex="M" />，板上放物块 <Latex tex="m" />，两者间的最大静摩擦力为 <Latex tex="F_{\max}" />。水平恒力 <Latex tex="F" /> 拉木板，<Latex tex="F" /> 多大时物块恰好开始相对滑动？</div>
<div v-click="1">一起加速时，物块靠静摩擦力获得加速度：<Latex tex="a = \frac{F}{M + m}" />，需要的静摩擦力 <Latex tex="F_f = ma" />。</div>
<div v-click="2">静摩擦力有上限 <Latex tex="F_f \le F_{\max}" />，物块的加速度最大只能到 <Latex tex="a_{\max} = \frac{F_{\max}}{m}" />。</div>
<div v-click="3">令 <Latex tex="a = a_{\max}" />，得 <Latex tex="F = \frac{(M + m)F_{\max}}{m}" />。超过这个值，物块就跟不上木板。</div>
<div class="tip-hint" v-click="4">"恰好"意味着某个力到了极值：先找<b>谁的加速度有上限</b>、上限由哪个力决定。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '临界态：恰好脱离斜面'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><WedgeStringSvg :show-forces="$clicks >= 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　倾角 <Latex tex="\theta = 53^\circ" /> 的光滑斜面体放在水平面上，物块 <Latex tex="m" /> 用平行于斜面的轻绳拴在顶端。斜面体向右以加速度 <Latex tex="a" /> 运动，<Latex tex="a" /> 多大时物块恰好离开斜面？</div>
<div v-click="1">"恰好离开"：支持力 <Latex tex="F_N = 0" />。物块只受重力 <Latex tex="mg" /> 和绳的拉力 <Latex tex="F_T" />。</div>
<div v-click="2">它的加速度沿水平方向，把两个力正交分解：<Latex tex="F_T\sin\theta = mg" />，<Latex tex="F_T\cos\theta = ma" />。</div>
<div v-click="3">两式相除：<Latex tex="a = g\cot\theta = 10 \times \frac{3}{4} = 7.5\ \text{m/s}^2" />。</div>
<div class="tip-hint" v-click="4">一般情形 <Latex tex="F_N = mg\cos\theta - ma\sin\theta" />：<Latex tex="a" /> 越大，<Latex tex="F_N" /> 越小，减到零就恰好脱离。</div>
</div>
</div>
</div>

---
layout: base-flex
---

# 课堂小结

<div class="page-grow">
<div class="stack">
<div class="summary-line"><mdi-swap-horizontal class="text-lg inline-block align-middle mr-1" /><b>两条路</b>——受力 ⇌ <Latex tex="a" /> ⇌ 运动：一段用 <Latex tex="F = ma" />，一段用运动学公式，中间站都是加速度。</div>
<div class="summary-line"><mdi-select-group class="text-lg inline-block align-middle mr-1" /><b>整体法与隔离法</b>——加速度相同的系统用整体法；求内力、或加速度方向不同时用隔离法。</div>
<div class="summary-line"><mdi-clock-outline class="text-lg inline-block align-middle mr-1" /><b>瞬时性</b>——弹簧（弹性形变）的弹力不突变，绳、杆、接触面的弹力可以突变。</div>
<div class="summary-line"><mdi-alert-circle-outline class="text-lg inline-block align-middle mr-1" /><b>临界态</b>——"恰好"意味着某个力达到了极值，把它翻译成加速度的边界。</div>
</div>

<div class="tip-hint">先看清已知的是受力还是运动，再顺着那条路走到 <Latex tex="a" />。</div>
</div>

---
layout: course-cover
chapter-no: "4.5"
chapter: 第四章 运动和力的关系
lesson: 第二课时
title: "牛顿运动定律的应用"
subtitle: 传送带、滑块—木板与动力学图像
---

<CoverDecorationSvg />

---
layout: base-flex
clicks: 3
title: '水平传送带'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><BeltHorizontalSvg :show-forces="$clicks >= 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask">物块轻轻放在向右匀速转动的传送带上，它会一直加速吗？</div>
<div v-click="1">刚放上时物块速度小于带速，相对带向左滑，滑动摩擦力向右：<Latex tex="a = \frac{\mu mg}{m} = \mu g" />。</div>
<div v-click="2">物块加速到与带同速 <Latex tex="v_0" /> 时，相对带不再滑动，摩擦力消失，二者一起匀速。</div>
<div class="tip-hint" v-click="3">先匀加速、后匀速。共速是分界点，之后是否还受摩擦力，看是否还有相对滑动。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '水平传送带：算一算'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><BeltHorizontalSvg :show-length="true" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　水平传送带长 <Latex tex="L = 6\ \text{m}" />，以 <Latex tex="v_0 = 4\ \text{m/s}" /> 向右匀速运行。物块从 <Latex tex="A" /> 端轻放，与带间的动摩擦因数 <Latex tex="\mu = 0.2" />，取 <Latex tex="g = 10\ \text{m/s}^2" />。求物块从 <Latex tex="A" /> 到 <Latex tex="B" /> 的时间。</div>
<div v-click="1">加速阶段：<Latex tex="a = \mu g = 2\ \text{m/s}^2" />，<Latex tex="t_1 = \frac{v_0}{a} = 2\ \text{s}" />，<Latex tex="x_1 = \frac{v_0^2}{2a} = 4\ \text{m} < L" />——能加速到与带同速。</div>
<div v-click="2">剩下的 <Latex tex="6 - 4 = 2\ \text{m}" /> 匀速：<Latex tex="t_2 = \frac{2}{4} = 0.5\ \text{s}" />。</div>
<div v-click="3">总时间 <Latex tex="t = t_1 + t_2 = 2.5\ \text{s}" />。</div>
<div class="tip-hint" v-click="4">先判断能否共速，再分段算。若带长只有 <Latex tex="3\ \text{m}" />，物块全程加速，<Latex tex="t = \sqrt{\frac{2L}{a}} \approx 1.73\ \text{s}" />。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '倾斜传送带'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><BeltInclineSvg /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　传送带与水平面成 <Latex tex="\theta = 30^\circ" />，以 <Latex tex="v_0 = 5\ \text{m/s}" /> 沿斜面向上匀速运行。物块轻放在底端，<Latex tex="\mu = \frac{\sqrt{3}}{2}" />，<Latex tex="g = 10\ \text{m/s}^2" />，带足够长。物块怎样运动？</div>
<div v-click="1">放上后物块相对带向下滑，摩擦力沿斜面向上：<Latex tex="a_1 = g(\mu\cos\theta - \sin\theta) = 2.5\ \text{m/s}^2" />。</div>
<div v-click="2">加速到 <Latex tex="v_0" />：<Latex tex="t_1 = \frac{v_0}{a_1} = 2\ \text{s}" />，<Latex tex="x_1 = \frac{v_0^2}{2a_1} = 5\ \text{m}" />。</div>
<div v-click="3">共速后 <Latex tex="mg\sin\theta = 5m" />，<Latex tex="\mu mg\cos\theta = 7.5m" />：最大静摩擦足以平衡重力沿斜面的分量，物块随带匀速。</div>
<div class="tip-hint" v-click="4">若 <Latex tex="\mu < \tan\theta" />，传送带带不动它——物块会沿斜面加速下滑。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '滑块—木板模型'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><BlockBoardSvg :show-forces="$clicks >= 1" /></div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　光滑水平面上放长木板 <Latex tex="M = 2\ \text{kg}" />，物块 <Latex tex="m = 1\ \text{kg}" /> 以 <Latex tex="v_0 = 6\ \text{m/s}" /> 从木板左端滑上。两者间 <Latex tex="\mu = 0.2" />，<Latex tex="g = 10\ \text{m/s}^2" />，木板足够长。物块会滑出木板吗？</div>
<div v-click="1">物块减速：<Latex tex="a_1 = \mu g = 2\ \text{m/s}^2" />；木板加速：<Latex tex="a_2 = \frac{\mu mg}{M} = 1\ \text{m/s}^2" />。</div>
<div v-click="2">共速时 <Latex tex="6 - 2t = t" />，得 <Latex tex="t = 2\ \text{s}" />，<Latex tex="v_{\text{共}} = 2\ \text{m/s}" />。</div>
<div v-click="3">相对位移 <Latex tex="\Delta x = \frac{6 + 2}{2}\times 2 - \frac{2}{2}\times 2 = 6\ \text{m}" />。</div>
<div v-click="4">共速后不再相对滑动，二者一起以 <Latex tex="2\ \text{m/s}" /> 匀速。木板至少长 <Latex tex="6\ \text{m}" />。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '滑块—木板的 v-t 图'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell"><SlipBoardVt :step="$clicks" /></div>
<div class="stack divider-l solution-stack">
<div class="ask">两条 <Latex tex="v\text{-}t" /> 图线围成的面积表示什么？</div>
<div v-click="1">物块：<Latex tex="6 \to 2\ \text{m/s}" /> 匀减速；<br>木板：<Latex tex="0 \to 2\ \text{m/s}" /> 匀加速。</div>
<div v-click="2">交点：<Latex tex="t = 2\ \text{s}" /> 时二者共速 <Latex tex="2\ \text{m/s}" />。</div>
<div v-click="3">两条线之间的面积 = 相对位移<br><Latex tex="\Delta x = \frac{1}{2}\times 6\times 2 = 6\ \text{m}" />。</div>
<div class="tip-hint" v-click="4">木板至少 <Latex tex="6\ \text{m}" /> 长；只有 <Latex tex="4\ \text{m}" /> 的话，物块在共速前就滑出去了。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '从 v-t 图求受力'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell">

```comp CoordAxes
x-range: [0, 8.8]
y-range: [0, 5.2]
x-axis: { quantity: 't', unit: 's' }
y-axis: { quantity: 'v', unit: 'm/s' }
view: { width: 640, height: 400 }
ticks: { x: [2, 4, 6, 8], y: [2, 4] }
curves:
  - { points: [{ x: 0, y: 0 }, { x: 2, y: 4 }, { x: 4, y: 4 }, { x: 8, y: 0 }], color: 'var(--c-accent)', width: 3.6 }
```

</div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　质量 <Latex tex="m = 2\ \text{kg}" /> 的物块在水平面上受水平拉力 <Latex tex="F" />，<Latex tex="v\text{-}t" /> 图如图。动摩擦因数 <Latex tex="\mu = 0.1" />，取 <Latex tex="g = 10\ \text{m/s}^2" />。求各段的拉力 <Latex tex="F" />。</div>
<div v-click="1">0–2 s：<Latex tex="a = \frac{\Delta v}{\Delta t} = 2\ \text{m/s}^2" />，<Latex tex="F - \mu mg = ma" />，得 <Latex tex="F = 6\ \text{N}" />。</div>
<div v-click="2">2–4 s：<Latex tex="a = 0" />，<Latex tex="F = \mu mg = 2\ \text{N}" />。</div>
<div v-click="3">4–8 s：<Latex tex="a = \frac{0 - 4}{4} = -1\ \text{m/s}^2" />，<Latex tex="F - \mu mg = ma" />，得 <Latex tex="F = 0" />——只靠摩擦力减速。</div>
<div class="tip-hint" v-click="4"><Latex tex="v\text{-}t" /> 图的斜率给出 <Latex tex="a" />，再由 <Latex tex="F_{\text{合}} = ma" /> 反求力。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: '从 F-t 图求运动'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell">

```comp CoordAxes
x-range: [0, 4.4]
y-range: [0, 5.2]
x-axis: { quantity: 't', unit: 's' }
y-axis: { quantity: 'F', unit: 'N' }
view: { width: 640, height: 400 }
ticks: { x: [1, 2, 3, 4], y: [2, 4] }
curves:
  - { points: [{ x: 0, y: 4 }, { x: 2, y: 4 }], color: 'var(--c-accent)', width: 3.6 }
  - { points: [{ x: 2, y: 0 }, { x: 4, y: 0 }], color: 'var(--c-accent)', width: 3.6 }
  - { points: [{ x: 2, y: 0 }, { x: 2, y: 4 }], color: 'var(--c-text-dim)', width: 1.6, dashed: true }
```

</div>
<div class="stack divider-l solution-stack">
<div class="ask"><b class="ex-no">例题</b>　光滑水平面上，质量 <Latex tex="m = 2\ \text{kg}" /> 的物块从静止开始受水平拉力 <Latex tex="F" />，<Latex tex="F\text{-}t" /> 图如图。求 <Latex tex="4\ \text{s}" /> 末的速度和 <Latex tex="4\ \text{s}" /> 内的位移。</div>
<div v-click="1">0–2 s：<Latex tex="a_1 = \frac{F_1}{m} = 2\ \text{m/s}^2" />；2–4 s：<Latex tex="F = 0" />，<Latex tex="a_2 = 0" />。</div>
<div v-click="2">2 s 末 <Latex tex="v = a_1 t_1 = 4\ \text{m/s}" />，<Latex tex="x_1 = \frac{1}{2}a_1 t_1^2 = 4\ \text{m}" />；后 2 s 匀速，<Latex tex="x_2 = v t_2 = 8\ \text{m}" />，总位移 <Latex tex="x = 12\ \text{m}" />。</div>
<div v-click="3">把 0–2 s 分成很多小段：每段内 <Latex tex="a" /> 近似不变，<Latex tex="\Delta v = a\Delta t" />；全部加起来，<Latex tex="a\text{-}t" /> 图线与 <Latex tex="t" /> 轴围成的面积就等于 <Latex tex="\Delta v = 4\ \text{m/s}" />。</div>
<div class="tip-hint" v-click="4"><Latex tex="v\text{-}t" /> 图的面积是位移，<Latex tex="a\text{-}t" /> 图的面积是速度变化——看面积前先看纵轴。</div>
</div>
</div>
</div>

---
layout: base-flex
---

# 课堂小结

<div class="page-grow">
<div class="stack">
<div class="summary-line"><mdi-truck-fast-outline class="text-lg inline-block align-middle mr-1" /><b>传送带</b>——先算能否共速（<Latex tex="a" />、<Latex tex="t" />、<Latex tex="x" />），共速后再判断摩擦力：水平带一起匀速，倾斜带比较 <Latex tex="mg\sin\theta" /> 与 <Latex tex="\mu mg\cos\theta" />。</div>
<div class="summary-line"><mdi-layers-outline class="text-lg inline-block align-middle mr-1" /><b>滑块—木板</b>——分别列 <Latex tex="a" />，找共速时刻，<Latex tex="v\text{-}t" /> 图线间面积 = 相对位移。</div>
<div class="summary-line"><mdi-chart-line class="text-lg inline-block align-middle mr-1" /><b>动力学图像</b>——<Latex tex="v\text{-}t" /> 斜率给 <Latex tex="a" />、面积给位移；<Latex tex="a\text{-}t" /> 面积给 <Latex tex="\Delta v" />，再用 <Latex tex="F = ma" /> 把力和运动连起来。</div>
</div>

<div class="tip-hint">受力与运动的两条路，在图像上也是同一件事：斜率、面积，各读各的。</div>
</div>
