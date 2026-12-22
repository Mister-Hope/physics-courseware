---
theme: default
title: "电能的输送"
titleTemplate: '%s'
subtitle: "从输电线的损耗到高压输电"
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
chapter-no: "3.4"
chapter: "第三章 交变电流"
---

<CoverDecorationSvg />

---
layout: base-flex
title: 远距离输电的问题
---

<div class="page-grow pt2">
  <div class="ask ask-lead p2-ask">我国很多发电厂建在能源聚集的西部，<br />用电量大的城市多在东部沿海。<br />把电能送到远方，怎样才能减少损耗？</div>
  <div class="p2-route">
    <div class="p2-end"><mdi-factory class="icon-lg" /><span>西部发电厂</span></div>
    <div class="p2-wire"><span>远距离</span></div>
    <div class="p2-end"><mdi-city-variant-outline class="icon-lg" /><span>东部用电城市</span></div>
  </div>
</div>

---
layout: base-flex
title: 输送电能的基本要求
---

# 输送电能的基本要求

<div class="page-grow pt3">
  <div class="three-col p3-reqs">
    <div class="p3-req">
      <mdi-shield-check-outline class="icon-xl p3-icon" />
      <div class="p3-word">可靠</div>
      <div class="p3-note">故障少<br />持续供电</div>
    </div>
    <div class="p3-req">
      <mdi-check-circle-outline class="icon-xl p3-icon" />
      <div class="p3-word">保质</div>
      <div class="p3-note">电压、频率稳定<br />用电器正常工作</div>
    </div>
    <div class="p3-req">
      <mdi-currency-cny class="icon-xl p3-icon" />
      <div class="p3-word">经济</div>
      <div class="p3-note">建造、运行费用低<br />电能损耗少</div>
    </div>
  </div>
</div>

---
layout: base-flex
title: 输电线上的损耗
---

# 输电线上的损耗

<div class="page-grow">
  <div class="half-grid pt4">
    <div class="p4-fig"><LossDiagramSvg /></div>
    <div class="divider-l p4-side">
      <div class="ask">电流通过输电线，会损失什么？</div>
      <div class="p4-formula" v-click="1">
        <div class="p4-tag">功率损失</div>
        <div class="p4-math"><Latex tex="P_{\text{损}} = I^2 r" /></div>
      </div>
      <div class="p4-formula" v-click="2">
        <div class="p4-tag">电压损失</div>
        <div class="p4-math"><Latex tex="\Delta U = Ir" /></div>
      </div>
    </div>
  </div>
</div>

---
layout: base-flex
title: 两条途径的比较
clicks: 1
---

# 两条途径的比较

<div class="page-grow pt5">
  <div class="ask">输送功率不变，电阻减半和电流减半，哪种办法把损耗降得更多？</div>
  <div class="half-grid p5-grid">
    <div class="p5-card">
      <div class="p5-head">电阻减半</div>
      <div class="p5-eq"><Latex tex="P_{\text{损}}' = I^2 \cdot \dfrac{r}{2} = \dfrac{1}{2}P_{\text{损}}" /></div>
    </div>
    <div class="p5-card divider-l">
      <div class="p5-head">电流减半</div>
      <div class="p5-eq"><Latex tex="P_{\text{损}}' = \left(\dfrac{I}{2}\right)^2 r = \dfrac{1}{4}P_{\text{损}}" /></div>
    </div>
  </div>
  <div class="tip-hint" v-click="1">电流减半，损耗降为 <Latex tex="\dfrac{1}{4}" />；电阻减半只降为 <Latex tex="\dfrac{1}{2}" />。减小电流更有效。</div>
</div>

---
layout: base-flex
title: 途径一：减小输电线的电阻
---

# 途径一：减小输电线的电阻

<div class="page-grow pt6">
  <div class="p6-formula"><Latex tex="r = \rho \frac{L}{S}" display /></div>
  <div class="half-grid">
    <div>
      <div class="mini-title">可行的做法</div>
      <div class="p6-item"><mdi-check-circle-outline class="icon-md" />选电阻率 <Latex tex="\rho" /> 小的铜、铝</div>
      <div class="p6-item"><mdi-check-circle-outline class="icon-md" />尽可能增大横截面积 <Latex tex="S" /></div>
    </div>
    <div class="divider-l">
      <div class="mini-title">限制</div>
      <div class="warn-hint">导线过粗，耗费大量金属材料；又重又粗，给架线施工带来困难。</div>
      <div class="mini-note">只靠减小电阻，降低损耗的作用有限。</div>
    </div>
  </div>
</div>

---
layout: base-flex
title: 途径二：减小输电电流
clicks: 3
---

# 途径二：减小输电电流

<div class="page-grow pt7">
  <div class="ask">输送功率不变，怎样让输电线里的电流小下来？</div>
  <div class="p7-flow">
    <div class="p7-row"><span class="p7-tag">功率与电压</span><Latex tex="P = UI \;\Longrightarrow\; I = \dfrac{P}{U}" /></div>
    <div class="p7-row" v-click="1"><span class="p7-tag">电压升高 <Latex tex="n" /> 倍</span><Latex tex="U \to nU \;\Longrightarrow\; I \to \dfrac{I}{n}" /></div>
    <div class="p7-row" v-click="2"><span class="p7-tag">线路损耗</span><Latex tex="P_{\text{损}} = I^2 r \;\Longrightarrow\; P_{\text{损}} \to \dfrac{P_{\text{损}}}{n^2}" /></div>
  </div>
  <div class="tip-hint" v-click="3">所以远距离输电采用高压：电压升高 <Latex tex="n" /> 倍，线路损耗降为 <Latex tex="\dfrac{1}{n^2}" />。</div>
</div>

---
layout: base-flex
title: 电压与线路损耗
clicks: 1
---

# 电压与线路损耗

<div class="page-grow pt9">
  <div class="ask">输送功率 <Latex tex="P" /> 和输电线电阻 <Latex tex="r" /> 不变，提高输电电压 <Latex tex="U" />，损耗怎样变？</div>
  <PowerLossDemo />
  <div class="tip-hint" v-click="1">电压升高 <Latex tex="n" /> 倍，电流变为 <Latex tex="\dfrac{1}{n}" />，功率损失变为 <Latex tex="\dfrac{1}{n^2}" />。</div>
</div>

---
layout: exercise-split
clicks: 2
hideQaMark: true
class: ex-tight
title: 例1 输电电压升高 n 倍
---

<template v-slot:stem>

<div><b class="ex-no">例 1</b>　（多选）远距离输送一定功率的交变电流，若输电电压升高为原来的 <Latex tex="n" /> 倍，则下列关于输电线上的电压损失和功率损失的说法正确的是（不考虑电抗产生的损失）（<span class="ans-slot" :style="$clicks >= 2 ? { color: 'var(--c-accent)' } : {}"><span v-if="$clicks >= 2">B、C</span></span>）</div>

<div class="ex-options">
<div><b>A．</b>功率损失是原来的 <Latex tex="\dfrac{1}{n}" /></div>
<div :style="$clicks >= 2 ? { color: 'var(--c-accent)' } : {}"><b>B．</b>功率损失是原来的 <Latex tex="\dfrac{1}{n^2}" /></div>
<div :style="$clicks >= 2 ? { color: 'var(--c-accent)' } : {}"><b>C．</b>电压损失是原来的 <Latex tex="\dfrac{1}{n}" /></div>
<div><b>D．</b>电压损失是原来的 <Latex tex="n" /> 倍</div>
</div>

</template>

<div class="ex-sol">
  <div v-click="1">输送功率不变，电压升为 <Latex tex="nU" /> ⇒ <Latex tex="I=P/U" /> 变为 <Latex tex="I/n" />。</div>
  <div v-click="1">电压损失 <Latex tex="\Delta U=Ir" /> 变为 <Latex tex="\dfrac{1}{n}" />（C 对，D 错）。</div>
  <div v-click="1">功率损失 <Latex tex="P_{\text{损}}=I^2r" /> 变为 <Latex tex="\dfrac{1}{n^2}" />（B 对，A 错）。</div>
</div>


---
layout: exercise-split
clicks: 2
hideQaMark: true
class: ex-tight
title: 变式1 功率损失与用户得到的功率
---

<template v-slot:stem>

<div><b class="ex-no">变式 1</b>　在远距离输电时，输送的电功率为 <Latex tex="P" />，送电的电压为 <Latex tex="U" />，所用导线的电阻率为 <Latex tex="\rho" />，横截面积为 <Latex tex="S" />，线路总长度为 <Latex tex="L" />，输电线损失的电功率为 <Latex tex="\Delta P" />，用户得到的电功率为 <Latex tex="P'" />，则下列关系式正确的为（<span class="ans-slot" :style="$clicks >= 2 ? { color: 'var(--c-accent)' } : {}"><span v-if="$clicks >= 2">B</span></span>）</div>

<div class="ex-options">
<div><b>A．</b><Latex tex="\Delta P=\dfrac{P^2\rho L}{U^2S}" />，<Latex tex="P'=P-\dfrac{U^2S}{P^2\rho L}" /></div>
<div :style="$clicks >= 2 ? { color: 'var(--c-accent)' } : {}"><b>B．</b><Latex tex="\Delta P=\dfrac{P^2\rho L}{U^2S}" />，<Latex tex="P'=P\left(1-\dfrac{P\rho L}{U^2S}\right)" /></div>
<div><b>C．</b><Latex tex="\Delta P=\dfrac{U^2S}{P^2\rho L}" />，<Latex tex="P'=P\left(1-\dfrac{P\rho L}{U^2S}\right)" /></div>
<div><b>D．</b><Latex tex="\Delta P=\dfrac{U^2S}{P^2\rho L}" />，<Latex tex="P'=P-\dfrac{U^2S}{P^2\rho L}" /></div>
</div>

</template>

<div class="ex-sol">
  <div v-click="1">导线电阻 <Latex tex="r=\rho L/S" />，输电线中的电流 <Latex tex="I=P/U" />。</div>
  <div v-click="1"><Latex tex="\Delta P=I^2r=\left(\dfrac{P}{U}\right)^2\dfrac{\rho L}{S}=\dfrac{P^2\rho L}{U^2S}" />。</div>
  <div v-click="1"><Latex tex="P'=P-\Delta P=P\left(1-\dfrac{P\rho L}{U^2S}\right)" />。</div>
</div>


---
layout: base-flex
title: 我国的输电电压
clicks: 1
---

# 我国的输电电压

<div class="page-grow pt8">
  <div class="p8-levels">
    <div class="p8-item">
      <div class="p8-kv"><Latex tex="110 / 220 / 330\ \text{kV}" /></div>
      <div class="p8-cap">远距离输电常用电压</div>
    </div>
    <div class="p8-item">
      <div class="p8-kv"><Latex tex="500 / 750\ \text{kV}" /></div>
      <div class="p8-cap">超高压 · 输电干线</div>
    </div>
    <div class="p8-item">
      <div class="p8-kv"><Latex tex="1\,100\ \text{kV}" /></div>
      <div class="p8-cap">特高压 · 西北电网</div>
    </div>
  </div>
  <div class="ask p8-ask">输电电压是不是越高越好？</div>
  <div class="warn-hint" v-click="1">电压越高，对绝缘的要求越高，线路修建费用越多，对变压器的要求也越高。要综合输送功率、距离和技术经济条件来选择。</div>
</div>

---
layout: base-flex
title: 远距离输电的系统
clicks: 1
---

# 远距离输电的系统

<div class="page-grow pt10">
  <div class="ask">发电站发出的 <Latex tex="10\ \text{kV}" /> 电压，为什么要先升高、再逐级降低？</div>
  <PowerChainSvg :step="$clicks" />
  <div class="tip-hint" v-click="1">升压是为了减小输电线电流；降压要经过好几级变电站。二次高压变电站出来的 <Latex tex="10\ \text{kV}" /> 一部分直接供工业用户，其余再降到 <Latex tex="220\ \text{V}/380\ \text{V}" />。</div>
</div>

---
layout: base-flex
title: 远距离输电的三个回路
clicks: 2
---

# 远距离输电的三个回路

<div class="page-grow pt-loop">
  <div class="loop-fig"><TransmissionLoopSvg /></div>
  <div class="loop-legend" v-click="1">
    <div class="loop-part"><b>回路 1</b><span>发电机 + 升压变压器</span></div>
    <div class="loop-part"><b>回路 2</b><span>输电线，总电阻 <Latex tex="r" /></span></div>
    <div class="loop-part"><b>回路 3</b><span>降压变压器 + 用户</span></div>
  </div>
  <div class="mini-note loop-note" v-click="2"><b>本节的两点简化</b>：所有变压器都是理想变压器；不计导线之间的电容、电感，也就是不计容抗、感抗。实际输电中这两项都要考虑——这里只保留输电线的电阻 <Latex tex="r" />，为的是把损耗算得出来。</div>
</div>

---
layout: base-flex
title: 两个联系：变压器的基本关系
---

# 两个联系：变压器的基本关系

<div class="page-grow pt-link">
  <div class="link-grid">
    <div class="link-card">
      <div class="link-title">回路 1 → 回路 2　升压变压器</div>
      <div class="link-eq"><Latex tex="\dfrac{U_1}{U_2}=\dfrac{n_1}{n_2}" /></div>
      <div class="link-eq"><Latex tex="\dfrac{I_1}{I_2}=\dfrac{n_2}{n_1}" /></div>
      <div class="link-eq"><Latex tex="P_1=P_2" /></div>
    </div>
    <div class="link-card">
      <div class="link-title">回路 2 → 回路 3　降压变压器</div>
      <div class="link-eq"><Latex tex="\dfrac{U_3}{U_4}=\dfrac{n_3}{n_4}" /></div>
      <div class="link-eq"><Latex tex="\dfrac{I_3}{I_4}=\dfrac{n_4}{n_3}" /></div>
      <div class="link-eq"><Latex tex="P_3=P_4" /></div>
    </div>
  </div>
</div>

---
layout: base-flex
title: 三个重要关联式
clicks: 3
---

# 三个重要关联式

<div class="page-grow pt-rel">
  <div class="rel-grid">
    <div class="rel-card" v-click="1">
      <div class="rel-tag">功率</div>
      <div class="rel-eq"><Latex tex="P_2=\Delta P+P_3" /></div>
      <div class="rel-why"><Latex tex="\Delta P=\Delta U\,I_{\text{线}}=I_{\text{线}}^2r=\dfrac{(\Delta U)^2}{r}" /></div>
    </div>
    <div class="rel-card" v-click="2">
      <div class="rel-tag">电压</div>
      <div class="rel-eq"><Latex tex="U_2=\Delta U+U_3" /></div>
      <div class="rel-why"><Latex tex="\Delta U=I_{\text{线}}r" /></div>
    </div>
    <div class="rel-card" v-click="3">
      <div class="rel-tag">电流</div>
      <div class="rel-eq"><Latex tex="I_2=I_{\text{线}}=I_3" /></div>
      <div class="rel-why">升压副线圈、输电线、降压原线圈在同一个回路里</div>
    </div>
  </div>
</div>

---
layout: base-flex
title: 功率损失的四种计算方法
clicks: 1
---

# 功率损失的四种计算方法

<div class="page-grow pt-algo">
  <div class="algo-table">
    <div class="algo-row">
      <div class="algo-eq"><Latex tex="P_{\text{损}}=I_{\text{线}}^2r" /></div>
      <div class="algo-why"><Latex tex="I_{\text{线}}" /> 为输电线上的电流，<Latex tex="r" /> 为线路电阻</div>
    </div>
    <div class="algo-row">
      <div class="algo-eq"><Latex tex="P_{\text{损}}=\dfrac{(\Delta U)^2}{r}" /></div>
      <div class="algo-why"><Latex tex="\Delta U" /> 为输电线路上损失的电压，<Latex tex="r" /> 为线路电阻</div>
    </div>
    <div class="algo-row">
      <div class="algo-eq"><Latex tex="P_{\text{损}}=\Delta U\,I_{\text{线}}" /></div>
      <div class="algo-why"><Latex tex="\Delta U" /> 为损失的电压，<Latex tex="I_{\text{线}}" /> 为输电线上的电流</div>
    </div>
    <div class="algo-row" v-click="1">
      <div class="algo-eq"><Latex tex="P_{\text{损}}=\left(\dfrac{P}{U}\right)^2\rho\dfrac{L}{S}" /></div>
      <div class="algo-why"><Latex tex="P" /> 为发电站输出功率，<Latex tex="U" /> 为输电电压，<Latex tex="\rho" /> 为电阻率，<Latex tex="L" /> 为输电线总长度，<Latex tex="S" /> 为横截面积</div>
    </div>
  </div>
  <div class="warn-hint" v-click="1"><Latex tex="\dfrac{U^2}{r}" /> 里的 <Latex tex="U" /> 不能代输电电压，必须是线路上的电压损失 <Latex tex="\Delta U" />。</div>
</div>

---
layout: exercise-split
clicks: 3
hideQaMark: true
class: ex-tight
title: 例2 负载变化时各表如何变化
---

<template v-slot:stem>

<div><b class="ex-no">例 2</b>　（多选）如图为某水电站远距离输电的原理图。升压变压器的原、副线圈匝数比为 <Latex tex="k" />，输电线的总电阻为 <Latex tex="R" />，升压变压器和降压变压器均为理想变压器，发电厂输出的电压恒为 <Latex tex="U" />。若由于用户端负载变化，使发电厂输出功率增加了 <Latex tex="\Delta P" />，下列说法正确的是（<span class="ans-slot" :style="$clicks >= 3 ? { color: 'var(--c-accent)' } : {}"><span v-if="$clicks >= 3">B、C</span></span>）</div>

<div class="ex-options">
<div><b>A．</b>电压表 <Latex tex="\text{V}_1" /> 示数不变、<Latex tex="\text{V}_2" /> 示数增大</div>
<div :style="$clicks >= 3 ? { color: 'var(--c-accent)' } : {}"><b>B．</b>电流表 <Latex tex="\text{A}_1" />、<Latex tex="\text{A}_2" /> 的示数均增大</div>
<div :style="$clicks >= 3 ? { color: 'var(--c-accent)' } : {}"><b>C．</b>输电线上损失的电压增加了 <Latex tex="\dfrac{Rk\Delta P}{U}" /></div>
<div><b>D．</b>输电线上损失的功率增加了 <Latex tex="\dfrac{R(k\Delta P)^2}{U^2}" /></div>
</div>

</template>

<template #fig>

<ExampleLoadChangeSvg />

</template>

<div class="ex-sol">
  <div v-click="1"><Latex tex="\text{V}_1" /> 读 <Latex tex="U_2=U/k" />，不变；负载增 ⇒ <Latex tex="I" /> 增 ⇒ <Latex tex="\text{A}_1" />、<Latex tex="\text{A}_2" /> 示数都增（B 对）。</div>
  <div v-click="2"><Latex tex="\Delta I=k\Delta P/U" /> ⇒ <Latex tex="\Delta U=Rk\Delta P/U" />（C 对）。</div>
  <div v-click="3"><Latex tex="U_3=U_2-\Delta U" /> 减小 ⇒ <Latex tex="\text{V}_2" /> 减小（A 错）；<Latex tex="\Delta P_{\text{损}}" /> 不是 <Latex tex="(\Delta I)^2R" />（D 错）。</div>
</div>


---
layout: base-flex
title: 电网
---

# 电网

<div class="page-grow pt12">
  <div class="p12-def"><span class="p12-key">电网</span>由网状的输电线、变电站连接许多电厂和用户。</div>
  <div class="p12-grid">
    <div class="p12-benefit">
      <mdi-factory class="icon-lg" />
      <div><b>大容量机组</b><span>降低一次能源的运输成本</span></div>
    </div>
    <div class="p12-benefit">
      <mdi-shield-check-outline class="icon-lg" />
      <div><b>减小断电风险</b><span>电网互连，一处故障仍可供电</span></div>
    </div>
    <div class="p12-benefit">
      <mdi-chart-line class="icon-lg" />
      <div><b>调剂供需平衡</b><span>合理调度，充分利用发电能力</span></div>
    </div>
    <div class="p12-benefit">
      <mdi-flash class="icon-lg" />
      <div><b>供电更可靠</b><span>电压、频率稳定，电能质量高</span></div>
    </div>
  </div>
</div>

---
layout: exercise-split
title: 输电损耗的估算
---

<template v-slot:stem>

某发电站输出的电功率为 <Latex tex="200\,\text{kW}" />，输电线的总电阻为 <Latex tex="0.05\,\Omega" />。用 <Latex tex="1\,100\,\text{V}" /> 和 <Latex tex="11\,\text{kV}" /> 两种电压输电，估算两种情况下输电线上由电阻造成的电压损失。

</template>

<div class="p13-cases">
  <div class="p13-case" v-click="1">
    <div class="p13-head"><Latex tex="U_1=1\,100\,\text{V}" /></div>
    <div class="p13-line"><Latex tex="I_1=\dfrac{P}{U_1}\approx 181.8\,\text{A}" /></div>
    <div class="p13-line"><Latex tex="\Delta U_1=I_1r\approx 9.09\,\text{V}" /></div>
    <div class="p13-line is-extra"><Latex tex="P_{\text{损}1}=I_1^2r\approx 1.65\,\text{kW}" /></div>
  </div>
  <div class="p13-case" v-click="2">
    <div class="p13-head"><Latex tex="U_2=11\,\text{kV}" /></div>
    <div class="p13-line"><Latex tex="I_2=\dfrac{P}{U_2}\approx 18.18\,\text{A}" /></div>
    <div class="p13-line"><Latex tex="\Delta U_2=I_2r\approx 0.909\,\text{V}" /></div>
    <div class="p13-line is-extra"><Latex tex="P_{\text{损}2}=I_2^2r\approx 16.5\,\text{W}" /></div>
  </div>
</div>

<div class="tip-hint p13-note" v-click="3">电压升高到 10 倍，电压损失降为 <Latex tex="\tfrac{1}{10}" />，功率损失降为 <Latex tex="\tfrac{1}{100}" />。</div>

---
layout: exercise-split
title: 远距离输电的设计计算
---

<template v-slot:stem>

某小水电站输出功率为 <Latex tex="100\,\text{kW}" />，输电线总电阻为 <Latex tex="8\,\Omega" />，用户端电压为 <Latex tex="220\,\text{V}" />。要求输电线上的功率损失为 <Latex tex="5\,\text{kW}" />（用户得到 <Latex tex="95\,\text{kW}" />）。求：(1) 用户端电流和输电线电流。

</template>

<div class="p14-steps">
  <div class="p14-step" v-click="1">
    <div class="p14-step-title">用户端电流</div>
    <div class="p14-line"><Latex tex="I_4=\dfrac{P_4}{U_4}=\dfrac{95\,000}{220}\approx 431.8\,\text{A}" /></div>
  </div>
  <div class="p14-step" v-click="2">
    <div class="p14-step-title">输电线电流</div>
    <div class="p14-line"><Latex tex="I_{\text{线}}=\sqrt{\dfrac{P_{\text{损}}}{r}}=\sqrt{\dfrac{5\,000}{8}}=25\,\text{A}" /></div>
  </div>
</div>

<div class="mini-note p14-note" v-click="3">升压变压器：<Latex tex="P_2=P_1=100\,\text{kW}" />；输电线上 <Latex tex="I_{\text{线}}=I_2=I_3" />。</div>

---
layout: exercise-split
title: 远距离输电的设计计算
---

<template v-slot:stem>

某小水电站输出功率为 <Latex tex="100\,\text{kW}" />，输电线总电阻为 <Latex tex="8\,\Omega" />，要求输电线上的功率损失为 <Latex tex="5\,\text{kW}" />（用户得到 <Latex tex="95\,\text{kW}" />），已求得输电线电流 <Latex tex="I_{\text{线}}=25\,\text{A}" />。求：(2) 输电线上的电压损失、升压变压器的输出电压 <Latex tex="U_2" /> 和降压变压器的输入电压 <Latex tex="U_3" />。

</template>

<div class="p15b-steps">
  <div class="p15b-step" v-click="1">
    <div class="p15b-step-title">输电线电压损失</div>
    <div class="p15b-line"><Latex tex="\Delta U=I_{\text{线}}r=25\times 8=200\,\text{V}" /></div>
  </div>
  <div class="p15b-step" v-click="2">
    <div class="p15b-step-title">升压变压器输出电压</div>
    <div class="p15b-line"><Latex tex="U_2=\dfrac{P_1}{I_{\text{线}}}=\dfrac{100\,000}{25}=4\,000\,\text{V}" /></div>
  </div>
  <div class="p15b-step" v-click="3">
    <div class="p15b-step-title">降压变压器输入电压</div>
    <div class="p15b-line"><Latex tex="U_3=U_2-\Delta U=3\,800\,\text{V}" /></div>
  </div>
</div>

---
layout: exercise-split
title: 远距离输电的设计计算
---

<template v-slot:stem>

某小水电站发电机输出电压 <Latex tex="U_1=250\,\text{V}" />，输出功率 <Latex tex="100\,\text{kW}" />，输电线电流 <Latex tex="I_{\text{线}}=25\,\text{A}" />，输电线上的电压损失 <Latex tex="\Delta U=200\,\text{V}" />，升压变压器输出电压 <Latex tex="U_2=4\,000\,\text{V}" />，用户端电压 <Latex tex="U_4=220\,\text{V}" />。求两个变压器的匝数比。

</template>

<div class="p15-grid">
  <div class="p15-case" v-click="1">
    <div class="p15-head">升压变压器</div>
    <div class="p15-line"><Latex tex="\dfrac{n_1}{n_2}=\dfrac{U_1}{U_2}=\dfrac{250}{4\,000}=\dfrac{1}{16}" /></div>
    <div class="p15-result"><Latex tex="n_1:n_2=1:16" /></div>
  </div>
  <div class="p15-case" v-click="2">
    <div class="p15-head">降压变压器</div>
    <div class="p15-line"><Latex tex="\dfrac{n_3}{n_4}=\dfrac{U_3}{U_4}=\dfrac{3\,800}{220}=\dfrac{190}{11}" /></div>
    <div class="p15-result"><Latex tex="n_3:n_4=190:11" /></div>
  </div>
</div>

<div class="mini-note p15-check" v-click="3">校验：<Latex tex="P_3=U_3I_{\text{线}}=3\,800\times 25\,\text{W}=95\,\text{kW}=P_4" />。</div>

---
layout: base-flex
title: 错解辨析
---

<div class="page-grow pt16">
  <div class="p16-wrong">
    <div class="p16-label"><mdi-alert-outline class="icon-md" /> 一种推导</div>
    <div class="p16-chain">
      <Latex tex="P_{\text{损}}=UI" />
      <span class="p16-sep">，</span>
      <Latex tex="U=IR" />
      <span class="p16-arrow">⇒</span>
      <Latex tex="P_{\text{损}}=\dfrac{U^2}{R}" />
    </div>
    <div class="p16-claim">所以要减小功率损失，应当用低压送电，并增大输电线的电阻。</div>
  </div>
  <div class="ask p16-ask">这段推导错在哪里？</div>
  <div class="p16-fix" v-click="1">
    <div class="p16-line"><b>错在</b>把输电电压 <Latex tex="U" /> 当成了输电线上的电压损失 <Latex tex="\Delta U" />。</div>
    <div class="p16-line"><Latex tex="P_{\text{损}}=\Delta U\,I=I^2r" />，其中 <Latex tex="\Delta U=Ir" />。</div>
  </div>
  <div class="tip-hint p16-end" v-click="2">输送功率不变时，提高输电电压，电流变小，<Latex tex="P_{\text{损}}=I^2r" /> 随之变小。</div>
</div>

---
layout: base-flex
title: 直流输电
---

# 直流输电

<div class="page-grow pt18">
  <div class="p18-grid">
    <div class="p18-block">
      <div class="mini-title">交流输电的困难</div>
      <div class="p18-item"><mdi-sync class="icon-md p18-icon-warn" /><span>多台发电机必须同步运行</span></div>
      <div class="p18-item"><mdi-alert-outline class="icon-md p18-icon-warn" /><span>长距离线路的电容、电感影响大，有时损耗甚至大于电阻损耗</span></div>
    </div>
    <div class="p18-block">
      <div class="mini-title">直流输电</div>
      <div class="p18-item"><mdi-flash class="icon-md p18-icon-good" /><span>送端整流，用户端逆变</span></div>
      <div class="p18-item"><mdi-transmission-tower class="icon-md p18-icon-good" /><span>减少感抗、容抗的影响</span></div>
      <div class="p18-item"><mdi-cog-outline class="icon-md p18-icon-good" /><span>大功率整流、逆变设备过去是最大障碍，现已解决</span></div>
    </div>
  </div>
  <div class="p18-chain">
    <div class="p18-node">交流电源</div>
    <mdi-arrow-right class="icon-md p18-arrow" />
    <div class="p18-node is-key">整流</div>
    <mdi-arrow-right class="icon-md p18-arrow" />
    <div class="p18-node is-line">直流线路</div>
    <mdi-arrow-right class="icon-md p18-arrow" />
    <div class="p18-node is-key">逆变</div>
    <mdi-arrow-right class="icon-md p18-arrow" />
    <div class="p18-node">交流电网</div>
  </div>
  <div class="mini-note p18-note">我国已建成 <Latex tex="\pm 500\,\text{kV}" />、<Latex tex="\pm 660\,\text{kV}" />、<Latex tex="\pm 800\,\text{kV}" />、<Latex tex="\pm 1\,100\,\text{kV}" /> 特高压直流工程，是西电东送的技术基础。</div>
</div>

---
layout: base-flex
title: 课堂小结
---

# 课堂小结

<div class="page-grow pt19">
  <div class="step-list p19-list">
    <div class="step-item" v-click="1">
      <span class="step-no">1</span>
      <div class="p19-text"><b>损耗</b>：<Latex tex="P_{\text{损}}=I^2r=\dfrac{(\Delta U)^2}{r}=\Delta U\,I_{\text{线}}" />。</div>
    </div>
    <div class="step-item" v-click="2">
      <span class="step-no">2</span>
      <div class="p19-text"><b>两条途径</b>：减小电阻受材料和架线限制；减小电流靠提高输电电压，输送功率不变时 <Latex tex="P_{\text{损}}\propto 1/U^2" />。</div>
    </div>
    <div class="step-item" v-click="3">
      <span class="step-no">3</span>
      <div class="p19-text"><b>三级链路</b>：三个回路、三个关联式——<Latex tex="P_2=\Delta P+P_3" />，<Latex tex="U_2=\Delta U+U_3" />，<Latex tex="I_2=I_{\text{线}}=I_3" />。</div>
    </div>
    <div class="step-item" v-click="4">
      <span class="step-no">4</span>
      <div class="p19-text"><b>选择</b>：电压不是越高越好；电网把电厂和用户连成整体；直流输电适合远距离、大容量。</div>
    </div>
  </div>
</div>

---
layout: exercise-split
title: 练习与应用
---

<template v-slot:stem>

采用 <Latex tex="110\,\text{kV}" /> 高压输电，输送电功率为 <Latex tex="4\,800\,\text{kW}" /> 的电能，输电导线中的电流是多少？如果用 <Latex tex="110\,\text{V}" /> 电压输送同样功率的电能，输电导线中电流是多少？

</template>

<div class="p20-cases">
  <div class="p20-case" v-click="1">
    <div class="p20-head"><Latex tex="U_1=110\,\text{kV}" /></div>
    <div class="p20-line"><Latex tex="I_1=\dfrac{P}{U_1}" /></div>
    <div class="p20-line"><Latex tex="=\dfrac{4.8\times 10^6}{110\times 10^3}\approx 43.6\,\text{A}" /></div>
  </div>
  <div class="p20-case" v-click="2">
    <div class="p20-head"><Latex tex="U_2=110\,\text{V}" /></div>
    <div class="p20-line"><Latex tex="I_2=\dfrac{P}{U_2}" /></div>
    <div class="p20-line"><Latex tex="=\dfrac{4.8\times 10^6}{110}\approx 4.36\times 10^4\,\text{A}" /></div>
  </div>
</div>

<div class="tip-hint p20-note" v-click="3">这里的 <Latex tex="U" />、<Latex tex="I" /> 是交流电的有效值；纯电阻电路中 <Latex tex="U=IR" />、<Latex tex="P=UI" /> 仍成立。电压降为 <Latex tex="\tfrac{1}{1000}" />，电流变为 1 000 倍。</div>

---
layout: exercise-split
clicks: 3
title: 当堂检测
---

<template v-slot:stem>

<div><b class="ex-no">检测</b>　用 <Latex tex="220\ \text{V}" /> 和 <Latex tex="11\ \text{kV}" /> 两种电压输电。设输送的电功率、输电线上损失的功率、导线的长度和电阻率都相同，求两种情况下导线横截面积之比。</div>

</template>

<div class="ex-sol">
  <div v-click="1">输送功率 <Latex tex="P" />、损失功率 <Latex tex="P_{\text{损}}" /> 相同：<Latex tex="P_{\text{损}}=\left(\dfrac{P}{U}\right)^2\dfrac{\rho L}{S}" />，所以 <Latex tex="S\propto\dfrac{1}{U^2}" />。</div>
  <div v-click="2"><Latex tex="\dfrac{S_1}{S_2}=\left(\dfrac{U_2}{U_1}\right)^2=\left(\dfrac{11\,000}{220}\right)^2=2500" />。</div>
  <div v-click="3">即 <Latex tex="S_1:S_2=2500:1" />。输电电压升为 <Latex tex="50" /> 倍，导线横截面积只需原来的 <Latex tex="\dfrac{1}{2500}" />。</div>
</div>
