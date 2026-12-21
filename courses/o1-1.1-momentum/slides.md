---
theme: default
title: "动量"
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
chapter-no: "1.1"
chapter: "第一章 动量守恒定律"
subtitle: "第一课时"
---

<CoverDecorationSvg />

---
clicks: 1
title: "碰撞后 B 摆多高"
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">把 A 释放，与静止的 B 碰撞，B 能摆到多高？换成更重的 C 呢？</div>
<PendulumCollisionLab :step="$clicks" />
<div class="tip-hint o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">质量不等时，B 摆得更高，碰撞前后两球的速度之和也变了。碰撞中哪个量可能保持不变？</div>
</div>

---
clicks: 2
title: "碰撞中的不变量"
---

<div class="page-grow page-grow-tight">
<div class="ask">两辆小车碰后粘在一起。分别计算两个总量，哪个在碰撞前后基本不变？</div>
<CollisionDataLab :step="$clicks" />
<div class="tip-hint o11-reveal" :class="{ 'o11-hidden': $clicks < 2 }">动能之和明显减小；在实验误差范围内，保持不变的是 <Latex tex="mv" /> 之和。</div>
</div>

---
clicks: 1
title: "动量"
---

# 动量

<div class="page-grow page-grow-tight">
<div class="ask">在碰撞中保持不变的 <Latex tex="mv" />，物理学怎样定义它？</div>
<div class="split-wide-left">
<div class="stack-tight o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">
<DefinitionBox term="动量" tone="gold">
<div>物体的质量 <Latex tex="m" /> 与速度 <Latex tex="v" /> 的乘积，叫作物体的<span class="def-term">动量</span>，用 <Latex tex="p" /> 表示：<Latex tex="p=mv" />。</div>
</DefinitionBox>
<div class="tip-hint">动量是矢量，方向与速度方向相同；单位是 <Latex tex="\text{kg·m/s}" />。</div>
</div>
<MomentumVectorSvg :show-p="$clicks >= 1" />
</div>
</div>

---
clicks: 2
title: "一维动量的正负号"
---

# 一维动量

<div class="page-grow page-grow-tight">
<div class="ask">取东为正方向。<Latex tex="m=2\ \text{kg}" /> 的物体以 <Latex tex="3\ \text{m/s}" /> 向东、向西运动，动量怎样表示？</div>
<div class="split-wide-left">
<MomentumSignSvg :show-p="$clicks >= 1" />
<div class="stack-tight">
<div class="o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">取东为正方向。</div>
<div class="o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">向东：<Latex tex="v=3\ \text{m/s}" /></div>
<div class="o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }"><Latex tex="p=mv=2\times3=+6\ \text{kg·m/s}" /></div>
<div class="o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">向西：<Latex tex="v=-3\ \text{m/s}" /></div>
<div class="o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }"><Latex tex="p=mv=2\times(-3)=-6\ \text{kg·m/s}" /></div>
<div class="tip-hint o11-reveal" :class="{ 'o11-hidden': $clicks < 2 }">一维运动中，先规定正方向，再用正负号表示动量的方向。</div>
</div>
</div>
</div>

---
layout: exercise-split
title: "例题：钢球撞墙"
clicks: 3
---

<template v-slot:stem>

一个质量为 <Latex tex="0.1\ \text{kg}" /> 的钢球，以 <Latex tex="6\ \text{m/s}" /> 的速度水平向右运动，碰到坚硬墙壁后，以 <Latex tex="6\ \text{m/s}" /> 的速度水平向左反弹。求钢球碰撞前后的动量变化量。

</template>

<template v-slot:fig>

<WallReboundSvg :show-p="$clicks >= 1" :show-p-after="$clicks >= 2" />

</template>

<div class="stack-tight">
<div v-click="1">取水平向右为正方向。</div>
<div v-click="1"><Latex tex="p=mv=0.1\times6=0.6\ \text{kg·m/s}" /></div>
<div v-click="2">碰后 <Latex tex="v'=-6\ \text{m/s}" />，<Latex tex="p'=mv'=-0.6\ \text{kg·m/s}" /></div>
<div v-click="2"><Latex tex="\Delta p=p'-p=-1.2\ \text{kg·m/s}" /></div>
<div v-click="3">负号表示 <Latex tex="\Delta p" /> 的方向水平向左。</div>
</div>

---
layout: exercise-split
title: "练习：速度反向"
clicks: 3
---

<template v-slot:stem>

质量为 <Latex tex="2\ \text{kg}" /> 的物体，速度由向东的 <Latex tex="3\ \text{m/s}" /> 变为向西的 <Latex tex="3\ \text{m/s}" />。它的动量和动能是否发生变化？如果发生变化，变化量各是多少？

</template>

<template v-slot:fig>

<VelocityFlipSvg :show-p="$clicks >= 1" />

</template>

<div class="stack-tight">
<div v-click="1">取东为正方向：<Latex tex="p=mv=2\times3=+6\ \text{kg·m/s}" />，<Latex tex="p'=mv'=2\times(-3)=-6\ \text{kg·m/s}" /></div>
<div v-click="2"><Latex tex="\Delta p=p'-p=-12\ \text{kg·m/s}" />，方向向西。</div>
<div v-click="3"><Latex tex="E_{\mathrm{k}}=\tfrac12mv^2=9\ \text{J}" />，动能不变。</div>
<div class="tip-hint" v-click="3">速度方向改变：动量改变，动能不变。</div>
</div>

---
clicks: 2
title: "动量与动能"
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">动量和动能，有哪些区别和联系？</div>
<div class="half-grid">
<div class="card">
<div class="mini-title">动量 <Latex tex="p=mv" /></div>
<div class="mini-note">矢量，方向与速度方向相同；单位 <Latex tex="\text{kg·m/s}" />。</div>
</div>
<div class="card">
<div class="mini-title">动能 <Latex tex="E_{\mathrm{k}}=\tfrac12mv^2" /></div>
<div class="mini-note">标量，只有大小；单位 <Latex tex="\text{J}" />。</div>
</div>
</div>
<div class="card o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">
<div class="mini-note">由 <Latex tex="p=mv" /> 得 <Latex tex="v=\dfrac{p}{m}" />，代入 <Latex tex="E_{\mathrm{k}}=\tfrac12mv^2" />：</div>
<div class="mini-title"><Latex tex="E_{\mathrm{k}}=\dfrac{p^2}{2m}" />，也可写成 <Latex tex="p=\sqrt{2mE_{\mathrm{k}}}" /></div>
</div>
<div class="tip-hint o11-reveal" :class="{ 'o11-hidden': $clicks < 2 }">动量相同时，质量不同的物体动能不一定相同；速度方向改变时，动量改变，动能不变。</div>
</div>

---
clicks: 1
title: "改变质量或速度"
---

# 改变质量或速度

<div class="page-grow page-grow-tight">
<div class="ask">质量或速度改变时，<Latex tex="p" /> 与 <Latex tex="E_{\mathrm{k}}" /> 怎样变化？</div>
<MomentumSlider />
<div class="tip-hint o11-reveal" :class="{ 'o11-hidden': $clicks < 1 }">速度变为原来的 2 倍：<Latex tex="p" /> 变为 2 倍，<Latex tex="E_{\mathrm{k}}" /> 变为 4 倍；质量变为原来的 2 倍：两者都变为 2 倍。</div>
</div>

---
layout: exercise-split
title: "练习：动量与动能的求和"
clicks: 3
---

<template v-slot:stem>

A 物体质量 <Latex tex="2\ \text{kg}" />，速度 <Latex tex="3\ \text{m/s}" />，方向向东；B 物体质量 <Latex tex="3\ \text{kg}" />，速度 <Latex tex="4\ \text{m/s}" />，方向向西。它们动量的矢量和是多少？动能之和是多少？

</template>

<template v-slot:fig>

<MomentumSumSvg :show-p="$clicks >= 1" :show-sum="$clicks >= 2" />

</template>

<div class="stack-tight">
<div v-click="1">取东为正方向：</div>
<div v-click="1"><Latex tex="p_A=+6\ \text{kg·m/s}" /></div>
<div v-click="1"><Latex tex="p_B=-12\ \text{kg·m/s}" /></div>
<div v-click="2"><Latex tex="p_A+p_B=-6\ \text{kg·m/s}" />，方向向西。</div>
<div v-click="3"><Latex tex="E_{\mathrm{k}}=E_{\mathrm{k}A}+E_{\mathrm{k}B}=9\ \text{J}+24\ \text{J}=33\ \text{J}" /></div>
</div>

---
layout: focus-question
title: "做一做：接气球"
clicks: 2
---

<template v-slot:icon>
<mdi-balloon />
</template>

把充气到直径约 <Latex tex="1\ \text{m}" /> 的大气球，以某一速度水平投向你，请你接住；把气放掉后气球变得很小，再以相同的速度投给你。两次体验有什么不同？为什么？
<template v-slot:hint>
两次投来的速度相同，气球的质量不同。
</template>
<template v-slot:answer>
大气球质量大，速度相同时动量大；接住它时速度同样减到 0，要改变的动量更大。
</template>

---
clicks: 0
title: "课堂小结"
---

# 课堂小结

<div class="page-grow">
<div class="three-col">
<div class="card">
<div class="mini-title">动量</div>
<div class="summary-line"><Latex tex="p=mv" /></div>
<div>矢量，方向与 <Latex tex="v" /> 相同；一维运动中用正负号表示方向。</div>
</div>
<div class="card">
<div class="mini-title">动量的变化量</div>
<div class="summary-line"><Latex tex="\Delta p=p'-p=m\Delta v" /></div>
<div>先规定正方向，再代入带符号的 <Latex tex="p" />。</div>
</div>
<div class="card">
<div class="mini-title">动量与动能</div>
<div class="summary-line"><Latex tex="E_{\mathrm{k}}=\dfrac{p^2}{2m}" /></div>
<div class="summary-line"><Latex tex="p=\sqrt{2mE_{\mathrm{k}}}" /></div>
<div>动量变化时，动能不一定变化。</div>
</div>
</div>
<div class="tip-hint"><Latex tex="\Delta p" /> 的方向与 <Latex tex="\Delta v" /> 的方向相同。</div>
</div>
