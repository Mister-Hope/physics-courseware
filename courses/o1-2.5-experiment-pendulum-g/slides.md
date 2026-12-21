---
theme: default
title: "实验：用单摆测量重力加速度"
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
chapter-no: "2.5"
chapter: "第二章 机械振动"
subtitle: 摆一摆，把当地的重力加速度量出来
---

<CoverDecorationSvg />

---
clicks: 2
title: "用一把米尺和一块停表，能测出当地的重力加速度吗"
---

<div class="page-grow mg-center">
<div class="ask-lead">用一把米尺和一块停表，能测出当地的重力加速度吗？</div>
<div class="mg-eq" :class="{ 'mg-hidden': $clicks < 1 }"><Latex tex="T=2\pi\sqrt{\dfrac{l}{g}}" display /></div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }"><Latex tex="l" /> 用米尺量，<Latex tex="T" /> 用停表测。</div>
<div class="mg-eq" :class="{ 'mg-hidden': $clicks < 2 }"><Latex tex="g=\dfrac{4\pi^2 l}{T^2}" display /></div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 2 }">摆角小于 <Latex tex="5^\circ" /> 时，单摆的周期才满足这个公式。</div>
</div>

---
clicks: 3
title: "搭这套装置，哪几处要特别处理"
---

<div class="page-grow">
<div class="ask">搭这套装置，哪几处要特别处理？</div>
<div class="mg-split">
<div class="mg-fig"><PendulumSetup :step="$clicks" /></div>
<div class="mg-side">
<div class="mg-qa" :class="{ 'mg-hidden': $clicks < 1 }"><span class="mg-no">1</span><div>铁夹伸到桌面以外：换摆长时，摆线不碰桌沿，摆球不碰桌面。</div></div>
<div class="mg-qa" :class="{ 'mg-hidden': $clicks < 2 }"><span class="mg-no">2</span><div>摆线细、轻、不易伸长，适当长些；摆球质量大、体积小：阻力小，球心好确定。</div></div>
<div class="mg-qa" :class="{ 'mg-hidden': $clicks < 3 }"><span class="mg-no">3</span><div>悬点用夹子夹紧：摆长保持不变，才能重复测量。</div></div>
</div>
</div>
</div>

---
clicks: 2
title: "摆长，是从哪儿量到哪儿"
---

<div class="page-grow">
<div class="ask">摆长，是从哪儿量到哪儿？</div>
<div class="mg-split">
<div class="mg-fig"><PendulumLengthSvg /></div>
<div class="mg-side">
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }">摆长 <Latex tex="l" /> 是悬点到<strong>球心</strong>的距离：<Latex tex="l=l_{\text{线}}+r" />。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 2 }">用游标卡尺量出直径 <Latex tex="d" />，<Latex tex="r=d/2" />；也可以直接用刻度尺量悬点到球心的距离。</div>
</div>
</div>
</div>

---
clicks: 3
title: "一次全振动，是从哪儿算到哪儿"
---

<div class="page-grow">
<div class="ask">一次全振动，是从哪儿算到哪儿？</div>
<div class="mg-split">
<div class="mg-fig"><FullOscillationSvg :step="$clicks" /></div>
<div class="mg-side">
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }">从 <Latex tex="O" /> 向右到 <Latex tex="B" />，再回到 <Latex tex="O" />——半个振动。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 2 }">再向左到 <Latex tex="A" />，又回到 <Latex tex="O" />——另半个，方向与出发时相同。</div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 3 }">合起来才是<strong>一次全振动</strong>。从摆球经过 <Latex tex="O" /> 的那一刻开始计时。</div>
</div>
</div>
</div>

---
clicks: 2
title: "周期，测一次还是测几十次"
---

<div class="page-grow">
<div class="ask">周期，测一次还是测几十次？</div>
<table class="data-table mg-table">
<thead>
<tr><th>测法</th><th>计时误差</th><th>停表读数</th><th>算出的周期</th><th>相对误差</th></tr>
</thead>
<tbody>
<tr><td>测 1 次全振动</td><td><Latex tex="0.1\sim0.2\ \text{s}" /></td><td><Latex tex="1.6\ \text{s}" /></td><td><Latex tex="1.6\ \text{s}" /></td><td><Latex tex="10\%" /></td></tr>
<tr><td>测 30 次全振动</td><td><Latex tex="0.1\sim0.2\ \text{s}" /></td><td><Latex tex="48\ \text{s}" /></td><td><Latex tex="1.6\ \text{s}" /></td><td><Latex tex="0.3\%" /></td></tr>
</tbody>
</table>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }"><strong>累积法</strong>：测 <Latex tex="n=30\sim50" /> 次全振动的总时间 <Latex tex="t" />，<Latex tex="T=t/n" />。</div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 2 }">同样的反应误差，分到 <Latex tex="n" /> 个周期上，只有 <Latex tex="1/n" />。</div>
</div>

---
clicks: 3
title: "一张表，要装下哪些量"
---

<div class="page-grow">
<div class="ask">一张表，要装下哪些量？</div>
<PendulumDataTable :step="$clicks" />
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }">直接测量：摆长 <Latex tex="l" />、全振动次数 <Latex tex="n" />、总时间 <Latex tex="t" />；<Latex tex="T=t/n" />。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 2 }">再算 <Latex tex="T^2" />；最后一列 <Latex tex="g=4\pi^2 l/T^2" />，每一组都能单独算出一个 <Latex tex="g" />。</div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 3 }">五组 <Latex tex="g" /> 在 <Latex tex="9.76\sim9.83\ \text{m/s}^2" /> 之间，平均 <Latex tex="9.79\ \text{m/s}^2" />。</div>
</div>

---
clicks: 3
title: "为什么把 T² 和 l 画成图"
---

<div class="page-grow page-grow-tight">
<div class="ask">为什么把 <Latex tex="T^2" /> 和 <Latex tex="l" /> 画成图？</div>
<div class="mg-split">
<div class="mg-fig">
<T2LGraph :step="$clicks" />
<div class="mg-note">纵轴 <Latex tex="T^2" /> 的单位：<Latex tex="\text{s}^2" /></div>
</div>
<div class="mg-side">
<div class="mg-eq" :class="{ 'mg-hidden': $clicks < 1 }"><Latex tex="T^2=\dfrac{4\pi^2}{g}\,l" /></div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }"><Latex tex="T^2" /> 与 <Latex tex="l" /> 成正比，图线是一条过原点的直线。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 2 }">斜率 <Latex tex="k=\dfrac{4\pi^2}{g}" />，所以 <Latex tex="g=\dfrac{4\pi^2}{k}" />。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 3 }">取直线上两点 <Latex tex="(0.60,\ 2.42)" /> 与 <Latex tex="(1.20,\ 4.84)" />：<Latex tex="k\approx4.03\ \text{s}^2/\text{m}" />，<Latex tex="g\approx9.80\ \text{m/s}^2" />。</div>
</div>
</div>
</div>

---
clicks: 4
title: "测出的 g 总偏小，问题可能出在哪"
---

<div class="page-grow">
<div class="ask">测出的 <Latex tex="g" /> 总比当地值小一点，问题可能出在哪？</div>
<table class="data-table mg-table">
<thead>
<tr><th>操作</th><th>对 <Latex tex="l" /> 或 <Latex tex="T" /> 的影响</th><th>对 <Latex tex="g" /> 的影响</th></tr>
</thead>
<tbody>
<tr :class="{ 'mg-hidden': $clicks < 1 }"><td>摆长只量到摆球的顶端</td><td><Latex tex="l" /> 偏小</td><td>偏小</td></tr>
<tr :class="{ 'mg-hidden': $clicks < 2 }"><td>把 <Latex tex="n" /> 记少了</td><td><Latex tex="T" /> 偏大</td><td>偏小</td></tr>
<tr :class="{ 'mg-hidden': $clicks < 3 }"><td>摆角太大</td><td><Latex tex="T" /> 偏大</td><td>偏小</td></tr>
</tbody>
</table>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 4 }">多次测量仍朝同一方向偏，是<strong>系统误差</strong>；读数、按表的随机偏差是<strong>偶然误差</strong>。</div>
</div>

---
clicks: 4
title: "算一算：g 是多少"
---

<div class="page-grow">
<div class="ask">摆长 <Latex tex="l=1.000\ \text{m}" />，<Latex tex="n=50" /> 次全振动用 <Latex tex="t=100.5\ \text{s}" />。算一算 <Latex tex="g" /> 是多少。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }"><Latex tex="T=\dfrac{t}{n}=\dfrac{100.5}{50}=2.010\ \text{s}" /></div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 2 }"><Latex tex="g=\dfrac{4\pi^2 l}{T^2}=\dfrac{4\pi^2\times1.000}{2.010^2}\approx 9.77\ \text{m/s}^2" /></div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 3 }">与当地 <Latex tex="9.80\ \text{m/s}^2" /> 相差约 <Latex tex="0.3\%" />，在实验误差允许的范围内。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 4 }"><strong>变式</strong>：若摆长只量到摆球的顶端，<Latex tex="l" /> 少了 <Latex tex="r" />，算出的 <Latex tex="g" /> 偏小。</div>
</div>

---
clicks: 2
title: "下面五种说法，哪些正确"
---

<div class="page-grow">
<div class="ask">下面五种说法，哪些正确？</div>
<div class="mg-judge">
<div class="mg-opt"><span class="mg-opt-no">A</span><div>摆线选细些的、伸缩性小些的，并且适当长一些</div><span class="mg-mark ok" :class="{ 'mg-hidden': $clicks < 1 }">✓</span></div>
<div class="mg-opt"><span class="mg-opt-no">B</span><div>摆球尽量选质量大些、体积小些的</div><span class="mg-mark ok" :class="{ 'mg-hidden': $clicks < 1 }">✓</span></div>
<div class="mg-opt"><span class="mg-opt-no">C</span><div>为了好观察，把摆角拉开到 <Latex tex="30^\circ" /></div><span class="mg-mark bad" :class="{ 'mg-hidden': $clicks < 2 }">✗</span></div>
<div class="mg-opt"><span class="mg-opt-no">D</span><div>用刻度尺量出摆线的长度 <Latex tex="l" />，这就是摆长</div><span class="mg-mark bad" :class="{ 'mg-hidden': $clicks < 2 }">✗</span></div>
<div class="mg-opt"><span class="mg-opt-no">E</span><div>从摆球经过平衡位置开始计时，测 50 次全振动的时间 <Latex tex="t" />，<Latex tex="T=t/50" /></div><span class="mg-mark ok" :class="{ 'mg-hidden': $clicks < 1 }">✓</span></div>
</div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 2 }">C 错在摆角太大，<Latex tex="\sin\theta\approx\theta" /> 不再成立；D 错在漏了球的半径。</div>
</div>

---
clicks: 3
title: "换个量，再找一次关系"
---

<div class="page-grow">
<div class="ask"><Latex tex="a" />、<Latex tex="b" /> 两个量，是什么关系？</div>
<div class="mg-split">
<div class="mg-fig">
<table class="data-table mg-table">
<thead><tr><th><Latex tex="a" /></th><th><Latex tex="b" /></th></tr></thead>
<tbody>
<tr><td>0.5</td><td>1.42</td></tr>
<tr><td>0.8</td><td>1.79</td></tr>
<tr><td>0.9</td><td>1.90</td></tr>
<tr><td>1.0</td><td>2.00</td></tr>
<tr><td>1.2</td><td>2.20</td></tr>
<tr><td>1.5</td><td>2.45</td></tr>
</tbody>
</table>
</div>
<div class="mg-side">
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 1 }"><Latex tex="a" /> 增大，<Latex tex="b" /> 也增大，但不成正比。</div>
<div class="mg-point" :class="{ 'mg-hidden': $clicks < 2 }">以 <Latex tex="\sqrt{a}" /> 为横轴、<Latex tex="b" /> 为纵轴，六个点几乎落在一条过原点的直线上。</div>
<div class="tip-hint" :class="{ 'mg-hidden': $clicks < 3 }">图线的斜率约为 <Latex tex="2" />，所以 <Latex tex="b=2\sqrt{a}" />。</div>
</div>
</div>
</div>

---
title: "课堂小结"
---

# 课堂小结

<div class="page-grow">
<div class="mg-eq-big"><Latex tex="g=\dfrac{4\pi^2 l}{T^2}" display /></div>
<div class="mg-summary-grid">
<div class="mg-summary-item"><div class="mini-title">测摆长</div><div>悬点到球心：<Latex tex="l=l_{\text{线}}+r" />。</div></div>
<div class="mg-summary-item"><div class="mini-title">测周期</div><div>从平衡位置开始计时，测 <Latex tex="n" /> 次全振动的总时间 <Latex tex="t" />，<Latex tex="T=t/n" />。</div></div>
<div class="mg-summary-item"><div class="mini-title">处理数据</div><div>作 <Latex tex="T^2" />—<Latex tex="l" /> 图，用斜率 <Latex tex="k" /> 求 <Latex tex="g=4\pi^2/k" />。</div></div>
<div class="mg-summary-item"><div class="mini-title">减小误差</div><div>摆角小于 <Latex tex="5^\circ" />；摆线细轻、摆球小而重；摆长量到球心。</div></div>
</div>
</div>
