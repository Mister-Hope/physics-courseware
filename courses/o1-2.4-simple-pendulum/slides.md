---
theme: default
title: "单摆"
subtitle: "小角度近似 · 周期公式"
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
chapter-no: "2.4"
chapter: "第二章 机械振动"
---

<CoverDecorationSvg />

---
clicks: 2
title: "摆动的物体，运动是简谐运动吗？"
---

<div class="page-grow">
<div class="sp-split">
<div class="sp-fig"><PendulumSwingSvg /></div>
<div class="sp-side">
<div class="ask">摆球来回摆动，这种运动是简谐运动吗？</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">分析回复力：看它是否与位移成正比、方向相反。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">看位移—时间图像：看它是否为正弦曲线。</div>
</div>
</div>
</div>

---
clicks: 2
title: "单摆"
---

# 单摆

<div class="page-grow">
<div class="sp-split">
<div class="sp-fig"><SimplePendulumSvg /></div>
<div class="sp-side">
<div class="ask">什么样的摆可以看作单摆？</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">细线不可伸长、质量可以忽略；摆球直径远小于摆长；空气阻力可以忽略。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">摆长 <Latex tex="l" />：悬点到球心的距离。</div>
</div>
</div>
</div>

---
clicks: 2
title: "单摆的回复力"
---

# 单摆的回复力

<div class="page-grow">
<div class="sp-split">
<div class="sp-fig"><PendulumForceSvg :step="$clicks" /></div>
<div class="sp-side">
<div class="ask">摆球在 <Latex tex="P" /> 点，什么力使它回到平衡位置？</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">重力 <Latex tex="G" /> 沿摆线方向和切线方向分解：<Latex tex="mg\cos\theta" /> 与 <Latex tex="mg\sin\theta" />。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">沿摆线方向：拉力 <Latex tex="F_T" /> 与 <Latex tex="mg\cos\theta" /> 的合力提供向心力。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">沿切线方向的分力指向平衡位置，充当回复力：<Latex tex="F=mg\sin\theta" />。</div>
</div>
</div>
</div>

---
clicks: 3
title: "摆角很小时"
---

# 摆角很小时

<div class="page-grow">
<div class="sp-split">
<div class="sp-fig"><SmallAngleSvg /></div>
<div class="sp-side">
<div class="ask">摆角 <Latex tex="\theta" /> 很小时，回复力与位移是什么关系？</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">弧长与位移：<Latex tex="x \approx l\theta" /></div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }"><Latex tex="F = mg\sin\theta \approx mg\,\theta = \dfrac{mg}{l}\,x" /></div>
<div class="sp-reveal" :class="{ 'sp-hidden': $clicks < 1 }">
<div class="tip-hint"><Latex tex="\theta" /> 很小时，<Latex tex="\sin\theta \approx \theta \approx \tan\theta" />（<Latex tex="\theta<5^{\circ}" />）。</div>
</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">令 <Latex tex="k=\dfrac{mg}{l}" />，得 <Latex tex="F=-kx" />。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 3 }">摆角很小时，单摆做简谐运动。</div>
</div>
</div>
</div>

---
clicks: 2
title: "单摆的振动图像"
---

<div class="page-grow">
<div class="sp-split">
<div class="sp-fig"><InkTraceSvg :trace="$clicks >= 1" /></div>
<div class="sp-side">
<div class="ask">注射器摆动，同时匀速拖动木板。墨汁在木板上留下什么图样？</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">图样是一条正弦曲线。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">单摆的位移—时间图像是正弦曲线，小角度摆动是简谐运动。</div>
</div>
</div>
</div>

---
clicks: 1
title: "单摆的周期与什么有关？"
---

# 单摆的周期与什么有关？

<div class="page-grow page-grow-tight">
<div class="ask">只改变一个量，两个摆的周期相同吗？</div>
<PendulumCompareLab />
<div class="sp-reveal" :class="{ 'sp-hidden': $clicks < 1 }">
<div class="tip-hint">单摆的周期与振幅、摆球质量无关，只与摆长有关：摆长越长，周期越大。</div>
</div>
</div>

---
clicks: 2
title: "单摆的周期与摆长有什么定量关系？"
---

# 单摆的周期与摆长有什么定量关系？

<div class="page-grow page-grow-tight">
<div class="sp-data">
<div class="sp-data-side">
<table class="sp-table">
<thead><tr><th><Latex tex="l/\text{m}" /></th><th><Latex tex="T/\text{s}" /></th><th><Latex tex="T^2/\text{s}^2" /></th></tr></thead>
<tbody>
<tr><td>0.20</td><td>0.90</td><td>0.81</td></tr>
<tr><td>0.40</td><td>1.27</td><td>1.61</td></tr>
<tr><td>0.60</td><td>1.55</td><td>2.40</td></tr>
<tr><td>0.80</td><td>1.80</td><td>3.24</td></tr>
<tr><td>1.00</td><td>2.01</td><td>4.03</td></tr>
</tbody>
</table>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">数据点几乎落在一条过原点的直线上。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }"><Latex tex="T^2 \propto l" />，所以 <Latex tex="T \propto \sqrt{l}" />。</div>
</div>
<div class="sp-fig">
<PendulumT2Graph />
<div class="sp-note">纵轴 <Latex tex="T^2" /> 的单位：<Latex tex="\text{s}^2" /></div>
</div>
</div>
</div>

---
clicks: 3
title: "单摆的周期公式"
---

# 单摆的周期公式

<div class="page-grow sp-formula-page">
<div class="sp-reveal sp-eq" :class="{ 'sp-hidden': $clicks < 1 }"><Latex tex="T^2=\dfrac{4\pi^2}{g}\,l" display /></div>
<div class="sp-reveal sp-eq-big" :class="{ 'sp-hidden': $clicks < 2 }"><Latex tex="T=2\pi\sqrt{\dfrac{l}{g}}" display /></div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 3 }">周期只由摆长 <Latex tex="l" /> 和重力加速度 <Latex tex="g" /> 决定，与振幅、摆球质量无关。</div>
</div>

---
clicks: 2
title: "用周期公式来预测"
---

<div class="page-grow page-grow-tight">
<div class="ask">把摆长变为原来的 4 倍，周期变为原来的几倍？</div>
<PendulumLab />
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">由 <Latex tex="T\propto\sqrt{l}" />，周期变为原来的 2 倍。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">同一单摆移到月球（<Latex tex="g" /> 约为地球的 <Latex tex="1/6" />）：<Latex tex="T\propto 1/\sqrt{g}" />，周期约变为地球上的 2.5 倍。</div>
</div>

---
clicks: 2
title: "真实的摆"
---

<div class="page-grow">
<div class="sp-split">
<div class="sp-fig"><PendulumEllipseSvg /></div>
<div class="sp-side">
<div class="ask">给摆球一个很小的侧向速度，从上方看，它沿什么轨迹运动？</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 1 }">轨迹是椭圆。</div>
<div class="sp-reveal sp-point" :class="{ 'sp-hidden': $clicks < 2 }">摆球在两个互相垂直的方向上都做简谐运动，周期都是 <Latex tex="2\pi\sqrt{l/g}" />；两个分振动合起来，轨迹是椭圆。</div>
</div>
</div>
</div>

---
layout: exercise-split
title: "秒摆的摆长"
clicks: 2
---

<template v-slot:stem>

周期为 <Latex tex="2\ \text{s}" /> 的单摆叫做秒摆。求秒摆的摆长（<Latex tex="g" /> 取 <Latex tex="9.8\ \text{m/s}^2" />，结果保留两位有效数字）。

</template>

<div class="sp-point sp-reveal" :class="{ 'sp-hidden': $clicks < 1 }">由 <Latex tex="T=2\pi\sqrt{\dfrac{l}{g}}" /> 得 <Latex tex="l=\dfrac{gT^2}{4\pi^2}" />。</div>

<div class="sp-point sp-reveal" :class="{ 'sp-hidden': $clicks < 2 }">代入数据：<Latex tex="l=\dfrac{9.8\times 2.0^2}{4\times 3.14^2}\ \text{m}\approx 0.99\ \text{m}" />。</div>

---
layout: exercise-split
title: "两个单摆的振动图像"
clicks: 2
---

<template v-slot:stem>

图 2.4-7 是两个单摆的振动图像。
（1）甲、乙的摆长之比是多少？
（2）<Latex tex="t=1\ \text{s}" /> 时乙第一次到达右方最大位移，此时甲在什么位置、向什么方向运动？

</template>

<template v-slot:fig>

<div class="sp-fig-sm">
<TwoPendulumGraph />
<div class="sp-legend"><span class="sp-legend-item sp-legend-a"><span class="sp-legend-swatch"></span>甲</span><span class="sp-legend-item sp-legend-b"><span class="sp-legend-swatch"></span>乙</span></div>
</div>

</template>

<div class="sp-point sp-reveal" :class="{ 'sp-hidden': $clicks < 1 }">由图读出 <Latex tex="T_{\text{甲}}=2\ \text{s}" />，<Latex tex="T_{\text{乙}}=4\ \text{s}" />；<Latex tex="l\propto T^2" />，所以 <Latex tex="l_{\text{甲}}:l_{\text{乙}}=1:4" />。</div>

<div class="sp-point sp-reveal" :class="{ 'sp-hidden': $clicks < 2 }">乙在 <Latex tex="t=1\ \text{s}" /> 到达右方最大位移；此时甲回到平衡位置，向负方向（左）运动。</div>

---
title: "课堂小结"
---

# 课堂小结

<div class="page-grow">
<div class="sp-eq-big"><Latex tex="T=2\pi\sqrt{\dfrac{l}{g}}" display /></div>
<div class="sp-summary-grid">
<div class="sp-summary-item"><div class="mini-title">模型</div><div>细线不可伸长、质量忽略；摆长 <Latex tex="l" /> 到球心；摆角很小。</div></div>
<div class="sp-summary-item"><div class="mini-title">回复力</div><div>重力沿切线方向的分力：<Latex tex="F=mg\sin\theta\approx -\dfrac{mg}{l}x" />。</div></div>
<div class="sp-summary-item"><div class="mini-title">周期</div><div>只与 <Latex tex="l" />、<Latex tex="g" /> 有关，与振幅、摆球质量无关。</div></div>
<div class="sp-summary-item"><div class="mini-title">图像</div><div>摆角很小时，<Latex tex="x\text{-}t" /> 图像是正弦曲线。</div></div>
</div>
</div>
