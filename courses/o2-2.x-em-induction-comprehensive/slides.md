---
theme: default
title: "电磁感应综合：电路、图像、动力学与能量"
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
chapter-no: "2.x"
chapter: "第二章 电磁感应"
subtitle: "把电磁感应与电路、图像、力、能量连成一条线"
---

<CoverDecor />

---
clicks: 4
title: 电路：导体棒相当于电源
---

<div class="ask">导体棒切割磁感线时，整个回路由哪几部分组成？</div>

<div class="page-grow">

<div class="half-grid fl-fill fl-split-wide items-center">

<div>

<CircuitMappingSvg />

</div>

<div class="stack fl-text fl-steps">

<div v-click="1">棒内自由电荷随棒运动，受洛伦兹力沿棒聚集：棒是<span class="em-gold">电源</span>，电动势 <Latex tex="E=Blv" />，内阻 <Latex tex="r" />。</div>

<div v-click="2">电阻 <Latex tex="R" /> 是外电路，回路总电阻 <Latex tex="R+r" />，电流 <Latex tex="I=\dfrac{E}{R+r}" />。</div>

<div v-click="3">路端电压就是外电阻两端电压：<Latex tex="U_R=IR" />。</div>

<div v-click="4" class="tip-hint">棒内电流从负极流向正极；外电路中，电流从棒的正极经 <Latex tex="R" /> 回到负极。</div>

</div>

</div>

</div>

---
clicks: 3
title: 电路：先算电动势，再算电流
---

<div class="ask">已知 <Latex tex="B=0.5\,\text{T}" />、<Latex tex="l=0.4\,\text{m}" />、<Latex tex="v=5\,\text{m/s}" />、<Latex tex="R=0.8\,\Omega" />、<Latex tex="r=0.2\,\Omega" />，求 <Latex tex="I" /> 和 <Latex tex="U_R" />。</div>

<div class="page-grow">

<div class="stack fl-text fl-steps edge-ask">

<div v-click="1">电动势：<Latex tex="E=Blv=0.5\times0.4\times5=1.0\,\text{V}" /></div>

<div v-click="2">电流：<Latex tex="I=\dfrac{E}{R+r}=\dfrac{1.0}{0.8+0.2}=1.0\,\text{A}" /></div>

<div v-click="3">路端电压：<Latex tex="U_R=IR=0.8\,\text{V}" />；外电阻功率：<Latex tex="P_R=I^2R=0.8\,\text{W}" />。</div>

<div v-click="3" class="tip-hint">总体电动势 <Latex tex="E=1.0\,\text{V}" /> 不等于路端电压：内阻分去 <Latex tex="I r=0.2\,\text{V}" />。</div>

</div>

</div>

---
clicks: 4
title: 图像：Φ-t 图的斜率
---

<div class="ask">单匝线圈的 <Latex tex="\Phi\text{-}t" /> 图如图所示，各段感应电动势多大？方向怎样？</div>

<div class="page-grow">

<div class="half-grid fl-fill fl-split-wide items-start">

<div>

<CoordAxes
  :x-range="[0, 6.4]"
  :y-range="[0, 5.2]"
  :x-axis="{ quantity: 't', unit: 's' }"
  :y-axis="{ quantity: 'Φ', unit: 'Wb' }"
  :ticks="{ x: [1, 2, 3, 4, 5, 6], y: [1, 2, 3, 4] }"
  :curves="[{ formula: t => t < 2 ? 2 * t : t < 4 ? 4 : t < 5.5 ? 4 - 2 * (t - 4) : 1, color: 'var(--c-accent)', width: 3.2 }]"
  :step="$clicks"
  :view="{ width: 520, height: 370 }"
/>

</div>

<div class="stack fl-text fl-steps">

<div v-click="1"><Latex tex="0\sim2\,\text{s}" />：斜率 <Latex tex="2\,\text{Wb/s}" />，<Latex tex="E=\left|\dfrac{\Delta\Phi}{\Delta t}\right|=2\,\text{V}" />。</div>

<div v-click="2"><Latex tex="2\sim4\,\text{s}" />：斜率 <Latex tex="0" />，<Latex tex="\Phi" /> 不变，<Latex tex="E=0" />。</div>

<div v-click="3"><Latex tex="4\sim5.5\,\text{s}" />：斜率 <Latex tex="-2\,\text{Wb/s}" />，电动势仍为 <Latex tex="2\,\text{V}" />，但方向与第一段相反。</div>

<div v-click="4" class="tip-hint">斜率大小 → 电动势大小；斜率正负 → 电动势方向；斜率为零 → 无感应电动势。</div>

</div>

</div>

</div>

---
clicks: 3
title: 图像：i-t 图线与横轴围成的面积
---

<div class="ask">回路电流随时间变化时，怎样由 <Latex tex="i\text{-}t" /> 图求通过某截面的电荷量？</div>

<div class="page-grow">

<div class="half-grid fl-fill fl-split-wide items-start">

<div>

<CoordAxes
  :x-range="[0, 5.2]"
  :y-range="[0, 0.75]"
  :x-axis="{ quantity: 't', unit: 's' }"
  :y-axis="{ quantity: 'I', unit: 'A' }"
  :ticks="{ x: [1, 2, 3, 4, 5], y: [0.2, 0.4, 0.6] }"
  :curves="[{ formula: t => 0.2 + 0.1 * t, color: 'var(--c-physics)', width: 3.4 }]"
  :areas="[{ points: [{ x: 0, y: 0 }, { x: 0, y: 0.2 }, { x: 4, y: 0.6 }, { x: 4, y: 0 }], fill: 'var(--c-physics)', fillOpacity: 0.2, showAt: 2 }]"
  :step="$clicks"
  :view="{ width: 520, height: 370 }"
/>

</div>

<div class="stack fl-text fl-steps">

<div v-click="1">把时间分成许多小段，每段内电流近似不变：小矩形面积 <Latex tex="I_i\Delta t_i" /> 就是这一段通过的电荷量。</div>

<div v-click="2">所有小矩形相加：图线与时间轴围成的面积在数值上等于电荷量 <Latex tex="q" />。</div>

<div v-click="3">图中 <Latex tex="0\sim4\,\text{s}" /> 为梯形：<Latex tex="q=\dfrac{0.2+0.6}{2}\times4=1.6\,\text{C}" />。</div>

<div v-click="3" class="tip-hint">若磁通量均匀变化，也可用 <Latex tex="q=n\dfrac{\Delta\Phi}{R_{\text{总}}}" /> 求电荷量。</div>

</div>

</div>

</div>

---
clicks: 0
title: 力与运动：观察导体棒启动
---

<div class="ask">光滑导轨上，用恒力 <Latex tex="F" /> 拉导体棒从静止启动：它的速度、电流、安培力和加速度怎样变化？</div>

<div class="page-grow">

<RailDynamicsLab />

</div>

---
clicks: 5
title: 力与运动：从受力到终态
---

<div class="ask">为什么导体棒的速度越来越大，加速度却越来越小？最后会怎样？</div>

<div class="page-grow">

<div class="stack fl-text fl-steps">

<div v-click="1">棒向右运动 → 感应电流 <Latex tex="I=\dfrac{Blv}{R+r}" /> 变大 → 向左的安培力 <Latex tex="F_A=BIl=\dfrac{B^2l^2v}{R+r}" /> 变大。</div>

<div v-click="2">合力 <Latex tex="F_{\text{合}}=F-F_A" /> 变小 → 加速度 <Latex tex="a=\dfrac{F-F_A}{m}" /> 变小；速度仍在增大，只是增加得越来越慢。</div>

<div v-click="3">当 <Latex tex="F_A=F" /> 时，合力为零，<Latex tex="a=0" />，棒开始做匀速直线运动。</div>

<div v-click="4" class="c-result">稳定速度：<Latex tex="v_m=\dfrac{F(R+r)}{B^2l^2}" /></div>

<div v-click="5" class="tip-hint">速度最大对应 <Latex tex="a=0" />（受力平衡），不是安培力最大；安培力随速度增大而增大，最终与恒力相等。</div>

</div>

</div>

---
clicks: 4
title: 能量：力做的功去了哪里
---

<div class="ask">光滑导轨上，恒力 <Latex tex="F" /> 拉棒从静止运动到位移 <Latex tex="x" />：力做的功转化成了什么？</div>

<div class="page-grow">

<div class="stack fl-text fl-steps">

<div v-click="1">动能定理：<Latex tex="W_F-W_{F_A}=\Delta E_k" /></div>

<div v-click="2">克服安培力做的功等于回路产生的总热量：<Latex tex="W_{F_A}=Q_{\text{总}}" /></div>

<div v-click="3" class="c-result"><Latex tex="W_F=Fx=\Delta E_k+Q_{\text{总}}=\dfrac12mv^2+Q_{\text{总}}" /></div>

<div v-click="4" class="tip-hint">若导轨粗糙，还要考虑摩擦力做负功产生的热；恒力做的功不会全部变成动能，也不会全部变成电热。</div>

</div>

</div>

---
clicks: 4
title: 能量：热量怎样分给 R 与 r
---

<div class="ask">外电阻 <Latex tex="R" /> 与棒的内阻 <Latex tex="r" /> 串联，回路产生的热量怎样分配？</div>

<div class="page-grow">

<div class="stack fl-text fl-steps">

<div v-click="1">串联电流处处相同：<Latex tex="I_R=I_r=I" />。</div>

<div v-click="2">由焦耳定律：<Latex tex="Q_R=I^2Rt" />，<Latex tex="Q_r=I^2rt" />。</div>

<div v-click="3" class="c-result"><Latex tex="Q_R:Q_r=R:r" />，总热量 <Latex tex="Q_{\text{总}}=I^2(R+r)t" /></div>

<div v-click="4" class="tip-hint">导线切割磁感线产生的是总热量，再按串联电阻之比分配；若 <Latex tex="R:r=4:1" />，外电阻分得总热量的 <Latex tex="80\%" />。</div>

</div>

</div>

---
clicks: 3
title: 综合演算：先定状态，再算能量
---

<div class="ask">光滑导轨间距 <Latex tex="l=0.4\,\text{m}" />，磁感应强度 <Latex tex="B=0.5\,\text{T}" />，回路总电阻 <Latex tex="R+r=1\,\Omega" />，棒质量 <Latex tex="m=0.2\,\text{kg}" />，受恒力 <Latex tex="F=0.1\,\text{N}" /> 从静止启动。当 <Latex tex="v=2\,\text{m/s}" /> 时，棒已移动约 <Latex tex="x\approx10.1\,\text{m}" />。求稳定速度、此过程总热量及外电阻 <Latex tex="R=0.8\,\Omega" /> 上产生的热量。</div>

<div class="page-grow">

<div class="stack fl-text fl-steps edge-ask">

<div v-click="1">稳定时 <Latex tex="F_A=F" />：<Latex tex="v_m=\dfrac{F(R+r)}{B^2l^2}=\dfrac{0.1\times1}{0.5^2\times0.4^2}=2.5\,\text{m/s}" />。</div>

<div v-click="2">由能量守恒：<Latex tex="Q_{\text{总}}=Fx-\dfrac12mv^2\approx0.1\times10.1-\dfrac12\times0.2\times2^2=1.01-0.4=0.61\,\text{J}" />。</div>

<div v-click="3">串联分配：<Latex tex="Q_R=\dfrac{R}{R+r}Q_{\text{总}}\approx\dfrac{0.8}{1}\times0.61\approx0.49\,\text{J}" />。</div>

</div>

</div>

---
clicks: 5
title: 动量：安培力的冲量
---

<div class="ask">光滑水平导轨间距 <Latex tex="l" />，处垂直导轨面的匀强磁场 <Latex tex="B" /> 中，回路总电阻 <Latex tex="R+r" />。质量 <Latex tex="m" /> 的导体棒以初速度 <Latex tex="v_0" /> 向右滑行，撤去其他外力后逐渐减速。它滑行多远才停下？</div>

<div class="page-grow">

<div class="stack fl-text fl-steps edge-ask">

<div v-click="1">安培力向左：<Latex tex="F_A=BIl=\dfrac{B^2l^2v}{R+r}" />，随速度减小而减小，是变力。</div>

<div v-click="2">把过程分成许多小段，对全过程用动量定理（取向右为正）：<Latex tex="-\sum F_A\Delta t=m(v-v_0)" />。</div>

<div v-click="3">安培力的总冲量等于 <Latex tex="Blq" />：<Latex tex="\sum F_A\Delta t=Bl\sum i\Delta t=Blq" />。</div>

<div v-click="3">通过的电荷量 <Latex tex="q=\dfrac{\Delta\Phi}{R+r}=\dfrac{Blx}{R+r}" />，所以 <Latex tex="Blq=m(v_0-v)" />。</div>

<div v-click="4" class="c-result">消去 <Latex tex="q" />：<Latex tex="x=\dfrac{m(v_0-v)(R+r)}{B^2l^2}" />；停下时 <Latex tex="x=\dfrac{mv_0(R+r)}{B^2l^2}" />。</div>

<div v-click="5">取 <Latex tex="m=0.2\,\text{kg}" />、<Latex tex="v_0=4\,\text{m/s}" />、<Latex tex="B=0.5\,\text{T}" />、<Latex tex="l=0.4\,\text{m}" />、<Latex tex="R+r=1\,\Omega" />：<Latex tex="q=4\,\text{C}" />，<Latex tex="x=20\,\text{m}" />。</div>

</div>

</div>

---
title: 课堂小结
---

# 课堂小结

<div class="page-grow">

<div class="fl-flow">
<span class="fl-flow-item">磁通量变化</span>
<span class="fl-flow-arrow">→</span>
<span class="fl-flow-item hot">E</span>
<span class="fl-flow-arrow">→</span>
<span class="fl-flow-item hot">I、F_A</span>
<span class="fl-flow-arrow">→</span>
<span class="fl-flow-item hot">a、v</span>
<span class="fl-flow-arrow">→</span>
<span class="fl-flow-item hot">功与能</span>
</div>

<div class="half-grid">

<div class="stack">

<div class="mini-title">电路与图像</div>

<div><Latex tex="E=Blv" />，<Latex tex="I=\dfrac{E}{R+r}" />，<Latex tex="U_R=IR" /></div>

<div>Φ-t 斜率定电动势；i-t 面积定电荷量</div>

<div class="mini-note">先判断谁是电源、内阻与外电阻</div>

</div>

<div class="stack divider-l">

<div class="mini-title">力与能量</div>

<div><Latex tex="F-F_A=ma" />，<Latex tex="F_A=\dfrac{B^2l^2v}{R+r}" />，<Latex tex="F_A=F" /> 时 <Latex tex="v" /> 最大</div>

<div><Latex tex="Fx=\dfrac12mv^2+Q_{\text{总}}" />，<Latex tex="Q_R:Q_r=R:r" /></div>

<div class="mini-note">动态过程找“变与不变”；能量过程抓守恒与分配</div>

</div>

</div>

</div>
