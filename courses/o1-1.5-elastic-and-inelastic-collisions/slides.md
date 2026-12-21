---
theme: default
title: "弹性碰撞和非弹性碰撞"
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
chapter-no: "1.5"
chapter: "第一章 动量守恒定律"
subtitle: "从总动能的变化看碰撞"
---

<CoverDecorationSvg />

---
title: 碰撞前后的总动能
clicks: 1
clickAnimation: none
---

<div class="page-grow">
<div class="ask ask-lead">碰撞前后动量守恒。<br>总动能也一定守恒吗？</div>
<CollisionDataTable />
<div v-click="1" class="tip-hint">三组碰撞中，碰后的总动能 <Latex tex="E_{\text{k}}'" /> 都比碰前的 <Latex tex="E_{\text{k}}" /> 小。</div>
</div>

---
title: 弹性碰撞和非弹性碰撞
clicks: 3
clickAnimation: none
---

<div class="page-grow">
<div class="ask">两车装上弹簧碰撞架后，碰后总动能还会减少吗？</div>
<CartsCollisionSvg :stage="$clicks === 0 ? 'before' : $clicks === 1 ? 'compress' : 'after'" />
<div class="o15-stage-note" v-click="1">压缩弹簧：动能转化为弹性势能；弹簧恢复：弹性势能又转化为动能。</div>
<div class="def-row o15-def-grid">
<DefinitionBox term="弹性碰撞" tone="gold" v-click="3">碰撞前后系统的总动能不变。</DefinitionBox>
<DefinitionBox term="非弹性碰撞" tone="blue" v-click="3">碰撞后系统的总动能减少。</DefinitionBox>
</div>
</div>

---
title: 碰后粘在一起
clicks: 4
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">光滑水平面上，两个质量都是 <Latex tex="m" /> 的物体正碰，碰后粘在一起。总动能损失多少？</div>
<div class="o15-stick-grid">
<CollisionBeforeAfterSvg :v1="1" :v2="0" :v1p="0.5" :v2p="0.5" :show-after="$clicks >= 1" stuck />
<div class="stack-tight o15-stick-eq">
<div v-click="1">动量守恒：<Latex tex="mv=2mv'" />，得 <Latex tex="v'=\dfrac{v}{2}" />。</div>
<div v-click="2">碰前：<Latex tex="E_{\text{k}}=\dfrac{1}{2}mv^2" />。</div>
<div v-click="3">碰后：<Latex tex="E_{\text{k}}'=\dfrac{1}{2}(2m)\left(\dfrac{v}{2}\right)^2=\dfrac{1}{2}E_{\text{k}}" />。</div>
<div v-click="4">总动能损失 50%。碰后粘在一起，叫完全非弹性碰撞。</div>
</div>
</div>
</div>

---
title: 弹性正碰的方程
clicks: 2
clickAnimation: none
---

<div class="page-grow">
<div class="ask">质量 <Latex tex="m_1" /> 的球以 <Latex tex="v_1" /> 与静止的 <Latex tex="m_2" /> 弹性正碰。碰后速度各是多大？</div>
<div class="o15-eq-panel">
<div class="o15-eq-row" v-click="1"><span class="o15-eq-tag">动量</span><Latex tex="m_1v_1=m_1v_1'+m_2v_2'\qquad(1)" /></div>
<div class="o15-eq-row" v-click="1"><span class="o15-eq-tag">动能</span><Latex tex="\dfrac{1}{2}m_1v_1^2=\dfrac{1}{2}m_1{v_1'}^2+\dfrac{1}{2}m_2{v_2'}^2\qquad(2)" /></div>
</div>
<div class="tip-hint" v-click="1">碰前、碰后的速度都沿两球心连线，叫作正碰（一维碰撞）。</div>
<div class="o15-next" v-click="2">两个方程，两个未知数。把动能式乘 2、移项后与动量式相除。</div>
</div>

---
title: 解出碰后速度
clicks: 4
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">把 (1)(2) 两式变形，怎样消去二次项？</div>
<div class="o15-solve">
<div v-click="1">动量式移项：<Latex tex="m_1(v_1-v_1')=m_2v_2'" /></div>
<div v-click="1">动能式乘 2 并移项：<Latex tex="m_1(v_1^2-{v_1'}^2)=m_2{v_2'}^2" /></div>
<div v-click="2">两式相除：<Latex tex="v_1+v_1'=v_2'\ \Rightarrow\ v_2'-v_1'=v_1" /></div>
<div v-click="3">代入动量式：<Latex tex="m_1v_1=m_1v_1'+m_2(v_1+v_1')" /></div>
<div v-click="4" class="o15-result"><Latex tex="v_1'=\dfrac{m_1-m_2}{m_1+m_2}v_1,\qquad v_2'=\dfrac{2m_1}{m_1+m_2}v_1" /></div>
</div>
</div>

---
title: 质量比决定碰后速度
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">固定 <Latex tex="v_1" />，改变质量比，碰后的两球速度怎样变？</div>
<MassRatioExplorer />
<div class="o15-case-grid">
<div v-click="1"><Latex tex="m_1=m_2" />：<Latex tex="v_1'=0,\ v_2'=v_1" />（交换速度）</div>
<div v-click="2"><Latex tex="m_1\ll m_2" />：<Latex tex="v_1'\approx-v_1,\ v_2'\approx0" /></div>
<div v-click="3"><Latex tex="m_1\gg m_2" />：<Latex tex="v_1'\approx v_1,\ v_2'\approx2v_1" /></div>
</div>
</div>

---
title: 给中子减速
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">中子与静止的原子核弹性正碰。要让它减速，应选质量较大的核还是较小的核？</div>
<div v-click="1" class="o15-neutron-wrap"><NeutronSlowingLab /></div>
<div v-click="2" class="tip-hint">选质量与中子相近的轻核：<Latex tex="M\approx m" /> 时 <Latex tex="v'\approx0" />，中子把大部分动能传给靶核。</div>
<div v-click="3">若 <Latex tex="M\gg m" />，则 <Latex tex="v'\approx-v" />，中子几乎以原速率弹回。</div>
</div>

---
title: 碰后 B 球的速度可能吗
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">A 球质量 <Latex tex="m" />、速度 <Latex tex="v" />，与静止的 <Latex tex="3m" /> B 球正碰。碰后 B 球速度可能是 <Latex tex="0.6v" /> 吗？<Latex tex="0.4v" /> 呢？</div>
<div v-click="1" class="o15-check-wrap"><CollisionCheckLab /></div>
<div v-click="2" class="tip-hint"><Latex tex="0.6v" />：<Latex tex="E_{\text{k}}'/E_{\text{k}}=1.72>1" />，动能增加了，不可能。</div>
<div v-click="3" class="tip-hint"><Latex tex="0.4v" />：<Latex tex="E_{\text{k}}'/E_{\text{k}}=0.52" />，且 <Latex tex="v_1'=-0.2v\le0.4v" />，可能。</div>
</div>

---
layout: exercise-split
title: 练习：气垫导轨上的碰撞
clicks: 2
---

<template v-slot:stem>

在气垫导轨上，质量 $400\ \text{g}$ 的滑块以 $15\ \text{cm/s}$ 的速度向右运动，与迎面而来、质量 $200\ \text{g}$、速度 $10\ \text{cm/s}$ 的滑块相碰，碰后粘在一起。求碰后滑块速度的大小和方向，以及系统损失的机械能。

</template>

<div class="stack-tight o15-ex">
<div v-click="1">取向右为正：<Latex tex="v_1=0.15\ \text{m/s},\ v_2=-0.10\ \text{m/s}" />。</div>
<div v-click="1"><Latex tex="v'=\dfrac{0.40\times0.15-0.20\times0.10}{0.40+0.20}\ \text{m/s}=\dfrac{1}{15}\ \text{m/s}\approx0.067\ \text{m/s}" /></div>
<div v-click="1">方向向右，与 <Latex tex="400\ \text{g}" /> 滑块的初速度方向相同。</div>
<div v-click="2"><Latex tex="E_{\text{k}}=\dfrac{1}{2}m_1v_1^2+\dfrac{1}{2}m_2v_2^2=5.5\times10^{-3}\ \text{J}" /></div>
<div v-click="2"><Latex tex="E_{\text{k}}'=\dfrac{1}{2}(m_1+m_2){v'}^2\approx1.33\times10^{-3}\ \text{J}" /></div>
<div v-click="2"><Latex tex="\Delta E_{\text{k}}=E_{\text{k}}-E_{\text{k}}'\approx4.17\times10^{-3}\ \text{J}" /></div>
</div>

---
layout: exercise-split
title: 练习：塑料球与钢球的弹性正碰
clicks: 1
---

<template v-slot:stem>

质量 $m$ 的塑料球以 $10\ \text{m/s}$ 的速度与静止的钢球发生弹性正碰，钢球的质量是塑料球的 4 倍。求碰撞后两球的速度。

</template>

<div class="stack-tight o15-ex">
<div v-click="1">取塑料球原速度方向为正：<Latex tex="m_1=m,\ m_2=4m,\ v_1=10\ \text{m/s}" />。</div>
<div v-click="1"><Latex tex="v_1'=\dfrac{m-4m}{m+4m}\times10\ \text{m/s}=-6\ \text{m/s}" /></div>
<div v-click="1"><Latex tex="v_2'=\dfrac{2m}{m+4m}\times10\ \text{m/s}=4\ \text{m/s}" /></div>
<div v-click="1">塑料球被弹回，速度大小为 <Latex tex="6\ \text{m/s}" />；钢球沿原方向运动，速度大小为 <Latex tex="4\ \text{m/s}" />。</div>
</div>

---
title: 碰撞的三条线索
clicks: 0
---

# 碰撞的三条线索

<div class="page-grow page-grow-tight">
<div class="o15-sum">
<div class="o15-sum-no">1</div>
<div><div class="o15-sum-title">按动能分成两类</div><div><Latex tex="E_{\text{k}}'=E_{\text{k}}" /> 是弹性碰撞，<Latex tex="E_{\text{k}}'<E_{\text{k}}" /> 是非弹性碰撞；碰后粘在一起，动能损失最大。</div></div>
</div>
<div class="o15-sum">
<div class="o15-sum-no">2</div>
<div><div class="o15-sum-title">弹性正碰（<Latex tex="m_2" /> 静止，<Latex tex="m_1" /> 以 <Latex tex="v_1" /> 撞来）</div><div><Latex tex="v_1'=\dfrac{m_1-m_2}{m_1+m_2}v_1,\qquad v_2'=\dfrac{2m_1}{m_1+m_2}v_1" /></div></div>
</div>
<div class="o15-sum">
<div class="o15-sum-no">3</div>
<div><div class="o15-sum-title">判断一个结果是否可能</div><div>动量守恒、动能不增、两球不能穿越，三条同时满足。</div></div>
</div>
</div>
