---
theme: default
title: "机械能守恒定律"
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
chapter-no: "8.4"
chapter: "第八章 机械能守恒定律"
subtitle: "机械能 · 守恒条件 · 能量的耗散"
---
<CoverDecorationSvg />

---
title: 追寻守恒量
clicks: 3
---
<div class="page-grow flex flex-col">

<div class="ask">

小球从斜面 A 释放、沿斜面 B 上升，能升到多高？

</div>

<div>

<IdealInclineSvg />

</div>

<div class="text-center" v-click="3">

斜面 B 陡些或缓些，小球总回到<b>出发点的高度</b>——速度、高度都在变，可<b>有某个量始终不变</b>。

</div>

</div>

---
title: 两种描述
clicks: 3
---
<div class="page-grow flex flex-col">

<div class="ask">

用「力与运动」的语言，能说清这个事实吗？

</div>

<div v-click="1">

重力使小球滚下斜面 A，惯性使它滚上斜面 B——这个描述说不到那个不变的事实。

</div>

<div v-click="2">

如果阻力和摩擦力小到可以忽略，小球<b>必将准确地终止于它开始运动时的高度</b>。

</div>

<div class="tip-hint" v-click="3">

伽利略已经走到机械能守恒的大门口，只是当时还没有「能量」的概念。

</div>

</div>

---
title: 动能与重力势能的相互转化
clicks: 4
---
<div class="page-grow flex flex-col">
<div class="ask">
减少的重力势能到哪里去了？
</div>

<div v-click="1">
<FallEnergySvg />
</div>

<div v-click="2">
重力做正功：重力势能减少、动能增加——重力势能<b>转化成了动能</b>。
</div>

<div v-click="3">
沿光滑斜面上升时相反：重力做负功，动能<b>转化成了重力势能</b>。
</div>

<div class="tip-hint" v-click="4">
两者可以相互转化。
</div>
</div>

---
title: 弹性势能与动能 · 机械能
clicks: 3
---
<div class="page-grow flex flex-col">
<div v-click="1" style="max-width: 85%; margin: 0 auto;">
<ElasticEnergySvg />
</div>

<div v-click="2">
弹力做正功：弹性势能减少、动能增加——弹性势能<b>转化成了动能</b>。
</div>

<div v-click="3">
<DefinitionBox term="机械能">

重力势能、弹性势能与动能都是机械运动中的能量形式，统称为机械能。

<Latex tex="E = E_k + E_p" display />

</DefinitionBox>
</div>
</div>

---
title: 两种下落
clicks: 3
---
<div class="page-grow flex flex-col">
<div class="ask">
真空中的下落，和空气中有阻力的下落，有什么不同？
</div>

<div style="max-width: 95%; margin: 0 auto;">
<FallCompareSvg />
</div>

<div v-click="1">
重力做的功 <Latex tex="W_G = mgh_1 - mgh_2" /> 与重力势能的变化<b>都相等</b>——只由高度差决定。
</div>

<div v-click="2">
动能的变化<b>不相等</b>：空气中阻力做负功，只有<b>一部分</b>势能转化为动能。
</div>

<div class="tip-hint" v-click="3">
真空中重力势能全部转化为动能；有阻力时只有一部分。
</div>
</div>

---
title: 现实中的机械能损失
clicks: 3
---
<div class="page-grow flex flex-col">
<div class="ask">
在现实中，机械能守恒吗？
</div>

<div v-click="1">
只要物体在地面上运动，空气阻力、摩擦力就不可避免。它们做负功，机械能被<b>耗散</b>。
</div>

<div v-click="2" style="max-width: 85%; margin: 0 auto;">
<InclineForceSvg />
</div>

<div v-click="3">
阻力可忽略 → 只有重力做功；阻力较大 → 机械能不守恒。
</div>

<div class="warn-hint" v-click="3">
只有天体之间那种近似真空的情形，机械能才严格守恒。
</div>
</div>

---
title: 只有重力做功时的定量关系
clicks: 4
---
<div class="page-grow flex flex-col">
<div style="max-width: 85%; margin: 0 auto;">
<SmoothTrackSvg :show-forces="$clicks >= 1" />
</div>

<div v-click="1">
支持力方向与运动方向垂直、不做功，所以<b>只有重力做功</b>。
</div>

<div v-click="2">
动能定理：<Latex tex="W = \dfrac{1}{2}mv_2^2 - \dfrac{1}{2}mv_1^2" />
</div>

<div v-click="3">
重力做的功等于重力势能的减少：<Latex tex="W = mgh_1 - mgh_2" />
</div>

<div v-click="4">
移项得 <Latex tex="\dfrac{1}{2}mv_2^2 + mgh_2 = \dfrac{1}{2}mv_1^2 + mgh_1" />
</div>
</div>

---
title: 讨论：上升过程
clicks: 2
---
<div class="page-grow flex flex-col">

<div class="ask">

从 B 上升到 A、重力做负功，关系式还成立吗？

</div>

<div v-click="1">

<SmoothTrackSvg direction="up" :show-forces="$clicks >= 1" />

</div>

<div class="tip-hint" v-click="2">

<Latex tex="W" /> 为负只说明势能增加、动能减少，移项后的等式<b>形式完全相同</b>。

</div>

</div>

---
title: 机械能守恒定律
clicks: 4
---
<div class="page-grow flex flex-col">

<div v-click="1">

在只有弹力做功的系统内，动能与弹性势能互相转化时总的机械能也保持不变。

</div>

<div v-click="2">

<DefinitionBox term="机械能守恒定律">

在只有重力或弹力做功的物体系统内，动能与势能可以互相转化，而总的机械能保持不变。

</DefinitionBox>

</div>

<div class="half-grid" v-click="3">

<div class="text-center">

<Latex tex="\dfrac{1}{2}mv_2^2 + mgh_2 = \dfrac{1}{2}mv_1^2 + mgh_1" />

</div>

<div class="text-center">

<Latex tex="\Delta E_k = -\Delta E_p" />

</div>

</div>

<div class="warn-hint" v-click="4">

前提是<b>只有重力（或系统内弹力）做功</b>，条件不满足等式就不成立。

</div>

</div>

---
title: 守恒条件的判断
clicks: 2
class: cond-page
---
<div class="page-grow flex flex-col">

<div class="ask">

下面两个过程中，机械能守恒的是哪些？

</div>

<ConditionCardsSvg pair="ab" />

<div v-click="1">

A：受重力与空气阻力，阻力与运动方向相反、做负功。

</div>

<div v-click="2">

B：不计空气阻力，只受重力，只有重力做功。

</div>

</div>

---
title: 守恒条件的判断
clicks: 3
class: cond-page
---
<div class="page-grow flex flex-col">

<div class="ask">

再看两个过程，机械能守恒的是哪些？

</div>

<ConditionCardsSvg pair="cd" />

<div v-click="1">

C：受重力、支持力与拉力，拉力沿运动方向<b>做正功</b>。

</div>

<div v-click="2">

D：小球与弹簧组成系统，只有弹力做功。

</div>

<div class="tip-hint" v-click="3">

看的是<b>有没有其他力做功</b>，不是受力个数。

</div>

</div>

---
title: 例题 单摆
clicks: 3
layout: exercise-split
class: gap-tight
---
<template v-slot:stem>

摆长为 <Latex tex="l" />、最大偏角为 <Latex tex="\theta" />。阻力可以忽略，求小球运动到最低点时的速度大小。

</template>

<template v-slot:fig>

<PendulumExampleSvg />

</template>

<div v-click="1">

细线拉力与运动方向垂直、不做功，所以<b>只有重力做功，机械能守恒</b>。

</div>

<div v-click="2">

取最低点势能为 0：<Latex tex="E_{k1} = 0" />，<Latex tex="E_{p1} = mg(l - l\cos\theta)" />。

</div>

<div v-click="3">

由 <Latex tex="\dfrac{1}{2}mv^2 = mg(l - l\cos\theta)" /> 得 <Latex tex="v = \sqrt{2gl(1 - \cos\theta)}" />。

</div>

---
title: 练习 光滑曲面
clicks: 2
layout: exercise-split
---
<template v-slot:stem>

小球从光滑曲面上的 A（<Latex tex="h_1" />、<Latex tex="v_1" />）滑到 B（<Latex tex="h_2" />、<Latex tex="v_2" />），重力做的功为 <Latex tex="W" />。（1）用动能定理列式；（2）变形以反映机械能守恒。

</template>

<template v-slot:fig>

<SmoothTrackExampleSvg />

</template>

<div v-click="1">

（1）<Latex tex="W = \dfrac{1}{2}mv_2^2 - \dfrac{1}{2}mv_1^2" />

</div>

<div v-click="2">

（2）代入 <Latex tex="W = mgh_1 - mgh_2" /> 并移项，得 <Latex tex="\dfrac{1}{2}mv_2^2 + mgh_2 = \dfrac{1}{2}mv_1^2 + mgh_1" />。

</div>

---
title: 练习 斜向上抛出的石块
clicks: 2
layout: exercise-split
---
<template v-slot:stem>

<Latex tex="m = 0.5\ \text{kg}" /> 的石块从 <Latex tex="h = 10\ \text{m}" /> 高处以 <Latex tex="30^\circ" /> 角斜向上抛出，<Latex tex="v_0 = 5\ \text{m/s}" />，不计空气阻力。（1）落地速度多大？（2）与哪些量有关？ A 质量 B 初速度 C 仰角 D 抛出高度

</template>

<template v-slot:fig>

<ProjectileThrowSvg />

</template>

<div v-click="1">

（1）机械能守恒：<Latex tex="\dfrac{1}{2}mv_0^2 + mgh = \dfrac{1}{2}mv^2" />，解得 <Latex tex="v = \sqrt{v_0^2 + 2gh} = 15\ \text{m/s}" />。

</div>

<div v-click="2">

（2）与 <Latex tex="v_0" />、<Latex tex="h" /> 有关（B、D），与 <Latex tex="m" />、仰角无关（A、C）。

</div>

---
title: 练习 弹簧弹起的小球
clicks: 3
layout: exercise-split
class: gap-tight
---
<template v-slot:stem>

小球压在弹簧上至 A，松手后经 B（原长）升至最高点 C，阻力可忽略。<Latex tex="m = 0.2\ \text{kg}" />、<Latex tex="h_{AB} = 0.1\ \text{m}" />、<Latex tex="h_{BC} = 0.2\ \text{m}" />、<Latex tex="g = 10\ \text{m/s}^2" />。求能量转化、A 处弹性势能、C 处动能。

</template>

<template v-slot:fig>

<SpringBallThreePointsSvg />

</template>

<div v-click="1">

（1）A 至 B：弹性势能 → 动能 + 重力势能；B 至 C：动能 → 重力势能。

</div>

<div v-click="2">

（2）A 至 C 全程只有重力与弹力做功（阻力可忽略），机械能守恒。

</div>

<div v-click="3">

A 处 <Latex tex="E_p = mg(h_{AB} + h_{BC}) = 0.6\ \text{J}" />，C 处 <Latex tex="E_k = 0" />。

</div>

---
title: 与动能定理的辨析
clicks: 4
---
<div class="page-grow flex flex-col">

<div class="ask">

动能定理和机械能守恒定律，分别管什么？

</div>

<div v-click="1">

<b>动能定理</b>：合力做的功等于动能的变化 <Latex tex="W = E_{k2} - E_{k1}" />，对任何过程都成立。

</div>

<div v-click="2">

除重力（系统内弹力）外<b>其他力</b>做的功，等于<b>机械能</b>的变化 <Latex tex="W' = E_2 - E_1" />。

</div>

<div v-click="3">

其他力不做功时机械能就不变——这正是守恒条件。

</div>

<div class="tip-hint" v-click="4">

弹簧的弹性势能不算在物体身上：以<b>物体</b>为研究对象，弹簧弹力是外力，它做功会改变物体的机械能；把弹簧一起算进<b>系统</b>，弹力成为内力，系统的机械能才可能守恒。

</div>

</div>

---
title: 小结
clicks: 3
---
<div class="page-grow flex flex-col">
<div style="max-width: 75%; margin: 0 auto;">
<EnergyFlowSvg />
</div>

<div class="grid" style="grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr) minmax(0, 0.95fr); gap: 0.8rem; text-wrap: balance;" v-click="1">
<div><b>一个条件</b>：只有重力（或系统内弹力）做功。</div>
<div><b>一个等式</b>：<Latex tex="E_{k2} + E_{p2} = E_{k1} + E_{p1}" /></div>
<div><b>一种视角</b>：只看初状态和末状态。</div>
</div>

<div v-click="2">
不必考虑两个状态之间过程的细节——这比直接用牛顿定律方便。
</div>

<div class="important-hint" v-click="3">
下一节用打点计时器和气垫导轨，亲手验证机械能守恒定律。
</div>
</div>

---
layout: course-cover
chapter-no: "8.4"
chapter: 第八章 机械能守恒定律
lesson: 第二课时
title: 系统机械能守恒
subtitle: 选对系统 · 找速度关系 · 看能量转移
---

<CoverDecorationSvg />

---
title: 用绳连接的两物体
clicks: 3
layout: exercise-split
class: ce-tight
---
<template v-slot:stem>

A、B 用轻绳跨过光滑定滑轮连接，<Latex tex="m_A=2\ \text{kg}" />、<Latex tex="m_B=1\ \text{kg}" />。由静止释放，A 下降、B 上升，阻力不计。单独看 A，A 的机械能守恒吗？把 A、B 看成系统呢？

</template>

<template v-slot:fig>

<PulleySystemSvg />

</template>

<div v-click="1">

绳不可伸长：<Latex tex="v_A=v_B=v" />。绳对 A 做负功、对 B 做正功。

</div>

<div v-click="2">

单独看 A（或 B）：有绳的拉力做功，A（或 B）的机械能变化。

</div>

<div v-click="3">

系统：两段绳的拉力做功之和为零，只有重力做功，系统机械能守恒；A 减少的机械能等于 B 增加的机械能。

</div>

---
title: 连接体的机械能账
clicks: 4
---
<div class="page-grow ce-page">
<div class="ask">

A 质量为 2 kg、B 质量为 1 kg，从静止释放。A 下降 0.20 m 时，速度多大？系统的机械能怎样变化？

</div>
<div class="ce-page-grid">
<ConnectedEnergyLab :play="$clicks >= 1" :reveal="$clicks >= 4" />
<div class="ce-steps">
<div v-click="1">

绳不可伸长：<Latex tex="v_A=v_B=v" />。

</div>
<div v-click="2">

以 A、B 为系统，只有重力做功：<Latex tex="(m_A-m_B)gh=\dfrac{1}{2}(m_A+m_B)v^2" />。

</div>
<div v-click="3">

代入得 <Latex tex="v\approx1.15\ \text{m/s}" />。

</div>
<div v-click="4">

系统机械能不变；A 的机械能减少、B 的机械能增加，能量在两者之间转移。

</div>
</div>
</div>
</div>

---
title: 轻杆连接的两球
clicks: 3
layout: exercise-split
class: ce-tight
---
<template v-slot:stem>

质量分别为 <Latex tex="m_A=1\ \text{kg}" />、<Latex tex="m_B=3\ \text{kg}" /> 的 A、B 两球固定在轻杆两端，杆可绕中点 <Latex tex="O" /> 在竖直平面内无摩擦转动，球到 <Latex tex="O" /> 的距离 <Latex tex="r=0.2\ \text{m}" />。杆从水平位置由静止释放，转到竖直位置时，两球速度多大？

</template>

<template v-slot:fig>

<RodSystemSvg :show-end="$clicks >= 1" />

</template>

<div v-click="1">

同轴转动、半径相等：<Latex tex="v_A=v_B=v" />；杆对两球做功的代数和为零。

</div>

<div v-click="2">

系统只有重力做功：<Latex tex="\Delta E_{p\text{减}}=(m_B-m_A)gr=4\ \text{J}" />，<Latex tex="\Delta E_k=\dfrac{1}{2}(m_A+m_B)v^2" />。

</div>

<div v-click="3">

得 <Latex tex="v=\sqrt{2}\ \text{m/s}\approx1.41\ \text{m/s}" />；<Latex tex="\Delta E_A=+3\ \text{J}" />，<Latex tex="\Delta E_B=-3\ \text{J}" />。

</div>

---
title: 弹簧连接的系统
clicks: 3
layout: exercise-split
class: ce-tight
---
<template v-slot:stem>

A、B 质量均为 1 kg，轻弹簧两端分别与 A、B 相连，放在光滑水平面上。压缩弹簧后由静止释放，弹簧恢复原长时，A、B 的动能怎样变化？系统的机械能守恒吗？

</template>

<template v-slot:fig>

<SpringSystemSvg />

</template>

<div v-click="1">

系统 = A + B + 弹簧；压缩时，弹性势能属于系统。

</div>

<div v-click="2">

系统内只有弹簧弹力做功：<Latex tex="E_{kA}+E_{kB}+E_{p\text{弹}}=\text{常量}" />。

</div>

<div v-click="3">

恢复原长时 <Latex tex="E_{p\text{弹}}" /> 最小，A、B 的动能最大；两球质量相等，速度大小相等。

</div>

---
title: 系统机械能守恒的解题顺序
clicks: 5
---
<div class="page-grow sys-method">
<div class="ask">

列系统机械能守恒式，先干什么？

</div>
<div class="method-grid">
<div class="method-item" v-click="1">
<span class="method-no">1</span>
<div><b>选系统</b>：把发生能量转化的物体都纳入；弹簧也属于系统。</div>
</div>
<div class="method-item" v-click="2">
<span class="method-no">2</span>
<div><b>判条件</b>：只有重力、系统内弹力做功，其他力做功为零。</div>
</div>
<div class="method-item" v-click="3">
<span class="method-no">3</span>
<div><b>找联系</b>：绳不可伸长，两端沿绳速度相等；同轴转动，角速度相等。</div>
</div>
<div class="method-item" v-click="4">
<span class="method-no">4</span>
<div><b>列等式</b>：<Latex tex="E_{k1}+E_{p1}=E_{k2}+E_{p2}" /> 或 <Latex tex="\Delta E_k=-\Delta E_p" />。</div>
</div>
</div>
<div class="warn-hint" v-click="5">

单独看 A，A 的机械能减少，不代表系统机械能不守恒；轻杆、绳的力做功之和为 0，弹簧的势能也属于系统。

</div>
</div>

---
layout: course-cover
chapter-no: "8.4"
chapter: 第八章 机械能守恒定律
lesson: 第三课时
title: 功能关系与摩擦生热
subtitle: 功是能量转化的量度 · 摩擦生热算相对位移
---

<CoverDecorationSvg />

---
title: 传送带上的摩擦生热
clicks: 3
---
<div class="page-grow fb-page">
<div class="ask">

传送带以 <Latex tex="u=2\ \text{m/s}" /> 向右匀速运动。把 <Latex tex="m=1\ \text{kg}" /> 的物块轻放在带上，<Latex tex="\mu=0.2" />，<Latex tex="g=10\ \text{m/s}^2" />。共速前摩擦生热多少？

</div>
<div class="fb-grid">
<div class="fb-figure">
<BeltHeatLab
  :play="$clicks >= 1"
  :show-displacements="$clicks >= 2"
  :show-heat="$clicks >= 3"
/>
</div>
<div class="fb-steps">
<div v-click="1">

物块受滑动摩擦力 <Latex tex="f=\mu mg=2\ \text{N}" />，<Latex tex="a=\mu g=2\ \text{m/s}^2" />，<Latex tex="t=u/a=1\ \text{s}" />。

</div>
<div v-click="2">

<Latex tex="s_{\text{物}}=\tfrac{1}{2}at^2=1\ \text{m}" />，<Latex tex="s_{\text{带}}=ut=2\ \text{m}" />，相对位移 <Latex tex="\Delta s_{\text{相对}}=1\ \text{m}" />。

</div>
<div v-click="3">

<Latex tex="Q=f\Delta s_{\text{相对}}=2\ \text{J}" />。一对摩擦力做功代数和为 <Latex tex="-2\ \text{J}" />；物块增动能 <Latex tex="2\ \text{J}" />，电动机输入 <Latex tex="4\ \text{J}" />＝物块动能 <Latex tex="2\ \text{J}" />＋内能 <Latex tex="2\ \text{J}" />。

</div>
</div>
</div>
</div>

---
title: 功与能量变化的对应关系
clicks: 2
---
<div class="page-grow fb-table-page">
<div class="ask">

力做的功，分别对应哪种能量变化？

</div>
<div class="fb-table-wrap" v-click="1">
<table class="fb-table">
<thead><tr><th>做功的过程</th><th>能量变化</th><th>关系式</th></tr></thead>
<tbody>
<tr><td>重力做功</td><td>重力势能</td><td><Latex tex="W_G=-\Delta E_p" /></td></tr>
<tr><td>弹簧弹力做功</td><td>弹性势能</td><td><Latex tex="W_{\text{弹}}=-\Delta E_{p\text{弹}}" /></td></tr>
<tr><td>合力做功</td><td>动能</td><td><Latex tex="W_{\text{合}}=\Delta E_k" /></td></tr>
<tr><td>除重力、系统内弹力外的其他力做功</td><td>机械能</td><td><Latex tex="W_{\text{其他}}=\Delta E" /></td></tr>
<tr><td>一对滑动摩擦力做功的代数和</td><td>内能</td><td><Latex tex="Q=-W_{f\text{总}}=f\Delta s_{\text{相对}}" /></td></tr>
</tbody>
</table>
</div>
<div class="tip-hint" v-click="2">

功是能量转化的量度。列式前先分清：哪个力做功，改变哪种能。

</div>
</div>

---
title: 两本能量账
clicks: 3
---
<div class="page-grow flex flex-col">
<div class="ask">

系统机械能守恒与功能关系，各回答什么问题？

</div>
<div class="half-grid" v-click="1">
<div>
<div class="mini-title">系统机械能守恒</div>
<div>选系统 → 判条件 → 找速度关系 → 列初末等式。</div>
</div>
<div>
<div class="mini-title">功能关系</div>
<div>其他力做功等于机械能的变化；一对滑动摩擦力做功的代数和为 <Latex tex="-Q" />。</div>
</div>
</div>
<div v-click="2">

摩擦生热：<Latex tex="Q=f\Delta s_{\text{相对}}" />。相对位移是两个接触面之间相对滑动的距离。

</div>
<div class="tip-hint" v-click="3">

机械能守恒看系统，摩擦生热看相对位移。

</div>
</div>
