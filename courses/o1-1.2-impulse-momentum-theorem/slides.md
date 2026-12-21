---
theme: default
title: "动量定理"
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
chapter-no: "1.2"
chapter: "第一章 动量守恒定律"
subtitle: "第一课时"
---

<!-- 封面装饰：小球撞墙，呼应冲量与动量变化。 -->
<CoverDecorationSvg />

---
title: "船靠岸时为什么挂旧轮胎"
clicks: 1
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">船靠岸时，码头和船舷上常挂着旧轮胎。这是为什么？</div>
<div class="o12-shipfig"><ShipDockSvg /></div>
<div class="tip-hint" v-click="1">轮胎的弹性延长了船与码头的相互作用时间，减小了平均作用力。</div>
</div>

---
title: "从牛顿第二定律到动量定理"
clicks: 3
---

# 从牛顿第二定律到动量定理

<div class="page-grow">
<div class="ask">光滑水平面上的物体质量为 <Latex tex="m" />，受恒力 <Latex tex="F" /> 作用时间 <Latex tex="\Delta t" />，速度由 <Latex tex="v" /> 变为 <Latex tex="v'" />。怎样把力、时间与速度变化联系起来？</div>
<div class="o12-derive">
<div class="o12-derive-fig"><BlockForceSvg /></div>
<div class="stack-tight">
<div class="o12-derive-step" v-click="1"><span class="o12-num">1</span><div><Latex tex="a=\dfrac{v'-v}{\Delta t}" /></div></div>
<div class="o12-derive-step" v-click="2"><span class="o12-num">2</span><div><Latex tex="F=ma=m\dfrac{v'-v}{\Delta t}=\dfrac{p'-p}{\Delta t}" /></div></div>
<div class="o12-derive-step" v-click="3"><span class="o12-num">3</span><div><Latex tex="F\Delta t=p'-p" /></div></div>
</div>
</div>
<div class="tip-hint" v-click="3">左边 <Latex tex="F\Delta t" /> 是力对时间的累积，右边是动量的变化量。</div>
</div>

---
title: "冲量与动量定理"
clicks: 2
---

<div class="page-grow">
<div class="ask">等式 <Latex tex="F\Delta t=p'-p" /> 的两边各表示什么？</div>
<div class="half-grid o12-def-grid">
<div class="stack-tight" v-click="1">
<div class="mini-title">冲量</div>
<div class="o12-eq"><Latex tex="I=F\Delta t" display /></div>
<div>力与力的作用时间的乘积。单位 <Latex tex="\text{N·s}" />。</div>
<div>矢量，方向与力 <Latex tex="F" /> 的方向相同。</div>
</div>
<div class="divider-l stack-tight" v-click="2">
<div class="mini-title">动量定理</div>
<div class="o12-eq"><Latex tex="I=p'-p=\Delta p" display /></div>
<div>物体在一个过程中所受合力的冲量，等于它在这个过程始末的动量变化量。</div>
</div>
</div>
<div class="tip-hint" v-click="2">这里 <Latex tex="I" /> 是合力的冲量，或各力冲量的矢量和；一维运算先规定正方向。</div>
</div>

---
title: "变力作用时的冲量"
clicks: 3
---

# 变力作用时的冲量

<div class="page-grow">
<div class="ask">碰撞中的力随时间变化，<Latex tex="F\Delta t" /> 还可以怎样理解？</div>
<div class="o12-chart-grid">
<div class="o12-chart"><ImpulseAreaChart :step="$clicks" /></div>
<div class="divider-l stack-tight">
<div class="o12-chart-step" v-click="1">把过程分成许多小段；每小段内，力近似不变，各小段的 <Latex tex="F_i\Delta t_i" /> 可以相加。</div>
<div class="o12-chart-step" v-click="2">分得越细，和越接近 <Latex tex="F\text{-}t" /> 图线与横轴围成的面积。</div>
<div class="tip-hint" v-click="3">面积表示冲量。变力时 <Latex tex="F" /> 取作用时间内的平均力，<Latex tex="F\Delta t=\Delta p" /> 仍成立。</div>
</div>
</div>
</div>

---
layout: exercise-split
title: "例题：击球时的平均力"
clicks: 3
---

<template v-slot:stem>

质量 <Latex tex="0.18\ \text{kg}" /> 的垒球以 <Latex tex="25\ \text{m/s}" /> 的水平速度飞向球棒，被击打后沿相反方向水平飞回，速度大小为 <Latex tex="45\ \text{m/s}" />。若球棒与垒球的作用时间为 <Latex tex="0.002\ \text{s}" />，球棒对垒球的平均作用力是多大？

</template>

<template v-slot:fig>

<BaseballHitSvg :show-velocity="$clicks >= 1" />

</template>

<div class="stack-tight o12-solve">
<div v-click="1">沿垒球飞来的方向建立坐标轴：</div>
<div v-click="1"><Latex tex="p=mv=0.18\times25=4.5\ \text{kg·m/s}" /></div>
<div v-click="1"><Latex tex="p'=mv'=0.18\times(-45)=-8.1\ \text{kg·m/s}" /></div>
<div v-click="2"><Latex tex="\Delta p=p'-p=-8.1-4.5=-12.6\ \text{kg·m/s}" /></div>
<div v-click="3"><Latex tex="F=\dfrac{\Delta p}{\Delta t}=\dfrac{-12.6}{0.002}=-6\,300\ \text{N}" /></div>
<div v-click="3">大小为 <Latex tex="6\,300\ \text{N}" />，方向与垒球飞来的方向相反。</div>
</div>

---
title: "缓冲：延长作用时间"
clicks: 1
---

# 缓冲

<div class="page-grow">
<div class="ask">玻璃杯落在硬地上会碎，落在地毯上却不易碎。动量变化相同时，作用时间怎样影响平均力？</div>
<div class="o12-bfd"><BufferForceDemo /></div>
<div class="tip-hint" v-click="1"><Latex tex="\Delta p" /> 一定时，<Latex tex="\bar F=\dfrac{\Delta p}{\Delta t}" />。延长作用时间，可以减小平均作用力；轮胎、安全气囊、跳高垫都是这个道理。</div>
</div>

---
layout: exercise-split
title: "练习：斜向拉力的冲量"
clicks: 3
---

<template v-slot:stem>

<div>物体静止在水平地面上，受到与水平方向成 <Latex tex="\theta" /> 角的恒力 <Latex tex="F" /> 作用，经过时间 <Latex tex="t" /> 仍静止。以下判断正确的是（　　）</div>
<div class="o12-options">
<div><b>A</b> <Latex tex="F" /> 的冲量方向水平向右</div>
<div><b>B</b> <Latex tex="F" /> 的冲量大小为 <Latex tex="Ft\cos\theta" /></div>
<div><b>C</b> 摩擦力的冲量为 0</div>
<div><b>D</b> 合力冲量为 0</div>
</div>

</template>

<template v-slot:fig>

<AngledPullSvg :show-friction="$clicks >= 2" />

</template>

<div class="stack-tight o12-solve">
<div v-click="1"><Latex tex="I_F=Ft" />，方向沿 <Latex tex="F" />（斜向上）；A、B 错。</div>
<div v-click="2">摩擦力 <Latex tex="F_f=F\cos\theta" />，冲量大小 <Latex tex="Ft\cos\theta" />，方向水平向左；C 错。</div>
<div v-click="3">物体静止，合力为 0，合力冲量 <Latex tex="I_{\text{合}}=0" />；D 对。</div>
</div>

---
title: "练习：铁锤击钉"
clicks: 3
---

<div class="page-grow page-grow-tight o12-hammer-page">
<div class="o12-hammer-top">
<div class="o12-hammer-prompt">
质量 <Latex tex="0.5\ \text{kg}" /> 的铁锤以 <Latex tex="4\ \text{m/s}" /> 的速度竖直向下击打铁钉，击后速度变为 0，作用时间 <Latex tex="0.01\ \text{s}" />。取 <Latex tex="g=10\ \text{m/s}^2" />。求：
<div class="o12-asks">
<div>（1）不计铁锤所受重力时，铁锤对铁钉的平均作用力；</div>
<div>（2）考虑铁锤所受重力时，铁锤对铁钉的平均作用力；</div>
<div>（3）在什么条件下可以忽略铁锤所受重力？</div>
</div>
</div>
<div class="o12-hammer-fig"><HammerNailSvg /></div>
</div>
<div class="stack-tight o12-solve">
<div v-click="1">取向下为正：<Latex tex="\Delta p=0-0.5\times4=-2\ \text{kg·m/s}" />。</div>
<div v-click="2">不计重力：铁钉对铁锤的平均作用力 <Latex tex="\bar F=\dfrac{\Delta p}{\Delta t}=\dfrac{-2}{0.01}=-200\ \text{N}" />，方向向上；铁锤对铁钉 200 N，向下。</div>
<div v-click="3">计入重力：<Latex tex="mg\Delta t+\bar F\Delta t=\Delta p" />，得 <Latex tex="\bar F=-205\ \text{N}" />；铁锤对铁钉 205 N，向下。<Latex tex="mg\Delta t=0.05\ \text{N·s}\ll 2\ \text{N·s}" />，重力的冲量可忽略。</div>
</div>
</div>

---
clicks: 0
title: "课堂小结"
---

# 课堂小结

<div class="page-grow">
<div class="three-col">
<div class="card">
<div class="mini-title">冲量</div>
<div class="summary-line"><Latex tex="I=F\Delta t" /></div>
<div>力与力的作用时间的乘积；矢量，方向与 <Latex tex="F" /> 相同；单位 <Latex tex="\text{N·s}" />。</div>
</div>
<div class="card">
<div class="mini-title">动量定理</div>
<div class="summary-line"><Latex tex="I=p'-p=\Delta p" /></div>
<div>合力的冲量等于动量变化量；一维运算先规定正方向。</div>
</div>
<div class="card">
<div class="mini-title">变力与缓冲</div>
<div class="summary-line"><Latex tex="F\Delta t=\Delta p" /></div>
<div>变力时 <Latex tex="F" /> 取平均力；<Latex tex="F\text{-}t" /> 图线与横轴围成的面积表示冲量；<Latex tex="\Delta p" /> 一定时，延长 <Latex tex="\Delta t" /> 可减小平均力。</div>
</div>
</div>
<div class="tip-hint">分析碰撞先定正方向，再列 <Latex tex="I=\Delta p" />。缓冲的本质：<Latex tex="\Delta p" /> 一定，延长 <Latex tex="\Delta t" />。</div>
</div>
