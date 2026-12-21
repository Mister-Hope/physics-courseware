---
theme: default
title: "反冲现象 火箭"
subtitle: "从反冲现象到火箭"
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
chapter-no: "1.6"
chapter: "第一章 动量守恒定律"
---

<CoverDecorationSvg />

---
title: 章鱼喷水
clicks: 2
clickAnimation: none
---

<div class="page-grow o16-squid-page">
<div class="ask ask-lead">章鱼喷水时，身体为什么向相反方向运动？</div>
<SquidJetSvg :show-arrows="$clicks >= 1" />
<div v-click="1" class="tip-hint">水向后喷，章鱼向前运动。</div>
<div v-click="2" class="o16-definition"><strong>反冲：</strong>静止物体在内力作用下分裂为两部分，一部分向某方向运动，另一部分向相反方向运动。</div>
</div>

---
title: 炮身后退
clicks: 4
clickAnimation: none
---

<div class="page-grow o16-cannon-page">
<div class="ask">发射前火炮静止。炮弹向右射出后，炮身怎样运动？</div>
<RecoilCannonSvg :after="$clicks >= 1" :show-arrows="$clicks >= 1" />
<div class="o16-steps">
<div v-click="1" class="o16-step"><span class="o16-step-no">1</span><span>炮弹向右，炮身向左。</span></div>
<div v-click="2" class="o16-step"><span class="o16-step-no">2</span><span>射击时间极短，炮身受到地面的摩擦力可忽略，系统在水平方向动量守恒。</span></div>
<div v-click="3" class="o16-step"><span class="o16-step-no">3</span><span>取向右为正，系统初动量为 0：<Latex tex="0=mv+MV" />。</span></div>
<div v-click="4" class="o16-step"><span class="o16-step-no">4</span><span>炮身与炮弹的动量大小相等、方向相反。</span></div>
</div>
</div>

---
title: 反冲速度
clicks: 4
clickAnimation: none
---

<div class="page-grow o16-solve-page">
<div class="ask">炮弹质量 <Latex tex="m=10\ \text{kg}" />，炮身质量 <Latex tex="M=1000\ \text{kg}" />，炮弹速度 <Latex tex="v=800\ \text{m/s}" />。<br />炮身的反冲速度多大？</div>
<div class="o16-solve">
<div v-click="1" class="o16-solve-row"><span class="o16-solve-tag">动量守恒</span><span>取炮弹速度方向为正：<Latex tex="mv+MV=0" /></span></div>
<div v-click="2" class="o16-solve-row"><span class="o16-solve-tag">反冲速度</span><span><Latex tex="V=-\dfrac{m}{M}v" /></span></div>
<div v-click="3" class="o16-solve-row"><span class="o16-solve-tag">代入</span><span><Latex tex="V=-\dfrac{10}{1000}\times800\ \text{m/s}=-8.0\ \text{m/s}" /></span></div>
<div v-click="4" class="o16-result">炮身后退 <Latex tex="8.0\ \text{m/s}" />，方向与炮弹相反。</div>
</div>
</div>

---
title: 反冲速度与质量
clicks: 1
clickAnimation: none
---

<div class="page-grow o16-lab-page">
<div class="ask">炮弹速度保持 <Latex tex="800\ \text{m/s}" />。改变炮弹和炮身的质量，炮身的反冲速度怎样变化？</div>
<RecoilDemo />
<div v-click="1" class="tip-hint">炮身质量越大、炮弹越轻，<Latex tex="V_{\text{反}}" /> 越小；<Latex tex="mv+MV=0" /> 始终成立。</div>
</div>

---
title: 反冲的利用与防止
clicks: 2
clickAnimation: none
---

<div class="page-grow o16-use-page">
<div class="ask">哪些地方利用了反冲？哪些地方要防止反冲？</div>
<div class="o16-use-grid">
<div v-click="1" class="o16-use-card">
<div class="o16-use-top"><span class="o16-use-tag">利用</span><mdi-sprinkler class="o16-use-icon icon-xl" /></div>
<div class="o16-use-name">喷灌</div>
<div class="o16-use-text">喷管受水流的反冲作用而旋转。</div>
</div>
<div v-click="1" class="o16-use-card">
<div class="o16-use-top"><span class="o16-use-tag">利用</span><mdi-rocket-launch class="o16-use-icon icon-xl" /></div>
<div class="o16-use-name">火箭</div>
<div class="o16-use-text">燃气向后喷出，火箭向前飞行。</div>
</div>
<div v-click="2" class="o16-use-card o16-use-card--prevent">
<div class="o16-use-top"><span class="o16-use-tag o16-use-tag--prevent">防止</span><mdi-pistol class="o16-use-icon icon-xl" /></div>
<div class="o16-use-name">步枪</div>
<div class="o16-use-text">射击时枪身抵肩，减小反冲的影响。</div>
</div>
</div>
</div>

---
title: 火箭为什么能在真空中加速
clicks: 2
clickAnimation: none
---

<div class="page-grow o16-rocket-page">
<div class="ask ask-lead">太空中没有空气，火箭为什么还能加速？</div>
<RocketJetSvg :show-arrows="$clicks >= 1" />
<div v-click="1" class="tip-hint">燃气向后喷出，火箭获得向前的反冲。</div>
<div v-click="2" class="tip-hint">火箭自带燃料和氧化剂，不需要空气提供反作用，所以真空中也能加速。</div>
</div>

---
title: 一次喷气的速度增量
clicks: 4
clickAnimation: none
---

<div class="page-grow o16-puff-page">
<div class="ask">火箭一次向后喷出质量为 <Latex tex="\Delta m" /> 的燃气后，火箭本身的质量为 <Latex tex="m" />，燃气相对喷气前火箭向后的速率为 <Latex tex="u" />。火箭速度增加多少？</div>
<div class="o16-derive">
<div v-click="1" class="o16-derive-row"><span class="o16-derive-no">1</span><span>以喷气前的火箭为参考系，取火箭前进方向为正。喷气前总动量为 0。</span></div>
<div v-click="2" class="o16-derive-row"><span class="o16-derive-no">2</span><span>喷气后，火箭动量为 <Latex tex="m\Delta v" />，燃气的动量为 <Latex tex="-\Delta m\,u" />。</span></div>
<div v-click="3" class="o16-derive-row"><span class="o16-derive-no">3</span><span>动量守恒：<Latex tex="0=m\Delta v-\Delta m\,u" />。</span></div>
<div v-click="4" class="o16-derive-row o16-derive-row--result"><span class="o16-derive-no">4</span><span>火箭获得的速度增量：<Latex tex="\Delta v=\dfrac{\Delta m}{m}u" />，方向与火箭前进方向相同。</span></div>
</div>
</div>

---
title: 一次喷气的参数
clicks: 2
clickAnimation: none
---

<div class="page-grow o16-puff-lab-page">
<div class="ask">改变喷气速度或喷出质量比，一次喷气的 <Latex tex="\Delta v" /> 怎样变化？</div>
<RocketPuffLab />
<div v-click="1" class="tip-hint">喷出质量比一定时，喷气速度越大，<Latex tex="\Delta v" /> 越大。</div>
<div v-click="2" class="tip-hint">喷气速度一定时，喷出质量比越大，<Latex tex="\Delta v" /> 越大。</div>
</div>

---
title: 质量比和多级火箭
clicks: 3
clickAnimation: none
---

<div class="page-grow o16-multi-page">
<div class="ask">单级火箭：喷气速度 <Latex tex="2000\sim5000\ \text{m/s}" />，质量比小于 10，仍达不到 <Latex tex="7.9\ \text{km/s}" />。多级火箭怎样解决？</div>
<MultiStageSvg :stage="$clicks >= 3 ? 2 : $clicks >= 2 ? 1 : 0" />
<div v-click="1" class="o16-ratio-def"><span class="o16-ratio-tag">质量比</span><span>=</span><Latex tex="\dfrac{\text{火箭起飞时的质量}}{\text{除燃料外的箭体质量}}" /><span class="o16-ratio-limit">一般小于 10</span></div>
<div v-click="2" class="o16-multi-note">一级燃料用完就抛掉空壳，下一级继续加速。</div>
<div v-click="3" class="o16-multi-note">实际一般不超过四级：连接和控制机构会增重，可靠性也会降低。</div>
</div>

---
layout: exercise-split
title: 练习：航天员返回
clicks: 3
clickAnimation: none
---

<template v-slot:stem>

一个连同装备共有 $100\ \text{kg}$ 的航天员，脱离宇宙飞船后，在离飞船 $45\ \text{m}$ 的位置与飞船处于相对静止的状态。装备中有一个高压气源，能以 $50\ \text{m/s}$ 的速度喷出气体。航天员为了能在 $10\ \text{min}$ 内返回飞船，他需要在开始返回的瞬间一次性向后喷出多少气体？

</template>

<div class="stack-tight o16-ex">
<div v-click="1">取飞船为参考系。要在 <Latex tex="10\ \text{min}" /> 内匀速返回：<Latex tex="v=\dfrac{45}{600}\ \text{m/s}=0.075\ \text{m/s}" />。</div>
<div v-click="2">取返回方向为正，喷气前总动量为 0：<Latex tex="(100-\Delta m)v-\Delta m\times50\ \text{m/s}=0" />。</div>
<div v-click="3"><Latex tex="\Delta m=\dfrac{100v}{50+v}\approx0.15\ \text{kg}" />，即一次性向后喷出约 <Latex tex="0.15\ \text{kg}" /> 的气体。</div>
</div>

---
layout: exercise-split
title: 练习：卫星与火箭壳体分离
clicks: 3
clickAnimation: none
---

<template v-slot:stem>

用火箭发射人造地球卫星。假设最后一级火箭的燃料用完后，火箭壳体和卫星一起以 $7.0\times10^3\ \text{m/s}$ 的速度绕地球做匀速圆周运动。已知卫星的质量为 $500\ \text{kg}$，最后一级火箭壳体的质量为 $100\ \text{kg}$。某时刻火箭壳体与卫星分离，分离时卫星与火箭壳体沿轨道切线方向的相对速度为 $1.8\times10^3\ \text{m/s}$。试分析计算：分离后卫星的速度增加到多大？火箭壳体的速度是多大？分离后它们将如何运动？

</template>

<div class="stack-tight o16-ex">
<div v-click="1">取原运动方向为正。设分离时卫星的速度比壳体大 <Latex tex="1.8\times10^3\ \text{m/s}" />：<br /><Latex tex="600\times7.0\times10^3=500v_{\text{星}}+100v_{\text{壳}}" /></div>
<div v-click="2"><Latex tex="v_{\text{星}}-v_{\text{壳}}=1.8\times10^3\ \text{m/s}" />，解得 <Latex tex="v_{\text{星}}=7.3\times10^3\ \text{m/s}" />。</div>
<div v-click="3"><Latex tex="v_{\text{壳}}=5.5\times10^3\ \text{m/s}" />。卫星速度增大，做离心运动；壳体速度减小，做向心运动。</div>
</div>

---
title: 反冲与火箭
clicks: 0
clickAnimation: none
---

<div class="page-grow o16-sum-page">
<div class="o16-sum">
<div class="o16-sum-no">1</div>
<div><div class="o16-sum-title">反冲</div><div>系统动量守恒，两部分向相反方向运动。</div></div>
</div>
<div class="o16-sum">
<div class="o16-sum-no">2</div>
<div><div class="o16-sum-title">反冲速度</div><div><Latex tex="mv+MV=0" />，<Latex tex="V=-\dfrac{m}{M}v" />。</div></div>
</div>
<div class="o16-sum">
<div class="o16-sum-no">3</div>
<div><div class="o16-sum-title">一次喷气</div><div><Latex tex="\Delta v=\dfrac{\Delta m}{m}u" />；<Latex tex="u" /> 越大、<Latex tex="\Delta m/m" /> 越大，<Latex tex="\Delta v" /> 越大。</div></div>
</div>
<div class="o16-sum">
<div class="o16-sum-no">4</div>
<div><div class="o16-sum-title">火箭</div><div>质量比一般小于 10；多级火箭逐级抛掉空壳，实际一般不超过四级。</div></div>
</div>
</div>
