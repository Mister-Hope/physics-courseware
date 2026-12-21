---
theme: default
title: "实验：用双缝干涉测量光的波长"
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
defaults:
  layout: base-flex
  transition: fade
chapter-no: "4.4"
chapter: "第四章 光"
---

<CoverDecorationSvg />

---
clicks: 2
title: 反解波长
---

<div class="page-grow ds-reverse">
<div class="ask-lead">上一节得到相邻亮纹间距 <Latex tex="\Delta x=\dfrac{l}{d}\lambda" />。光波波长只有几百纳米，怎样测出来？</div>
<div class="ds-reverse-flow" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">
  <div class="ds-reverse-eq"><span class="ds-reverse-tag">相邻亮纹间距</span><Latex tex="\Delta x=\dfrac{l}{d}\lambda" /></div>
  <div class="ds-reverse-arrow">⇒</div>
  <div class="ds-reverse-eq ds-reverse-target"><span class="ds-reverse-tag">反解波长</span><Latex tex="\lambda=\dfrac{d}{l}\Delta x" /></div>
</div>
<div v-click="2" class="tip-hint">已知双缝间距 <Latex tex="d" />，只要测出双缝到屏的距离 <Latex tex="l" /> 和相邻亮纹间距 <Latex tex="\Delta x" />，就能算出波长。</div>
</div>

---
clicks: 3
---

# 装置与光路

<div class="page-grow ds-bench-page">
<div class="ask ds-prompt">各元件分别起什么作用？</div>
<div class="ds-bench-figure"><DoubleSlitBench :active="$clicks" /></div>
<div class="ds-bench-notes">
  <div class="ds-bench-note" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="ds-note-dot"></span><span><strong>光源、滤光片、单缝</strong>：获得单色线光源，照亮双缝。</span></div>
  <div class="ds-bench-note" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="ds-note-dot"></span><span><strong>双缝、遮光筒、毛玻璃屏</strong>：两列相干光在右侧空间干涉，屏上出现明暗条纹。</span></div>
  <div class="ds-bench-note" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="ds-note-dot"></span><span><strong>透镜</strong>：使射向单缝的光更集中。</span></div>
</div>
</div>

---
clicks: 1
---

# 测量头怎样读数

<div class="page-grow ds-head-page">
<div class="ask ds-prompt">转动手轮，分划板怎样移动？刻线对准哪里时读数？</div>
<div class="ds-head-wrap"><MeasuringHeadLab /></div>
<div v-click="1" class="tip-hint">使分划板中心刻线与亮纹中心对齐，记下读数；移到另一条亮纹中心再读一次，两次读数之差就是这两条亮纹的间距。</div>
</div>

---
clicks: 3
---

# 测多条亮纹的间距

<div class="page-grow ds-reading-page">
<div class="ask ds-prompt">条纹太密，单条间距怎样测得更准？</div>
<div class="ds-reading-figure"><FringeReadingSvg :step="$clicks" /></div>
<div class="ds-reading-formula" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">测第 1 条到第 <Latex tex="n" /> 条的总间距 <Latex tex="a" />，相邻两条亮纹的间距：<Latex tex="\Delta x=\dfrac{a}{n-1}" /></div>
</div>

---
clicks: 3
---

# 为什么总间距能减小误差？

<div class="page-grow ds-error-page">
<div class="ask ds-prompt">一次对准总有偏差。测相邻两条与测 6 条，误差一样吗？</div>
<div class="ds-error-grid">
  <div class="ds-error-panel" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">
    <div class="ds-panel-title">只测相邻两条</div>
    <div class="ds-panel-line">一次对准偏差 <Latex tex="\delta" /> 全部落在一个间隔上</div>
    <div class="ds-panel-eq"><Latex tex="\Delta x'=\Delta x\pm\delta" /></div>
  </div>
  <div class="ds-error-panel ds-error-good" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">
    <div class="ds-panel-title">测 6 条亮纹</div>
    <div class="ds-panel-line">首尾两次对准的偏差由 5 个间隔分摊</div>
    <div class="ds-panel-eq"><Latex tex="\Delta x'=\dfrac{5\Delta x\pm\delta}{5}=\Delta x\pm\dfrac{\delta}{5}" /></div>
  </div>
</div>
<div v-click="3" class="tip-hint">用 <Latex tex="\Delta x=a/(n-1)" />：测的条纹越多，每个间隔分摊的误差越小；多次测量取平均还能减小偶然误差。</div>
</div>

---
clicks: 4
---

<div class="page-grow ds-proc-page">
<div class="ask">装好器材，屏上却没有清晰的干涉条纹。先检查什么？</div>
<div class="ds-proc-list">
  <div class="ds-proc-item" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="ds-proc-no">1</span><div><div class="ds-proc-title">先取下双缝，只开光源</div><div class="ds-proc-body">调节光源的高度和角度，使光束沿遮光筒的轴线把屏照亮。</div></div></div>
  <div class="ds-proc-item" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="ds-proc-no">2</span><div><div class="ds-proc-title">放好单缝和双缝</div><div class="ds-proc-body">单缝与双缝相互平行，缝的中点尽量位于遮光筒的轴线上。</div></div></div>
  <div class="ds-proc-item" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="ds-proc-no">3</span><div><div class="ds-proc-title">在单缝与光源之间放上滤光片</div><div class="ds-proc-body">屏上出现单色光的双缝干涉图样。</div></div></div>
  <div class="ds-proc-item ds-proc-last" :style="{ visibility: $clicks >= 4 ? 'visible' : 'hidden' }"><span class="ds-proc-no">4</span><div><div class="ds-proc-title">再测 <Latex tex="l" /> 和 <Latex tex="\Delta x" /></div><div class="ds-proc-body">换不同颜色的滤光片、换不同缝距的双缝，观察条纹变化并分别求波长。</div></div></div>
</div>
</div>

---
clicks: 3
title: 实验数据算波长
---

<div class="page-grow ds-data-page">
<div class="ask">已知 <Latex tex="d=0.30\ \text{mm}" />、<Latex tex="l=1.20\ \text{m}" />，测了 <Latex tex="n=6" /> 条亮纹的三组数据。波长怎样算？</div>
<FringeDataTable :step="$clicks" />
<div v-click="3" class="tip-hint">三组数据算出的波长很接近，取平均值 <Latex tex="\lambda\approx545.5\ \text{nm}" />，这束光是绿光。</div>
</div>

---
clicks: 1
---

# 改变条件，条纹怎样变

<div class="page-grow ds-lab-page">
<div class="ds-lab-wrap"><FringeSpacingLab /></div>
<div v-click="1" class="tip-hint"><Latex tex="\Delta x=\dfrac{l\lambda}{d}" />：其他条件不变，波长越长、缝距越小、缝到屏越远，条纹越宽。</div>
</div>

---
clicks: 3
title: 例题：由测量数据求波长
---

<div class="page-grow ds-example-page">
<div class="ask ds-example-stem">某次实验：<Latex tex="d=0.20\ \text{mm}" />，<Latex tex="l=0.80\ \text{m}" />。第 1 条到第 6 条亮纹的总间距 <Latex tex="a=10.50\ \text{mm}" />。求这种光的波长；若只改用红色滤光片，<Latex tex="a" /> 将怎样变化？</div>
<div class="ds-calc-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="ds-calc-no">①</span><span><Latex tex="\Delta x=\dfrac{a}{n-1}=\dfrac{10.50\ \text{mm}}{5}=2.10\ \text{mm}" /></span></div>
<div class="ds-calc-step" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="ds-calc-no">②</span><span><Latex tex="\lambda=\dfrac{d}{l}\Delta x=\dfrac{0.20\times10^{-3}\times2.10\times10^{-3}}{0.80}\ \text{m}=5.25\times10^{-7}\ \text{m}=525\ \text{nm}" /></span></div>
<div class="ds-calc-step" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="ds-calc-no">③</span><span>红光的波长大于绿光，<Latex tex="d" />、<Latex tex="l" /> 不变，由 <Latex tex="a=(n-1)\dfrac{l}{d}\lambda" /> 知 <Latex tex="a" /> 变大，条纹变疏。</span></div>
</div>

---
clicks: 3
---

# 从两条亮纹到光的波长

<div class="page-grow ds-summary-page">
<div class="ds-summary-row" v-click="1"><span class="ds-summary-key">原理</span><span><Latex tex="\Delta x=\dfrac{l}{d}\lambda\quad\Longrightarrow\quad\lambda=\dfrac{d}{l}\Delta x" /></span></div>
<div class="ds-summary-row" v-click="2"><span class="ds-summary-key">测量</span><span>刻度尺测双缝到屏的距离 <Latex tex="l" />；测量头测总间距 <Latex tex="a" />，再算 <Latex tex="\Delta x=\dfrac{a}{n-1}" />。</span></div>
<div class="ds-summary-row" v-click="3"><span class="ds-summary-key">关键</span><span>单缝与双缝平行共轴；刻线对准亮纹中心；测多条、多次取平均。</span></div>
<div v-click="3" class="tip-hint">换滤光片或双缝，重复测量并计算，就能比较不同色光的波长。</div>
</div>
