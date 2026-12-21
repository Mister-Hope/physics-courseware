---
theme: default
title: "动量守恒定律"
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
chapter-no: "1.3"
chapter: "第一章 动量守恒定律"
subtitle: "相互作用的两个物体，总动量怎样变化"
---

<CoverDecorationSvg />

---
title: "碰撞前后的总动量"
clicks: 2
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">光滑水平面上，B 追上 A 后，两车总动量会变吗？</div>
<CollisionSvg :state="$clicks === 0 ? 'before' : $clicks === 1 ? 'during' : 'after'" />
<div v-click="2" class="tip-hint">分别对 A、B 用动量定理，比较 <Latex tex="p" /> 与 <Latex tex="p'" />。</div>
</div>

---
title: "把动量定理用在 A、B 上"
clicks: 4
---

# 把动量定理用在 A、B 上

<div class="page-grow">
<div class="ask">分别对 A、B 用动量定理，怎样消去 <Latex tex="F_1" />、<Latex tex="F_2" /> 和 <Latex tex="\Delta t" />？</div>
<div class="o13-derive-grid">
<div class="o13-eq-panel">
<div class="o13-eq-row" v-click="1"><span class="o13-eq-tag">对 A</span><div class="o13-eq"><Latex tex="F_1\Delta t=m_1v_1'-m_1v_1" /></div></div>
<div class="o13-eq-row" v-click="1"><span class="o13-eq-tag">对 B</span><div class="o13-eq"><Latex tex="F_2\Delta t=m_2v_2'-m_2v_2" /></div></div>
</div>
<div class="divider-l o13-chain">
<div v-click="2">牛顿第三定律：<Latex tex="F_1=-F_2" /></div>
<div v-click="2">作用时间相同：<Latex tex="F_1\Delta t=-F_2\Delta t" /></div>
<div v-click="3"><Latex tex="m_1v_1'-m_1v_1=-(m_2v_2'-m_2v_2)" /></div>
<div v-click="4" class="o13-result"><Latex tex="m_1v_1'+m_2v_2'=m_1v_1+m_2v_2" /></div>
<div v-click="4">碰撞后的总动量等于碰撞前的总动量。</div>
</div>
</div>
<div class="tip-hint" v-click="4">这个关系对相互作用过程中任意两个时刻都成立。</div>
</div>

---
title: "系统、内力与外力"
clicks: 4
---

<div class="page-grow page-grow-tight">
<div class="ask">把 A、B 看成一个整体：哪些力是内力？哪些力是外力？</div>
<div class="o13-sys-grid">
<div class="o13-sys-fig"><CollisionSvg state="during" :show-system="$clicks >= 1" /></div>
<div class="o13-sys-defs stack-tight">
<div class="o13-def" v-click="1"><span class="o13-def-term">系统</span>：由相互作用的物体构成的整体。</div>
<div class="o13-def" v-click="2"><span class="o13-def-term">内力</span>：系统内物体间的作用力，如 <Latex tex="F_1" />、<Latex tex="F_2" />。</div>
<div class="o13-def" v-click="3"><span class="o13-def-term">外力</span>：系统外物体施加的力，如重力和支持力。</div>
</div>
</div>
<div v-click="4">
<DefinitionBox class="o13-law" term="动量守恒定律">
如果一个系统不受外力，或者所受外力的矢量和为 0，这个系统的总动量保持不变。
<div class="o13-law-eq"><Latex tex="m_1v_1'+m_2v_2'=m_1v_1+m_2v_2" /></div>
</DefinitionBox>
</div>
</div>

---
title: "动量守恒的条件"
clicks: 5
---

# 动量守恒的条件

<div class="page-grow">
<div class="ask">系统受到外力时，动量还可能守恒吗？</div>
<div class="o13-cond-grid">
<div class="o13-cond" v-click="1">
<div class="o13-cond-title">不受外力</div>
<div class="o13-cond-body">系统与外界没有相互作用。</div>
</div>
<div class="o13-cond" v-click="2">
<div class="o13-cond-title">合外力为零</div>
<div class="o13-cond-body">系统所受外力的矢量和为 0。</div>
</div>
<div class="o13-cond" v-click="3">
<div class="o13-cond-title">近似守恒</div>
<div class="o13-cond-body">碰撞、爆炸时，内力远大于外力，可忽略外力。</div>
</div>
<div class="o13-cond" v-click="4">
<div class="o13-cond-title">某一方向守恒</div>
<div class="o13-cond-body">外力的矢量和在该方向为 0，该方向动量守恒。</div>
</div>
</div>
<div class="tip-hint" v-click="5">守恒的是系统总动量，系统内各物体的动量可以改变。动量是矢量，列式前先规定正方向。</div>
</div>

---
title: "碰撞前后，动量怎样分配"
clicks: 1
---

<div class="page-grow">
<div class="ask">A 的质量为 <Latex tex="2\ \text{kg}" />，B 的质量为 <Latex tex="3\ \text{kg}" />；A 以 <Latex tex="4\ \text{m/s}" /> 撞上静止的 B。碰后 A 的速度变小，它减少的动量去哪了？</div>
<MomentumLab />
</div>

---
title: "静止的两车被弹开"
clicks: 3
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">光滑水平面上，两车被弹簧弹开后，总动量会增加吗？</div>
<SpringCartsSvg />
<div v-click="1">系统所受外力：重力与支持力平衡，合外力为 0。</div>
<div v-click="2">两车动量大小相等、方向相反，总动量仍为 0。</div>
<div v-click="3" class="tip-hint">系统内物体间的内力成对出现、方向相反，不改变系统的总动量。</div>
</div>

---
title: "某一方向上的动量守恒"
clicks: 3
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">光滑水平面上，小球沿斜面下滑。系统总动量守恒吗？</div>
<div class="o13-wedge-grid">
<div class="o13-wedge-fig"><WedgeBallSvg :show-velocity="$clicks >= 1" /></div>
<div class="o13-wedge-text stack-tight">
<div v-click="1">水平方向：系统不受水平外力，水平方向动量守恒。小球向右的动量增加多少，斜面体向左的动量就增加多少。</div>
<div v-click="2">竖直方向：小球有向下的加速度，系统所受合外力不为 0，竖直方向动量不守恒。</div>
<div v-click="3" class="tip-hint">系统总动量不守恒，但在水平方向动量守恒。</div>
</div>
</div>
</div>

---
layout: exercise-split
title: "例题：货车碰撞后连接在一起"
clicks: 3
---

<template v-slot:stem>

质量 <Latex tex="m_1=1.8\times10^4\ \text{kg}" /> 的货车在平直轨道上以 <Latex tex="v_1=2\ \text{m/s}" /> 的速度行驶，与前方静止、质量 <Latex tex="m_2=2.2\times10^4\ \text{kg}" /> 的货车碰撞后连接在一起。求碰后两车的共同速度。

</template>

<template v-slot:fig>

<TruckCollisionSvg />

</template>

<div class="stack-tight o13-solve">
<div v-click="1">碰撞中内力远大于轨道摩擦力，可认为系统在水平方向动量守恒。</div>
<div v-click="2">以 <Latex tex="v_1" /> 的方向为正方向：<Latex tex="m_1v_1=(m_1+m_2)v" /></div>
<div v-click="3"><Latex tex="v=\dfrac{m_1v_1}{m_1+m_2}=\dfrac{1.8\times10^4\times2}{1.8\times10^4+2.2\times10^4}" /><br /><Latex tex="=\dfrac{3.6\times10^4}{4.0\times10^4}\ \text{m/s}=0.9\ \text{m/s}" /></div>
<div v-click="3">方向与 <Latex tex="v_1" /> 相同，即向右。</div>
</div>

---
layout: exercise-split
title: "例题：火箭炸裂"
clicks: 3
---

<template v-slot:stem>

质量为 <Latex tex="m" /> 的火箭以速度 <Latex tex="v" /> 沿水平方向飞行，某时刻炸裂成两部分。质量为 <Latex tex="m_1" /> 的部分沿与 <Latex tex="v" /> 相反的方向飞去，速度为 <Latex tex="v_1" />。求另一部分的速度 <Latex tex="v_2" />。

</template>

<template v-slot:fig>

<RocketBurstSvg />

</template>

<div class="stack-tight o13-solve">
<div v-click="1">炸裂过程中重力远小于内力，可近似认为系统动量守恒。</div>
<div v-click="2">以 <Latex tex="v" /> 的方向为正方向，<Latex tex="v_1" /> 取负值：<Latex tex="mv=m_1v_1+(m-m_1)v_2" /></div>
<div v-click="3"><Latex tex="v_2=\dfrac{mv-m_1v_1}{m-m_1}>0" /></div>
<div v-click="3">所以另一部分仍沿原来的方向飞行。</div>
</div>

---
layout: exercise-split
title: "练习：冰面上互推"
clicks: 3
---

<template v-slot:stem>

甲、乙两人静止在光滑的冰面上，甲的质量为 <Latex tex="45\ \text{kg}" />，乙的质量为 <Latex tex="50\ \text{kg}" />。甲推乙后，两人向相反方向滑去。求甲、乙的速度大小之比。

</template>

<div class="stack-tight o13-solve">
<div v-click="1">两人组成的系统所受合外力为 0，总动量守恒，仍为 0。</div>
<div v-click="2">设甲、乙的速度大小分别为 <Latex tex="v_{\text{甲}}" />、<Latex tex="v_{\text{乙}}" />，以甲运动的方向为正方向：<Latex tex="0=m_{\text{甲}}v_{\text{甲}}-m_{\text{乙}}v_{\text{乙}}" /></div>
<div v-click="3">所以 <Latex tex="\dfrac{v_{\text{甲}}}{v_{\text{乙}}}=\dfrac{m_{\text{乙}}}{m_{\text{甲}}}=\dfrac{50}{45}=\dfrac{10}{9}" />，质量大的乙速度小。</div>
</div>

---
layout: exercise-split
title: "练习：相向碰撞后的质量比"
clicks: 3
---

<template v-slot:stem>

甲、乙两物体沿同一直线相向运动，甲的速度是 <Latex tex="6\ \text{m/s}" />，乙的速度是 <Latex tex="2\ \text{m/s}" />。碰撞后两物体都沿各自原方向的反方向运动，速度大小都是 <Latex tex="4\ \text{m/s}" />。求甲、乙两物体的质量之比。

</template>

<div class="stack-tight o13-solve">
<div v-click="1">碰撞过程中系统动量守恒。取甲原来运动的方向为正方向。</div>
<div v-click="2"><Latex tex="6m_{\text{甲}}-2m_{\text{乙}}=-4m_{\text{甲}}+4m_{\text{乙}}" /></div>
<div v-click="3"><Latex tex="10m_{\text{甲}}=6m_{\text{乙}}" />，所以 <Latex tex="m_{\text{甲}}:m_{\text{乙}}=3:5" />。</div>
</div>

---
title: "课堂小结"
clicks: 0
---

# 课堂小结

<div class="page-grow">
<div class="three-col">
<div class="card">
<div class="mini-title">动量守恒定律</div>
<div class="summary-line"><Latex tex="m_1v_1'+m_2v_2'=m_1v_1+m_2v_2" /></div>
<div>系统不受外力，或所受外力的矢量和为 0 时，总动量保持不变。</div>
</div>
<div class="card">
<div class="mini-title">适用条件</div>
<div>内力远大于外力时，碰撞、爆炸可近似守恒；某方向合外力为 0，该方向也可守恒。</div>
<div>动量是矢量，列式前先规定正方向。</div>
</div>
<div class="card">
<div class="mini-title">普适性与方法</div>
<div>只涉及始末状态，与过程中力的细节无关；高速、微观领域仍成立。</div>
<div>定系统 → 判守恒 → 定正方向 → 列 <Latex tex="p'=p" />。</div>
</div>
</div>
<div class="tip-hint">系统总动量守恒时，系统内单个物体的动量可以改变。</div>
</div>
