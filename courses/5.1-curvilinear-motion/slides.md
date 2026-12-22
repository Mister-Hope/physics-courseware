---
theme: default
title: "曲线运动"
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
chapter-no: "5.1"
chapter: 第五章 抛体运动
subtitle: 速度沿切线，轨迹向合力一侧弯曲
---

<CoverDecorationSvg />

---
layout: base-flex
clicks: 2
title: 抛出去的轨迹
---

<div class="page-grow">
<div class="ask ask-lead">都是抛出去的物体、都只受重力，为什么有的轨迹直、有的轨迹弯？</div>
<div class="o51-throw-grid">
<div class="o51-throw-figure"><ThrowDirectionSvg /></div>
<div class="o51-throw-side stack">
<div class="o51-class-line" v-click="1"><span class="o51-chip">共线</span><span>竖直上抛、竖直下抛 → <b>直线</b></span></div>
<div class="o51-class-line" v-click="2"><span class="o51-chip o51-chip-accent">不共线</span><span>平抛、斜上抛、斜下抛 → <b>曲线</b></span></div>
<div class="tip-hint" v-click="2">轨迹是曲线的运动，叫作<b>曲线运动</b>。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 2
---

# 砂轮打磨时，火星沿什么方向飞出？

<div class="page-grow">
<div class="half-grid">
<div><GrindingWheelSvg /></div>
<div class="stack divider-l o51-wheel-side">
<div class="tip-hint" v-click="1">火星离开砂轮时，沿砂轮边缘该点的<b>切线方向</b>飞出。</div>
<div class="o51-key" v-click="2">曲线运动中，质点在某一点的速度方向，沿曲线在这一点的<b>切线方向</b>。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 2
---

# 从割线到切线

<div class="page-grow">
<div class="ask">怎样由平均速度得到 A 点的速度方向？</div>
<div class="sim-wrap"><SecantToTangentDemo /></div>
<div class="stack o51-secant-notes">
<div v-click="1">物体从 B 运动到 A，平均速度的方向沿割线 AB。</div>
<div v-click="2">B 越靠近 A，割线越接近 A 点的切线。</div>
</div>
</div>

---
layout: base-flex
clicks: 3
title: 曲线运动的速度
---

<div class="page-grow">
<div class="ask ask-lead">曲线运动中速度方向时刻改变，速度变了吗？</div>
<div class="half-grid">
<div><VelocityChangeCompare /></div>
<div class="stack divider-l">
<div v-click="1">速度是矢量：方向变了，速度就变了。</div>
<div v-click="2">所以曲线运动一定是<b>变速运动</b>——即使速率始终不变。</div>
<div v-click="3">速度变化 → 有加速度 → 合力不为 0。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 2
---

# 磁铁放在哪里，钢球的轨迹会弯？

<div class="page-grow">
<div class="sim-wrap"><SteelBallMagnetDemo /></div>
<div class="tip-hint" v-click="1">磁铁在正前方：力与速度<b>共线</b>，轨迹仍是直线；<br />在侧旁或斜后方：力与速度<b>不共线</b>，轨迹变弯。</div>
<div class="o51-key" v-click="2">物体做曲线运动的条件：所受<b>合力</b>的方向与<b>速度方向</b>不在同一条直线上。</div>
</div>

---
layout: base-flex
clicks: 2
---

# 合力指向哪边，轨迹就向哪边弯

<div class="page-grow">
<div class="half-grid">
<div><PathBendSvg /></div>
<div class="stack divider-l">
<div class="ask">轨迹弯曲的方向，跟合力方向有什么关系？</div>
<div v-click="1">轨迹夹在速度方向与合力方向之间，向<b>合力所指的一侧</b>弯曲。</div>
<div class="tip-hint" v-click="2">曲线运动中，合力指向轨迹的<b>凹侧</b>。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: 力与速度的夹角
---

<div class="page-grow">
<div class="ask ask-lead">合力与速度不共线，速率会怎么变？</div>
<div class="sim-wrap-md"><ForceAngleDemo /></div>
<div class="three-col o51-angle-grid">
<div class="o51-angle-case" v-click="1"><div class="o51-angle-range"><Latex tex="0^\circ<\alpha<90^\circ" /></div><div>沿 <Latex tex="v" /> 的分量与 <Latex tex="v" /> 同向 → <b>速率变大</b></div></div>
<div class="o51-angle-case" v-click="2"><div class="o51-angle-range"><Latex tex="\alpha=90^\circ" /></div><div>沿 <Latex tex="v" /> 的分量为 0 → <b>速率不变</b></div></div>
<div class="o51-angle-case" v-click="3"><div class="o51-angle-range"><Latex tex="90^\circ<\alpha<180^\circ" /></div><div>沿 <Latex tex="v" /> 的分量与 <Latex tex="v" /> 反向 → <b>速率变小</b></div></div>
</div>
<div class="tip-hint" v-click="4">只要 <Latex tex="F" /> 与 <Latex tex="v" /> 不共线，垂直 <Latex tex="v" /> 的分量就使速度方向不断改变。</div>
</div>

---
layout: base-flex
clicks: 3
---

# 加速度不变，轨迹一定是直线吗？

<div class="page-grow">
<div><Latex tex="a=\dfrac{\Delta v}{\Delta t}" /> 为定值 —— 加速度大小和方向都不变，这样的运动叫<b>匀变速运动</b>。</div>
<div class="half-grid o51-uniform-grid">
<div class="o51-uniform-item" v-click="1"><div class="mini-title">加速度与速度共线</div><div><b>匀变速直线运动</b></div><div>自由落体、竖直上抛</div></div>
<div class="o51-uniform-item" v-click="2"><div class="mini-title">加速度与速度不共线</div><div><b>匀变速曲线运动</b></div><div>平抛、斜抛</div></div>
</div>
<div class="tip-hint" v-click="3">平抛、斜抛只受重力，加速度恒为 <Latex tex="g" /> —— 所以它们是匀变速曲线运动。</div>
</div>

---
layout: base-flex
clicks: 3
---

# 例题：画出物体由 A 到 D 的轨迹

<div class="page-grow">
<div>光滑水平面上，物体在 A 点以速度 <Latex tex="v" /> 沿图中方向运动。从 A 点开始，它受到<b>向前但偏右</b>的合力；到达 B 点时，合力的方向突然变得与前进方向相同；到达 C 点时，合力的方向又突然改为<b>向前但偏左</b>。画出物体由 A 至 D 的大致轨迹。</div>
<div class="half-grid">
<div><CurvedPathForceSvg :step="$clicks" /></div>
<div class="stack divider-l">
<div v-click="1">A→B：合力指向轨迹<b>凹的一侧</b>，轨迹向右弯，且夹在速度方向与合力方向之间。</div>
<div v-click="2">B 点附近：合力与前进方向相同，这一小段沿直线运动。</div>
<div v-click="3">B→D：合力改为偏左，轨迹向左弯，最后到达 D 点。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 2
---

# 例题：跳水运动员头部轨迹上的速度方向

<div class="page-grow">
<div>虚线是跳水运动员头部在空中的运动轨迹，最后运动员沿竖直方向以速度 <Latex tex="v" /> 入水。整个过程中，哪些位置头部的速度方向与入水时的 <Latex tex="v" /> 相同？哪些位置相反？</div>
<div class="half-grid">
<div><DiveTrajectorySvg :step="$clicks" /></div>
<div class="stack divider-l">
<div v-click="1">与入水时速度方向相同：轨迹上<b>向下运动、切线竖直向下</b>的位置。</div>
<div v-click="2">与入水时速度方向相反：轨迹上<b>向上运动、切线竖直向上</b>的位置。</div>
</div>
</div>
</div>

---
layout: base-flex
---

# 课堂小结

<div class="page-grow">
<div class="o51-summary-grid">
<div class="o51-summary-item">
<div class="o51-summary-label">速度方向</div>
<div>沿轨迹在该点的切线方向 → 速度方向时刻改变 → 曲线运动是<b>变速运动</b></div>
</div>
<div class="o51-summary-item">
<div class="o51-summary-label">曲线运动的条件</div>
<div>合力方向与速度方向<b>不在同一条直线上</b></div>
</div>
<div class="o51-summary-item">
<div class="o51-summary-label">轨迹</div>
<div>向<b>合力所指的一侧</b>弯曲，合力指向轨迹的凹侧</div>
</div>
<div class="o51-summary-item">
<div class="o51-summary-label">匀变速曲线运动</div>
<div>加速度恒定且与速度不共线，如平抛、斜抛</div>
</div>
</div>
</div>
