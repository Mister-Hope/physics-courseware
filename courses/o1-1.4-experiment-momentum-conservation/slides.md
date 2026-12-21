---
theme: default
title: "实验：验证动量守恒定律"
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
chapter-no: "1.4"
chapter: "第一章 动量守恒定律"
subtitle: 两个方案：气垫导轨 · 斜槽末端小球
---

<CoverDecorationSvg />

---
title: 碰撞中的动量守恒条件
clicks: 3
clickAnimation: none
---

<div class="page-grow">
<div class="ask">碰撞只持续几毫秒，为什么系统的动量还近似守恒？</div>
<div class="step-list o14-reasons">
<div class="step-item" v-click="1"><span class="step-no">1</span><div>把发生碰撞的两个物体看成一个<strong>系统</strong>。</div></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><div>碰撞时系统内的相互作用力 <Latex tex="F_{\text{内}}" /> 远大于外力，外力的冲量可以忽略。</div></div>
<div class="step-item" v-click="3"><span class="step-no">3</span><div>系统所受外力的冲量 <Latex tex="\sum F_{\text{外}}\Delta t\approx0" />，总动量近似守恒。</div></div>
</div>
<div class="tip-hint" v-click="3">所以实验要减小摩擦，并让碰撞沿同一方向发生。</div>
</div>

---
title: 实验思路
clicks: 4
---

<div class="page-grow">
<div class="ask">要验证 <Latex tex="m_1v_1+m_2v_2=m_1v_1'+m_2v_2'" />，实验要解决哪几件事？</div>
<div class="step-list o14-reasons">
<div class="step-item" v-click="1"><span class="step-no">1</span><div><strong>系统</strong>：碰撞的两个物体（两个滑块或两个小球）。</div></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><div><strong>外力</strong>：气垫导轨几乎无摩擦；斜槽末端水平，两球碰前、碰后都沿水平方向运动。</div></div>
<div class="step-item" v-click="3"><span class="step-no">3</span><div><strong>测量</strong>：两个质量 <Latex tex="m_1" />、<Latex tex="m_2" /> 和碰前、碰后的四个速度。</div></div>
<div class="step-item" v-click="4"><span class="step-no">4</span><div><strong>计算</strong>：比较碰前、碰后的总动量。</div></div>
</div>
</div>

---
title: 方案一：气垫导轨
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">气垫导轨怎样把摩擦减小到可以忽略？</div>
<div class="figure"><AirTrackSetup :step="$clicks" /></div>
<div class="step-list o14-reasons">
<div class="step-item" v-click="1"><span class="step-no">1</span><div><strong>调平</strong>：开气源，调节地脚螺丝，让滑块能静止或匀速运动。</div></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><div><strong>测速</strong>：挡光片宽 <Latex tex="d" />，遮光时间 <Latex tex="\Delta t" />，速度 <Latex tex="v=\dfrac{d}{\Delta t}" />。</div></div>
<div class="step-item" v-click="3"><span class="step-no">3</span><div><strong>比较</strong>：碰前、碰后各测一次，反向的速度记为负值。</div></div>
</div>
</div>

---
title: 三种碰撞
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">改变碰撞方式，碰前、碰后的总动量还相等吗？</div>
<div class="figure"><CollisionCases :step="$clicks" /></div>
<div class="tip-hint" v-click="3">三种情形都要测：碰前的 <Latex tex="v_1" />，碰后的 <Latex tex="v_1'" />、<Latex tex="v_2'" />。</div>
</div>

---
title: 方案二：斜槽末端小球
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">斜槽末端为什么要水平？铅垂线又有什么用？</div>
<div class="figure o14-incline-fig"><InclineSetup :step="$clicks" /></div>
<div class="o14-answer" v-click="1">末端水平：都做平抛，<Latex tex="t" /> 相同；铅垂线：定出起点 <Latex tex="O" />。</div>
</div>

---
title: 速度怎样变成能测的量
clicks: 3
---

<div class="page-grow page-grow-tight">
<div class="ask">两种方案，怎样把测速度变成量长度和时间？</div>
<div class="o14-measure-grid">
<div class="o14-measure" v-click="1">
<div class="o14-measure-title">气垫导轨 · 光电门</div>
<div class="o14-measure-eq"><Latex tex="v=\dfrac{d}{\Delta t}" /></div>
<div class="o14-measure-text"><Latex tex="d" /> 是挡光片宽度，<Latex tex="\Delta t" /> 是遮光时间。</div>
<div class="o14-measure-text">挡光片很窄，用这段的平均速度近似瞬时速度。</div>
</div>
<div class="o14-measure" v-click="2">
<div class="o14-measure-title">斜槽 · 平抛</div>
<div class="o14-measure-eq"><Latex tex="x=vt,\qquad t=\sqrt{\dfrac{2h}{g}}" /></div>
<div class="o14-measure-text">两球从同一高度飞出，下落时间 <Latex tex="t" /> 相同。</div>
<div class="o14-measure-text">代入 <Latex tex="v=x/t" />：<Latex tex="m_1x_1=m_1x_1'+m_2x_2'" />。</div>
</div>
</div>
<div class="tip-hint" v-click="3">斜槽方案连速度的数值都不必算：同一个 <Latex tex="t" /> 在等式两边约掉了。</div>
</div>

---
title: 碰后反向，速度怎么记？
clicks: 3
---

<div class="page-grow">
<div class="ask">碰后球 A 反弹回来，公式里的速度该写多少？</div>
<div class="step-list o14-reasons">
<div class="step-item" v-click="1"><span class="step-no">1</span><div>先规定正方向：取碰前 A 的运动方向为正。</div></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><div>碰后 A 的速度与正方向相反，记为 <Latex tex="v_1'=-0.082\ \text{m/s}" />。</div></div>
<div class="step-item" v-click="3"><span class="step-no">3</span><div><Latex tex="p'=0.200\times(-0.082)+0.300\times0.320=0.0796\ \text{kg}\cdot\text{m/s}" /></div></div>
</div>
<div class="o14-warn" v-click="3">漏掉负号：<Latex tex="0.200\times0.082+0.300\times0.320=0.1124\ \text{kg}\cdot\text{m/s}" />，相对误差约 <Latex tex="40\%" />。</div>
</div>

---
title: 一组实验数据
clicks: 3
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">把这些数代进去，碰前、碰后的总动量相等吗？</div>
<MomentumDataTable :step="$clicks" />
<div class="o14-data-row" v-click="1">碰前：<Latex tex="p=0.200\times0.400=0.0800\ \text{kg}\cdot\text{m/s}" /></div>
<div class="o14-data-row" v-click="2">碰后：<Latex tex="p'=0.200\times(-0.082)+0.300\times0.320=0.0796\ \text{kg}\cdot\text{m/s}" /></div>
<div class="tip-hint" v-click="3">相对误差 <Latex tex="\dfrac{|p'-p|}{p}=\dfrac{0.0004}{0.0800}=0.5\%" />，在实验误差范围内可以认为相等。</div>
</div>

---
title: 误差从哪里来
clicks: 4
---

<div class="page-grow">
<div class="ask">哪些操作会让碰前、碰后的总动量对不上？</div>
<div class="step-list o14-reasons">
<div class="step-item" v-click="1"><span class="step-no">1</span><div><strong>导轨未调平</strong>：重力的分力持续改变系统的动量。</div></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><div><strong>气垫层摩擦未消除</strong>：外力的冲量不能忽略。</div></div>
<div class="step-item" v-click="3"><span class="step-no">3</span><div><strong>挡光片太宽</strong>：测得的是遮光时间内的平均速度。</div></div>
<div class="step-item" v-click="4"><span class="step-no">4</span><div><strong>碰撞不在同一直线上</strong>：动量还分散到其他方向。</div></div>
</div>
<div class="tip-hint" v-click="4">误差只能分析、减小、如实记录，不能用改数据去凑结论。</div>
</div>

---
title: 练习：纸带上的碰前、碰后
clicks: 4
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">这条纸带上，碰前、碰后各该取哪一段？</div>
<div class="o14-given">已知 <Latex tex="m_A=0.40\ \text{kg}" />，<Latex tex="m_B=0.20\ \text{kg}" />，碰后两车粘在一起；相邻计数点 <Latex tex="T=0.1\ \text{s}" />。</div>
<div class="figure"><TapeStrip :step="$clicks" /></div>
<div class="o14-calc" v-click="1">碰前 BC：<Latex tex="v_1=\dfrac{17.12\ \text{cm}}{0.1\ \text{s}}=1.712\ \text{m/s}" />，<Latex tex="p=0.40\times1.712=0.6848\ \text{kg}\cdot\text{m/s}" />。</div>
<div class="o14-calc" v-click="3">碰后 DE：<Latex tex="v'=\dfrac{11.40\ \text{cm}}{0.1\ \text{s}}=1.14\ \text{m/s}" />，<Latex tex="p'=(0.40+0.20)\times1.14=0.6840\ \text{kg}\cdot\text{m/s}" />。</div>
<div class="tip-hint" v-click="4">相对误差约 <Latex tex="0.12\%" />，在实验误差范围内可以认为碰前、碰后总动量相等。</div>
</div>

---
title: 两套方案，同一个判断
clicks: 3
---

<div class="page-grow page-grow-tight">
<div class="ask">两套装置测的量不同，为什么都在验证同一个规律？</div>
<table class="data-table o14-compare">
<thead><tr><th>方案</th><th>怎样得到速度</th><th>比较什么</th></tr></thead>
<tbody>
<tr><td>气垫导轨</td><td>光电门测 <Latex tex="d" /><Latex tex="\Delta t" /></td><td><Latex tex="m_1v_1+m_2v_2=m_1v_1'+m_2v_2'" /></td></tr>
<tr><td>斜槽末端</td><td>量水平距离 <Latex tex="x" /></td><td><Latex tex="m_1x_1=m_1x_1'+m_2x_2'" /></td></tr>
</tbody>
</table>
<div class="step-list o14-reasons">
<div class="step-item" v-click="1"><span class="step-no">1</span><div>都在减小外力冲量，并把难测的速度换成能直接测的量。</div></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><div>在实验误差范围内，碰撞前、后的总动量相等。</div></div>
<div class="step-item" v-click="3"><span class="step-no">3</span><div>实验检验的是有限条件下的测量；定律的普适性来自大量实验。</div></div>
</div>
</div>

---
title: 练习：偏差指向哪里
clicks: 3
---

<div class="page-grow page-grow-tight">
<div class="ask">两种操作失误各会让算出的 <Latex tex="p'" /> 偏大还是偏小？</div>
<div class="half-grid o14-deviate">
<div>
<div class="mini-title">① 第二次释放位置偏低</div>
<div class="o14-deviate-body" v-click="1">第二次的 <Latex tex="v_1'" />、<Latex tex="v_2'" /> 都偏小，第一次的 <Latex tex="v_1" /> 不受影响，所以 <Latex tex="p'<p" />。</div>
</div>
<div class="divider-l">
<div class="mini-title">② 第一次槽末端略向上倾</div>
<div class="o14-deviate-body" v-click="2">第一次得到的 <Latex tex="v_1=x_1/t" /> 偏小，第二次碰后数据正常，所以比较时出现 <Latex tex="p'>p" />。</div>
</div>
</div>
<div class="tip-hint" v-click="3">判断偏差方向，要回到：这一步影响的是哪一个测量量？</div>
</div>
