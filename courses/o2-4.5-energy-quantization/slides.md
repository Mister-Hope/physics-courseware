---
theme: default
title: "能量量子化"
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
chapter-no: "4.5"
chapter: "第四章 电磁振荡与电磁波"
subtitle: "从黑体辐射到能级跃迁"
---

<CoverDecorationSvg />

---
layout: base-flex
title: "铁块为什么由暗红变到黄白"
clicks: 2
---

<div class="page-grow">

<div class="ask-lead">把铁块投进火炉：起初只是发热，并不发光；温度升高后，它慢慢变红，依次呈现暗红、赤红、橘红，直至黄白色。这是为什么？</div>

<div class="figure" v-click="1"><IronColorSwatches /></div>

<DefinitionBox v-click="2" term="热辐射" tone="gold">我们周围的一切物体都在辐射电磁波，这种辐射与物体的温度有关，叫作<span class="def-term">热辐射</span>。物体在室温时，热辐射的主要成分是波长较长的电磁波，不能引起人的视觉。</DefinitionBox>

</div>

---
layout: base-flex
title: "黑体"
clicks: 3
---

<div class="page-grow page-grow-tight">

<div class="ask">研究热辐射时，人们为什么特别注意黑体？</div>

<div class="split-wide">

<div class="figure" v-click="1"><BlackbodyCavitySvg /></div>

<div class="stack">

<div v-click="1">物体表面还会吸收和反射外界射来的电磁波。</div>

<DefinitionBox v-click="2" term="黑体" tone="blue">如果某种物体能够完全吸收入射的各种波长的电磁波而不发生反射，这种物体就叫作<span class="def-term">黑体</span>。黑体虽然不反射电磁波，但是却可以向外辐射电磁波。</DefinitionBox>

</div>

</div>

<div class="tip-hint" v-click="3">黑体辐射电磁波的强度按波长的分布只与它的温度有关。</div>

</div>

---
layout: base-flex
title: "黑体辐射的强度分布"
clicks: 2
---

<div class="page-grow page-grow-tight">

<div class="ask">温度升高时，黑体辐射的强度分布怎样变化？</div>

<BlackbodySpectrumLab />

<div class="o145-observations">

<div class="o145-observation" v-click="1"><mdi-trending-up class="icon-md" />温度升高，各波长的辐射强度都增大。</div>

<div class="o145-observation" v-click="2"><mdi-arrow-left-bold class="icon-md" />辐射强度的峰值向短波方向移动。</div>

</div>

</div>

---
layout: base-flex
title: "能量子"
clicks: 3
---

# 能量子

<div class="page-grow">

<div class="ask">按经典理论，带电微粒的能量可以连续变化。为了解释黑体辐射，普朗克提出了什么假设？</div>

<DefinitionBox v-click="1" term="能量子" tone="gold">1900 年底，普朗克作出大胆假设：振动着的带电微粒的能量只能是某一最小能量值 <Latex tex="\varepsilon" /> 的整数倍——可能是 <Latex tex="\varepsilon" />、<Latex tex="2\varepsilon" />、<Latex tex="3\varepsilon" />…… 这个不可再分的最小能量值叫作<span class="def-term">能量子</span>。</DefinitionBox>

<div class="o145-eqband" v-click="2">
<Latex tex="\varepsilon = h\nu" display />
<div class="o145-constant"><Latex tex="h = 6.626\times 10^{-34}\ \text{J}\cdot\text{s}" /></div>
</div>

<div class="tip-hint" v-click="3">频率越高，能量子越大。宏观物体能量的“连续”只是量子化程度极不明显的表象。</div>

</div>

---
layout: base-flex
title: "光子"
clicks: 2
---

# 光子

<div class="page-grow">

<div class="ask">爱因斯坦把能量子假设推广到光，提出了什么？</div>

<DefinitionBox v-click="1" term="光子" tone="blue">爱因斯坦把能量子假设进行了推广：电磁场本身就是不连续的，光本身就是由一个个不可分割的能量子组成的；频率为 <Latex tex="\nu" /> 的光的能量子为 <Latex tex="h\nu" />。这些能量子后来被叫作<span class="def-term">光子</span>。</DefinitionBox>

<div class="o145-eqband" v-click="2">
<Latex tex="E = N h\nu" display />
<div class="o145-equation-note"><Latex tex="N" /> 个频率为 <Latex tex="\nu" /> 的光子的总能量</div>
</div>

</div>

---
layout: base-flex
title: "不同频率的光子能量"
clicks: 1
---

<div class="page-grow page-grow-tight">

<div class="ask">光的频率不同，光子的能量怎样变化？</div>

<div class="figure"><PhotonEnergyLab /></div>

<div class="tip-hint" v-click="1">光子的能量 <Latex tex="\varepsilon = h\nu" />：频率越高，能量越大，对应的波长越短。</div>

</div>

---
layout: base-flex
title: "能级"
clicks: 3
---

# 能级

<div class="page-grow">

<div class="ask">原子由带电微粒组成——它的能量也是连续的吗？</div>

<div class="split-wide">

<div class="figure" v-click="2"><EnergyLevelDiagram :step="$clicks - 1" /></div>

<div class="stack">

<DefinitionBox v-click="1" term="能级" tone="gold">微观世界中能量取分立值的观念也适用于原子系统：原子的能量是量子化的，这些量子化的能量值叫作<span class="def-term">能级</span>。</DefinitionBox>

<div v-click="3">通常情况下，原子处于能量最低的状态，这是最稳定的。</div>

</div>

</div>

</div>

---
layout: base-flex
title: "能级跃迁"
clicks: 3
---

# 能级跃迁

<div class="page-grow">

<div class="ask">原子怎样到较高的能量状态，又怎样回到低能级？</div>

<div class="split-wide">

<div class="figure" v-click="1"><EnergyLevelDiagram :step="$clicks + 2" /></div>

<div class="stack">

<div v-click="1">原子受到高速运动的电子撞击，跃迁到较高的能量状态。</div>

<div v-click="2">这些状态的原子不稳定，会自发地向能量较低的能级跃迁，放出光子。</div>

<div v-click="3"><Latex tex="h\nu = E_{\text{高}} - E_{\text{低}}" display /><div class="tip-hint">放出的光子的能量，等于前后两个能级之差。</div></div>

</div>

</div>

</div>

---
layout: base-flex
title: "发射光谱"
clicks: 3
---

# 发射光谱

<div class="page-grow">

<div class="ask">能级是分立的，原子发出的光在光谱上会是什么样子？</div>

<div class="figure" v-click="1"><EmissionSpectrumSvg :step="$clicks" /></div>

<div class="tip-hint" v-click="3">原子放出的光子的能量是分立的，因此原子的发射光谱只有一些分立的亮线。</div>

</div>

---
layout: base-flex
title: "练习：660 nm 激光的光子能量"
clicks: 2
---

<div class="page-grow">

<div>激光“焊接”视网膜所用激光的波长 <Latex tex="\lambda = 660\ \text{nm}" />。已知 <Latex tex="h = 6.63\times 10^{-34}\ \text{J}\cdot\text{s}" />，<Latex tex="c = 3.0\times 10^{8}\ \text{m/s}" />。求该激光中每个光子的能量。</div>

<div v-click="1"><Latex tex="\nu = \dfrac{c}{\lambda} = \dfrac{3.0\times 10^{8}}{660\times 10^{-9}}\ \text{Hz} \approx 4.55\times 10^{14}\ \text{Hz}" display /></div>

<div v-click="2"><Latex tex="\varepsilon = h\nu \approx 6.63\times 10^{-34}\times 4.55\times 10^{14}\ \text{J} \approx 3.0\times 10^{-19}\ \text{J}" display /></div>

</div>

---
layout: exercise-split
title: "练习：哪种恒星表面温度更高"
clicks: 2
---

<template v-slot:stem>

晴朗的夜空繁星闪烁，有的恒星颜色偏红，有的恒星颜色偏蓝。对于红星和蓝星，你能判断出哪种恒星的表面温度更高吗？说出你的道理。

</template>

<template v-slot:fig>

<StarPairSvg />

</template>

<div v-click="1">恒星越热，热辐射中短波成分越强，颜色越偏蓝——所以蓝星的表面温度更高。</div>

<div class="tip-hint" v-click="2">这与黑体辐射的规律一致：温度升高，辐射中短波成分越来越强。</div>

---
layout: base-flex
title: "课堂小结"
---

# 课堂小结

<div class="page-grow page-grow-tight">

<div class="o145-summary">

<div class="o145-summary-line"><span class="o145-summary-title">热辐射与黑体</span>一切物体都在辐射电磁波；黑体吸收全部入射电磁波，辐射强度按波长的分布只与温度有关。</div>

<div class="o145-summary-line"><span class="o145-summary-title">能量子</span><Latex tex="\varepsilon = h\nu" />，<Latex tex="h = 6.626\times 10^{-34}\ \text{J}\cdot\text{s}" />；微观粒子的能量是不连续的。</div>

<div class="o145-summary-line"><span class="o145-summary-title">光子</span>光由光子组成，每个光子的能量为 <Latex tex="h\nu" />。</div>

<div class="o145-summary-line"><span class="o145-summary-title">能级跃迁</span>原子能级分立；跃迁时 <Latex tex="h\nu = E_{\text{高}} - E_{\text{低}}" />，发射光谱只有分立的亮线。</div>

</div>

</div>
