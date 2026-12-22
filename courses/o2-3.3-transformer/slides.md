---
theme: default
title: "变压器"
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
chapter-no: "3.3"
chapter: "第三章 交变电流"
---

<CoverDecorationSvg />

---
title: 手表的电能从哪里来？
clicks: 8
clickAnimation: none
transition: none | fade
---

<div class="page-grow">
<WatchIntro3D :step="$clicks" />
</div>

---
title: 从手表到插座：供电链路拆解
clicks: 6
clickAnimation: none
---

<div class="page-grow">
<PowerChainStepSvg :step="$clicks" />
</div>

---
title: 变压器的结构与作用
clicks: 5
clickAnimation: none
---

# 变压器的结构与作用

<div class="page-grow">
<TransformerIntro3D :step="$clicks" />
</div>

---
title: 变压器对电流的要求，以及怎样改变电压
clicks: 4
clickAnimation: none
---

<div class="page-grow">
<div class="tq-flow">
<div class="tq-item">
<div class="tq-q">变压器对电流有什么要求？</div>
<div v-click="1" class="tq-a">
<div class="tq-lead">只能用于<strong>交流电</strong></div>
<div class="tq-note">原线圈中的电流必须变化，才能在副线圈中产生感应电动势。</div>
</div>
<div v-click="2" class="tq-mech"><span class="tq-mech-tag">核心机制</span>变压器利用互感现象工作。</div>
</div>
<div class="tq-item">
<div class="tq-q">变压器是怎样改变电压的？</div>
<div v-click="3" class="tq-a">
<div class="tq-lead">可能与<strong>原线圈、副线圈的匝数</strong>有关</div>
<div class="tq-note">先比较不同匝数下的输入、输出电压。</div>
</div>
</div>
<div class="tq-item">
<div v-click="4" class="tq-q">怎样设计一个实验方案来探究它们的关系？</div>
</div>
</div>
</div>

---
title: 实验装置与步骤
---

# 实验装置与步骤

<div class="page-grow page-grow-tight">
<div class="split-wide p7-split">
<div class="p7-left">
<div class="figure"><ExperimentSetupSvg /></div>
<div class="p7-param-title">J2423 可拆变压器参数</div>
<ul class="p7-params">
<li><b>输入：</b><Latex tex="12\ \text{V}" /> 交流（低压交流电源）</li>
<li><b>原线圈：</b>1400 匝</li>
<li><b>副线圈：</b>100 或 400 匝</li>
</ul>
</div>
<div class="stack stack-tight">
<div class="p7-step-title">实验步骤</div>
<ol class="p7-steps">
<li>按图连接电路：原线圈接 <Latex tex="12\ \text{V}" /> 低压交流电源，副线圈接 100 匝抽头；两只交流电压表（多用电表用交流电压挡 <Latex tex="\text{V}\sim" />，量程先选 <Latex tex="20\ \text{V}" />）并联在原、副线圈两端。</li>
<li>检查电路连接无误后，闭合开关，读出输入、输出电压，记入表格。</li>
<li>断开开关，副线圈改接 400 匝抽头；闭合开关，读出输入、输出电压，记入表格。</li>
<li>断开开关，整理器材；计算 <Latex tex="U_1/U_2" />、<Latex tex="n_1/n_2" /> 及相对误差，比较并得出结论。</li>
</ol>
</div>
</div>
</div>

---
title: 实验数据
---

# 实验数据

<div class="page-grow page-grow-tight">
<ExperimentDataTable />
<div class="mini-note"><Latex tex="U_1" />、<Latex tex="U_2" /> 都用交流电压挡（多用电表 <Latex tex="\text{V}\sim" /> 挡）测，读数为有效值。</div>
<div class="mini-note">相对误差 = <Latex tex="\left|\dfrac{U_1/U_2-n_1/n_2}{n_1/n_2}\right|\times 100\%" /></div>
</div>

---
title: 从实验数据到电压比
clicks: 2
---

# 从实验数据到电压比

<div class="page-grow">
<div class="split-wide">
<div class="figure">
<CoordAxes
  :x-range="[0, 0.36]"
  :y-range="[0, 0.36]"
  :ticks="{ x: [0.1, 0.2, 0.3], y: [0.1, 0.2, 0.3], grid: true }"
  :curves="[
    {
      points: [
        { x: 0, y: 0 },
        { x: 0.33, y: 0.33 },
      ],
      color: 'var(--c-accent)',
      width: 3.2,
    },
  ]"
  :labels="[
    {
      x: 0.355,
      y: 0,
      tex: 'n_2 / n_1',
      anchor: 'top-left',
      dy: -4,
    },
    {
      x: 0,
      y: 0.355,
      tex: 'U_2 / U_1',
      anchor: 'bottom-right',
      dx: 6,
    },
    {
      x: 0.24,
      y: 0.27,
      tex: '\\text{理想：}\\dfrac{U_2}{U_1} = \\dfrac{n_2}{n_1}',
      color: 'var(--c-accent)',
      anchor: 'top-left',
    },
    {
      x: 0.071,
      y: 0.064,
      text: '①',
      color: 'var(--c-physics)',
      dot: 5.5,
      dotColor: 'var(--c-physics)',
      anchor: 'bottom-right',
      showAt: 1,
    },
    {
      x: 0.286,
      y: 0.264,
      text: '②',
      color: 'var(--c-physics)',
      dot: 5.5,
      dotColor: 'var(--c-physics)',
      anchor: 'bottom-right',
      showAt: 1,
    },
  ]"
  :view="{ width: 520, height: 340 }"
  :step="$clicks"
/>
</div>
<div class="stack">
<div v-click="1" class="p9-table-wrap">
<table class="data-table p9-table">
<thead><tr><th>组</th><th><Latex tex="n_1" /></th><th><Latex tex="n_2" /></th><th><Latex tex="\dfrac{n_1}{n_2}" /></th><th><Latex tex="\dfrac{U_1}{U_2}" /></th></tr></thead>
<tbody>
<tr><td>①</td><td>1400</td><td>100</td><td>14.00</td><td>15.6</td></tr>
<tr><td>②</td><td>1400</td><td>400</td><td>3.50</td><td>3.79</td></tr>
</tbody>
</table>
</div>
<div v-click="2" class="p9-conclusion">
<div class="p9-conclusion-lead">两组数据的 <Latex tex="\dfrac{U_1}{U_2}" /> 都近似等于 <Latex tex="\dfrac{n_1}{n_2}" /></div>
<div class="p9-question">为什么？</div>
</div>
</div>
</div>
</div>
---
title: 理想变压器与变压器中的能量损耗
clicks: 5
clickAnimation: none
---

# 理想变压器与变压器中的能量损耗

<div class="page-grow">
<TransformerLoss3D :step="$clicks" />
</div>

---
title: 变压器的电压与电流关系
clicks: 7
clickAnimation: none
---

<div class="page-grow">
<CoreMasterScene :step="$clicks" />
</div>

---
title: 线圈内阻不可忽略时，怎样讨论 U 与 E
clicks: 3
clickAnimation: none
---

<div class="page-grow">
<TransformerUe3D :step="$clicks" />
</div>

---
title: 铁芯发热会让电压比变小吗？
clicks: 3
clickAnimation: none
---

<div class="page-grow">
<TransformerIronLoss3D :step="$clicks" />
</div>

---
title: 漏磁会让电压比变小吗？
clicks: 3
clickAnimation: none
---

<div class="page-grow">
<TransformerLeakLoss3D :step="$clicks" />
</div>

---
layout: exercise-split
title: 例 1：手机充电器中的降压变压器
clicks: 3
hideQaMark: true
class: ex-snug
---

<template v-slot:stem>

<div><b class="ex-no">例 1</b>　某手机充电器里的变压器，原线圈 <Latex tex="n_1 = 1100" /> 匝，接 <Latex tex="U_1 = 220\ \text{V}" /> 交流电；副线圈 <Latex tex="n_2 = 25" /> 匝，给一个 <Latex tex="R = 5\ \Omega" /> 的负载供电。求副线圈电压 <Latex tex="U_2" />、副线圈电流 <Latex tex="I_2" />、输出功率 <Latex tex="P_2" /> 和原线圈电流 <Latex tex="I_1" />（按理想变压器）。</div>

</template>

<template v-slot:fig>

<ExerciseOneSvg />

</template>

<div v-click="1"><div class="qa-mark">解析</div><b>（1）由电压与匝数关系求副线圈电压：</b><br /><Latex tex="U_2 = U_1 \dfrac{n_2}{n_1} = 220 \times \dfrac{25}{1100}\ \text{V} = 5\ \text{V}" /></div>

<div v-click="2"><b>（2）由负载求副线圈的电流和输出功率：</b><br /><Latex tex="I_2 = \dfrac{U_2}{R} = \dfrac{5}{5}\ \text{A} = 1\ \text{A}" />，<Latex tex="P_2 = U_2 I_2 = 5\ \text{W}" /></div>

<div v-click="3"><b>（3）理想变压器 <Latex tex="P_1 = P_2" />，再求原线圈电流：</b><br /><Latex tex="I_1 = \dfrac{P_1}{U_1} = \dfrac{5}{220}\ \text{A} \approx 0.023\ \text{A}" /></div>

---
layout: exercise-split
title: 例 2：一原两副理想变压器
clicks: 3
hideQaMark: true
---

<template v-slot:stem>

<div><b class="ex-no">例 2</b>　一个理想变压器原线圈 <Latex tex="n_1 = 1100" /> 匝，接 <Latex tex="U_1 = 220\ \text{V}" /> 交流电；两个副线圈分别为 <Latex tex="n_{2a} = 100" /> 匝和 <Latex tex="n_{2b} = 200" /> 匝。求两个副线圈的电压之比；若分别接 <Latex tex="R_a = 10\ \Omega" /> 和 <Latex tex="R_b = 20\ \Omega" /> 的电阻，求两个副线圈的电流、输出功率和原线圈电流。</div>

</template>

<template v-slot:fig>

<ExerciseTwoSvg />

</template>

<div class="ex-step-sm" v-click="1"><div class="qa-mark">解析</div><b>（1）各副线圈按自己的匝数算电压：</b><br /><Latex tex="U_{2a} = 220 \times \tfrac{100}{1100}\ \text{V} = 20\ \text{V}" /><br /><Latex tex="U_{2b} = 220 \times \tfrac{200}{1100}\ \text{V} = 40\ \text{V}" />，<Latex tex="U_{2a} : U_{2b} = 1 : 2" /></div>

<div class="ex-step-sm" v-click="2"><b>（2）各副线圈的电流和输出功率：</b><br /><Latex tex="I_{2a} = \tfrac{20}{10}\ \text{A} = 2\ \text{A}" />，<Latex tex="P_{2a} = 40\ \text{W}" /><br /><Latex tex="I_{2b} = \tfrac{40}{20}\ \text{A} = 2\ \text{A}" />，<Latex tex="P_{2b} = 80\ \text{W}" /></div>

<div class="ex-step-sm" v-click="3"><b>（3）功率由两个副线圈一起承担，再求原线圈电流：</b><br /><Latex tex="P_1 = P_{2a} + P_{2b} = 120\ \text{W}" />，<Latex tex="I_1 = \tfrac{P_1}{U_1} = \tfrac{120}{220}\ \text{A} \approx 0.545\ \text{A}" /></div>

---
title: 课堂小结
clicks: 4
clickAnimation: none
---

# 课堂小结

<div class="page-grow">
<div class="step-list p13-summary">
<div class="step-item p13-item" v-click="1">
<span class="step-no">1</span>
<div class="p13-text">
<b>工作原理是互感</b>：原线圈中变化的电流产生变化的磁通量，铁芯把磁通量约束在闭合磁路中，副线圈中产生感应电动势。
</div>
</div>
<div class="step-item p13-item" v-click="2">
<span class="step-no">2</span>
<div class="p13-text">
<b>电动势比与电压比</b>：<Latex tex="\dfrac{E_1}{E_2} = \dfrac{n_1}{n_2}" /> 只需要<b>无漏磁</b>；<Latex tex="\dfrac{U_1}{U_2} = \dfrac{n_1}{n_2}" /> 还需要原、副线圈<b>无内阻</b>（<Latex tex="r_1=r_2=0" />）。
</div>
</div>
<div class="step-item p13-item" v-click="3">
<span class="step-no">3</span>
<div class="p13-text">
<b>功率与电流</b>：理想变压器无能量损耗，由 <Latex tex="P_1 = P_2" /> 得 <Latex tex="\dfrac{I_1}{I_2} = \dfrac{n_2}{n_1}" />（单副线圈）。
</div>
</div>
<div class="step-item p13-item" v-click="4">
<span class="step-no">4</span>
<div class="p13-text">
<b>实际变压器不是理想模型</b>：铜损、铁损使效率低于 1；原、副线圈的内阻压降与漏磁使实测 <Latex tex="U_2" /> 偏低。
</div>
</div>
</div>
</div>

---
title: 无线充电为什么充电效率较低？
clicks: 3
clickAnimation: none
---

<div class="page-grow">
<CallbackWireless3D :step="$clicks" />
</div>

---
layout: course-cover
title: 变压器
lesson: 第二课时
subtitle: 自耦变压器 · 互感器 · 动态分析
---

<CoverDecorationSvg />

---
title: 公式复习
clickAnimation: none
---

# 公式复习

<div class="page-grow l2-fsum">
<div class="l2-fsum-head">一个副线圈</div>
<div class="l2-fsum-head">多个副线圈</div>
<div class="l2-fsum-line"><Latex tex="\dfrac{U_1}{U_2}=\dfrac{n_1}{n_2}" /></div>
<div class="l2-fsum-line"><Latex tex="\dfrac{U_1}{n_1}=\dfrac{U_2}{n_2}=\dfrac{U_3}{n_3}" /></div>
<div class="l2-fsum-line"><Latex tex="P_1=P_2" /></div>
<div class="l2-fsum-line"><Latex tex="P_1=P_2+P_3" /></div>
<div class="l2-fsum-line"><Latex tex="\dfrac{I_1}{I_2}=\dfrac{n_2}{n_1}" /></div>
<div class="l2-fsum-line"><Latex tex="n_1I_1=n_2I_2+n_3I_3+\cdots" /></div>
</div>

---
title: 从实物到电路符号
clicks: 2
clickAnimation: none
---

<div class="page-grow">
<TransformerSymbolBridge3D :step="$clicks" />
</div>

---
title: 两种画法
clickAnimation: none
---

# 两种画法

<div class="page-grow">
<div class="l2-two">
<div class="l2-two-item">
<div class="l2-two-fig"><TransformerSymbolSvg /></div>
<div class="l2-two-cap">教材的画法：只画两个线圈</div>
</div>
<div class="l2-two-item">
<div class="l2-two-fig"><TransformerSymbolSvg :show-core="true" :turns-left="3" :turns-right="5" /></div>
<div class="l2-two-cap">很多习题、大学教材：中间一条竖线表示铁芯</div>
</div>
</div>
</div>

---
title: 只有一个线圈也能变压
clicks: 2
clickAnimation: none
---

<div class="page-grow">
<div class="ask">把副线圈去掉，只留一个线圈 —— 还能变压吗？</div>
<div class="l2-auto">
<div class="l2-auto-item">
<AutotransformerSvg variant="down" />
<div class="l2-auto-cap">甲：<Latex tex="U_1" /> 接整段、<Latex tex="U_2" /> 取一段 → 降压</div>
</div>
<div class="l2-auto-item">
<AutotransformerSvg variant="up" />
<div class="l2-auto-cap">乙：<Latex tex="U_2" /> 接整段、<Latex tex="U_1" /> 取一段 → 升压</div>
</div>
</div>
<div v-click="1" class="tip-hint l2-hint-sm">同一个线圈，一段当原线圈、另一段当副线圈，两个公式照样成立：<Latex tex="U_1/U_2=n_1/n_2" />、<Latex tex="I_1n_1=I_2n_2" />。</div>
<div v-click="2" class="info-hint l2-hint-sm">两段共用一根导线，省材料；<Latex tex="n_1" />、<Latex tex="n_2" /> 还能只差几匝，抽头一动就能调压。</div>
</div>

---
title: 环形自耦调压器
clicks: 1
clickAnimation: none
---

# 环形自耦调压器

<div class="page-grow l2-variac">
<div class="l2-variac-fig"><ToroidVariacSvg /></div>
<div class="l2-variac-body">
<div>绕组两端接电源，<Latex tex="U_1" /> 加在整个 <Latex tex="n_1" /> 上。</div>
<div>电刷在绕组上滑动，<Latex tex="U_2" /> 从「电刷 ↔ 绕组一端」取出，<Latex tex="n_2" /> 随电刷位置连续变化。</div>
<div v-click="1" class="tip-hint">转动旋钮 → <Latex tex="n_2" /> 连续变化 → <Latex tex="U_2" /> 连续可调：这就是实验室里的调压器。</div>
</div>
</div>

---
title: 变压器改变什么、不改变什么
clicks: 1
clickAnimation: none
---

# 变压器改变什么、不改变什么

<div class="page-grow">
<div class="l2-freq"><FrequencySameSvg /></div>
<div v-click="1" class="tip-hint">变压器只按匝数比缩放<strong>幅值</strong>：<Latex tex="u_2(t)=\dfrac{n_2}{n_1}u_1(t)" />。频率、周期、相位都不变 —— 频率由电源决定，变压器改不了。</div>
</div>

---
title: 电压互感器与电流互感器
clicks: 1
clickAnimation: none
---

<div class="page-grow l2-ct">
<div class="l2-ct-col">
<div class="l2-ct-head">电压互感器</div>
<div class="l2-ct-fig"><VoltageTransformerSvg /></div>
<div class="l2-ct-line">原线圈接在<strong>火线与零线</strong>之间（并联）</div>
<div class="l2-ct-line">副线圈接<strong>电压表</strong></div>
<div class="l2-ct-line">降压：<Latex tex="n_1>n_2" /></div>
<div v-click="1" class="l2-ct-line text-accent"><Latex tex="\dfrac{U_1}{U_2}=\dfrac{n_1}{n_2}" /></div>
</div>
<div class="l2-ct-col">
<div class="l2-ct-head">电流互感器</div>
<div class="l2-ct-fig"><CurrentTransformerSvg /></div>
<div class="l2-ct-line">原线圈就是<strong>火线</strong>绕铁芯 3 匝（串联）</div>
<div class="l2-ct-line"><strong>零线</strong>从铁芯旁直接通过，不接任何东西</div>
<div class="l2-ct-line">副线圈接<strong>电流表</strong>，升压（<Latex tex="n_2>n_1" />）</div>
<div v-click="1" class="l2-ct-line text-accent"><Latex tex="I_1 n_1 = I_2 n_2" /></div>
</div>
<div class="l2-ct-note">表量程很小，靠互感器把高电压、大电流按比例缩小后再测。</div>
</div>

---
title: 绕组用什么材料
clicks: 1
clickAnimation: none
---

# 绕组用什么材料

<div class="page-grow">
<div class="mini-note">绕组有电阻，电流通过就发热（铜损）—— 换电阻率更小的材料，损耗就更小。</div>
<table class="data-table l2-mat">
<thead>
<tr><th>材料</th><th><Latex tex="\rho/(10^{-8}\ \Omega\cdot\text{m})" /></th><th>与铜相比</th></tr>
</thead>
<tbody>
<tr><td>银</td><td>1.6</td><td>0.95</td></tr>
<tr><td>铜</td><td>1.7</td><td>1</td></tr>
<tr><td>金</td><td>2.4</td><td>1.4</td></tr>
<tr><td>铝</td><td>2.8</td><td>1.6</td></tr>
<tr><td>黄铜</td><td>5 ~ 7</td><td>3 ~ 4</td></tr>
</tbody>
</table>
<div v-click="1" class="tip-hint">银只比铜好 5%，价格却贵十几倍 —— 绕组实际用<strong>铜</strong>；金比铜差，镀金是防氧化不是降电阻；黄铜电阻率是铜的 3~4 倍，只用在插脚、接线柱这些要耐磨的地方。</div>
</div>

---
title: 铁芯为什么要叠片
clicks: 2
clickAnimation: none
---

# 铁芯为什么要叠片

<div class="page-grow l2-lam">
<div class="l2-lam-fig"><LaminationEddySvg /></div>
<div class="l2-lam-body">
<div>交变磁通穿过铁芯，铁芯内部也产生感应电流 —— <strong>涡流</strong>，它同样会让铁芯发热（铁损）。</div>
<div v-click="1">整块铁芯：涡流回路大、电阻小 → 涡流大、发热多。</div>
<div v-click="2">叠片铁芯：片间涂绝缘漆，涡流被限制在每一片内 → 回路变短、电阻变大 → 涡流小、发热少。</div>
</div>
</div>

---
layout: exercise-split
title: 例 3：滑片移动时，谁在变？
clicks: 3
hideQaMark: true
class: ex-tight
---

<template v-slot:stem>

<div><b class="ex-no">例 3</b>　理想变压器原线圈两端输入电压恒定的正弦交流电。副线圈电路中接有定值电阻 <Latex tex="R_0" />、最大阻值为 <Latex tex="3R" /> 的滑动变阻器和阻值为 <Latex tex="R" /> 的定值电阻，连接方式如图，电流表、电压表均为理想电表。滑片从 <Latex tex="a" /> 端向 <Latex tex="b" /> 端缓慢移动的过程中（　　）<br />A. 电流表示数增大　　B. 电压表示数先减小后增大<br />C. 原线圈输入功率不断减小　　D. <Latex tex="R_0" /> 消耗的功率减小</div>

</template>

<template v-slot:fig>

<DynamicCircuitOneSvg />

</template>

<div v-click="1"><div class="qa-mark">解析</div>原线圈电压恒定 → <Latex tex="U_2" /> 不变；滑片 <Latex tex="a\to b" />，副线圈负载总电阻变大。</div>

<div v-click="2"><Latex tex="I_2=U_2/R_{\text{总}}" /> 变小 → <Latex tex="I_1" /> 变小（A 错）；<Latex tex="P_1=P_2=U_2^2/R_{\text{总}}" /> 减小（C 对）。</div>

<div v-click="3"><Latex tex="U=U_2-I_2R_0" /> 增大（B 错）；<Latex tex="P_0=I_2^2R_0" /> 减小（D 对）。<span class="text-accent">CD</span></div>

---
title: 把副线圈折算到原线圈
clicks: 3
clickAnimation: none
---

# 把副线圈折算到原线圈

<div class="page-grow l2-eq">
<div class="l2-eq-fig"><EquivalentResistanceSvg /></div>
<div class="l2-eq-body">
<div>原线圈回路里再串一个电阻，两边的电压就都在变了 —— 还能用「<Latex tex="U_2" /> 不变」吗？</div>
<div v-click="1">从功率看：副线圈消耗 <Latex tex="P_2=\dfrac{U_2^2}{R_s}" />。对原线圈来说，它「看到」的等效电阻 <Latex tex="R'" /> 满足 <Latex tex="\dfrac{U_1^2}{R'}=P_1=P_2" />。</div>
<div v-click="2">由 <Latex tex="U_1=kU_2" />、<Latex tex="I_1=\dfrac{I_2}{k}" />（<Latex tex="k=\dfrac{n_1}{n_2}" />）得 <Latex tex="R'=\dfrac{U_1}{I_1}=k^2R_s" /></div>
<div v-click="3" class="tip-hint">副线圈的电阻按 <Latex tex="k^2" /> 放大后，原线圈回路就变回「电源 + <Latex tex="R_1" /> + <Latex tex="R'" />」的简单串联电路，直接分压分流。</div>
</div>
</div>

---
layout: exercise-split
title: 例 4：原线圈也串了电阻
clicks: 3
hideQaMark: true
class: ex-tight
---

<template v-slot:stem>

<div><b class="ex-no">例 4</b>　理想变压器原、副线圈匝数比 <Latex tex="n_1:n_2=2:1" />。原线圈回路中串有定值电阻 <Latex tex="R_1=4\ \Omega" />，接在 <Latex tex="U=36\ \text{V}" /> 的正弦交流电源上；副线圈电路与例 3 相同，其中 <Latex tex="R_0=2\ \Omega" />、变阻器最大阻值 <Latex tex="6\ \Omega" />、<Latex tex="R=2\ \Omega" />。滑片从 <Latex tex="a" /> 端向 <Latex tex="b" /> 端缓慢移动的过程中，原线圈电流 <Latex tex="I_1" /> 和副线圈电压 <Latex tex="U_2" /> 各如何变化？</div>

</template>

<template v-slot:fig>

<DynamicCircuitTwoSvg />

</template>

<div v-click="1"><div class="qa-mark">解析</div>滑片 <Latex tex="a\to b" />，副线圈总电阻由 <Latex tex="3.5\ \Omega" /> 增大到 <Latex tex="8\ \Omega" />。</div>

<div v-click="2">折算到原线圈：<Latex tex="R'=4R_s" /> 由 <Latex tex="14\ \Omega" /> 增大到 <Latex tex="32\ \Omega" />，原线圈回路总电阻由 <Latex tex="18\ \Omega" /> 增大到 <Latex tex="36\ \Omega" />。</div>

<div v-click="3"><Latex tex="I_1" /> 由 <Latex tex="2\ \text{A}" /> 减小到 <Latex tex="1\ \text{A}" />；<Latex tex="U_1=I_1R'" /> 由 <Latex tex="28\ \text{V}" /> 增大到 <Latex tex="32\ \text{V}" />，<Latex tex="U_2=U_1/2" /> 由 <Latex tex="14\ \text{V}" /> 增大到 <Latex tex="16\ \text{V}" />。<span class="text-accent">副线圈电压反而变大</span></div>

---
title: 课堂小结
clicks: 4
clickAnimation: none
---

# 课堂小结

<div class="page-grow">
<div class="step-list">
<div class="step-item" v-click="1">
<span class="step-no">1</span>
<div class="l2-sum-text"><b>自耦变压器</b>：一个线圈分两段用，<Latex tex="\dfrac{U_1}{U_2}=\dfrac{n_1}{n_2}" /> 照样成立；环形调压器靠电刷连续改变 <Latex tex="n_2" />。</div>
</div>
<div class="step-item" v-click="2">
<span class="step-no">2</span>
<div class="l2-sum-text"><b>互感器</b>：电压互感器并联、降压、配电压表；电流互感器串联、升压、配电流表 —— 都是让小量程电表去测大电压、大电流。</div>
</div>
<div class="step-item" v-click="3">
<span class="step-no">3</span>
<div class="l2-sum-text"><b>变压器不改变频率</b>，只按匝数比缩放幅值；减少铜损靠铜导线，减少铁损靠硅钢片叠压。</div>
</div>
<div class="step-item" v-click="4">
<span class="step-no">4</span>
<div class="l2-sum-text"><b>动态分析</b>：把副线圈折算成 <Latex tex="R'=k^2R_s" /> 串回原线圈回路，再分压分流 —— 原线圈有串联电阻时，<Latex tex="U_1" /> 不再是恒定的。</div>
</div>
</div>
</div>

---
layout: focus-question
title: 思考
---

<div class="p15-stack">
<div class="p15-main">为什么最终是交流电赢了直流电？</div>
<div class="p15-sub text-2xl leading-normal">变压器在国家电网中起什么作用？为什么要用超高压输电？</div>
</div>
