---
theme: default
title: "波的描述"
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
chapter-no: "3.2"
chapter: "第三章 机械波"
subtitle: "用图像、波长、周期和波速描述一列波"
---

<CoverDecorationSvg />

---
title: 给一列波拍张照片
clicks: 2
clickAnimation: none
---

<div class="page-grow page-grow-tight w32-tight">
<div class="ask-lead w32-question">绳上这列波向右传播。怎样用一幅图记下这一刻的波？</div>
<WaveSnapshotLab :step="$clicks" />
<div class="w32-lead" v-click="1">选定一个时刻，把各质点此时的位置描进坐标系，就得到这一时刻<span class="w32-key">波的图像</span>。</div>
<div class="tip-hint w32-hint" v-click="2">横轴 <Latex tex="x" /> 表示各质点的平衡位置，纵轴 <Latex tex="y" /> 表示质点离开平衡位置的位移。</div>
</div>

---
title: 波形图与振动图像
clicks: 1
clickAnimation: none
---

<div class="page-grow page-grow-tight w32-tight">
<div class="ask w32-ask-center">这两条正弦曲线，描述的是同一件事吗？</div>
<WaveCompareFigure :show-details="$clicks >= 1" />
<div v-click="1">
<table class="compare-table">
<thead>
<tr><th></th><th>波形图</th><th>振动图像</th></tr>
</thead>
<tbody>
<tr><td>横轴</td><td>位置 <Latex tex="x" /></td><td>时间 <Latex tex="t" /></td></tr>
<tr><td>研究对象</td><td>各个质点</td><td>某一质点</td></tr>
<tr><td>对应时刻</td><td>某一时刻</td><td>各个时刻</td></tr>
</tbody>
</table>
</div>
</div>

---
title: 简谐波
---

# 简谐波

<div class="page-grow w32-tight">
<div class="wave-split">
<div class="wave-figure">

```comp CoordAxes
class: wave-figure
x-range: [0, 4.4]
y-range: [-1.35, 1.35]
x-axis: { quantity: x, unit: 'm' }
y-axis: { quantity: y, unit: 'cm' }
view: { width: 640, height: 360 }
font-scale: 1.4
ticks: { x: [1, 2, 3, 4], y: [-1, 1] }
curves:
  - formula: x => Math.sin(Math.PI * x)
    samples: 300
    color: var(--c-accent)
    width: 3.2
labels:
  - x: 0.5
    y: 1
    text: 正弦曲线
    anchor: top-right
    color: var(--c-accent)
    size: 15
```

</div>
<div class="wave-text">
<div class="wave-def">如果波的图像是正弦曲线，这样的波叫作<span class="w32-key">简谐波</span>。</div>
<div class="tip-hint">介质中有正弦波传播时，介质中的质点在做简谐运动。</div>
</div>
</div>
</div>

---
title: 波长
---

# 波长

<div class="page-grow w32-tight">
<div class="wave-split">
<div class="wave-figure"><WaveMeasureFigure kind="lambda" /></div>
<div class="wave-text">
<div class="wave-def">在波的传播方向上，振动相位总是相同的两个相邻质点间的距离，叫作<span class="w32-key">波长</span>，用 <Latex tex="\lambda" /> 表示。</div>
<div class="info-hint">横波中，两个相邻波峰（或波谷）之间的距离等于波长；纵波中，两个相邻密部（或疏部）之间的距离等于波长。</div>
</div>
</div>
</div>

---
title: 周期与频率
---

# 周期与频率

<div class="page-grow w32-tight">
<div class="wave-split">
<div class="wave-figure"><WaveMeasureFigure kind="period" /></div>
<div class="wave-text">
<div class="wave-def">波动中各个质点的振动周期（或频率）相同，都等于波源的振动周期（或频率），这个周期（或频率）也叫波的<span class="w32-key">周期（或频率）</span>。</div>
<div class="wave-eq"><Latex tex="f = \dfrac{1}{T}" /></div>
<div class="tip-hint">经过一个周期 <Latex tex="T" />，振动在介质中传播的距离等于一个波长 <Latex tex="\lambda" />。</div>
</div>
</div>
</div>

---
title: 波速
---

# 波速

<div class="page-grow w32-tight">
<div class="wave-split">
<div class="wave-text">
<div class="wave-def">机械波在介质中的传播速度由介质本身的性质决定，不同介质中波速不同；声速还与温度有关。</div>
<div class="wave-eq"><Latex tex="v = \dfrac{\lambda}{T} = \lambda f" /></div>
<div class="tip-hint">波从一种介质进入另一种介质时，频率不变，波速和波长会改变。</div>
</div>
<table class="speed-table">
<caption><Latex tex="0\ \text{°C}" /> 时几种介质中的声速</caption>
<thead>
<tr><th>介质</th><th>声速 <Latex tex="\text{m/s}" /></th></tr>
</thead>
<tbody>
<tr><td>空气</td><td>332</td></tr>
<tr><td>水</td><td>1450</td></tr>
<tr><td>铜</td><td>3800</td></tr>
<tr><td>铁</td><td>4900</td></tr>
<tr><td>玻璃</td><td>5000~6000</td></tr>
<tr><td>松木</td><td>约 3320</td></tr>
<tr><td>软木</td><td>430~530</td></tr>
<tr><td>橡胶</td><td>30~50</td></tr>
</tbody>
</table>
</div>
</div>

---
title: 三个量由谁决定
clicks: 1
clickAnimation: none
---

<div class="page-grow page-grow-tight w32-tight">
<div class="ask w32-ask-center">改变波源频率，或换一种介质，<Latex tex="v" />、<Latex tex="\lambda" />、<Latex tex="T" /> 各怎样变化？</div>
<WaveRelation />
<div class="w32-rules" v-click="1">
<div class="w32-rule"><span class="w32-rule-k">波速 <Latex tex="v" /></span><span>由介质决定</span></div>
<div class="w32-rule"><span class="w32-rule-k">频率 <Latex tex="f" /></span><span>由波源决定，<Latex tex="T = 1/f" /></span></div>
<div class="w32-rule"><span class="w32-rule-k">波长 <Latex tex="\lambda" /></span><span><Latex tex="\lambda = v/f" />，随介质与频率改变</span></div>
</div>
</div>

---
title: 波向右传播，P 点向哪运动？
clicks: 2
clickAnimation: none
---

<div class="page-grow page-grow-tight w32-tight">
<div class="wave-split">
<div class="wave-figure"><WaveShiftFigure :step="$clicks" /></div>
<div class="wave-text">
<div class="ask">波向右传播，<Latex tex="P" /> 点向哪运动？</div>
<div class="wave-step" v-click="1"><span class="wave-step-key">微移法</span>把波形沿传播方向平移一小段，<Latex tex="P" /> 到达 <Latex tex="P'" />，<Latex tex="P" /> 向下运动。</div>
<div class="wave-step" v-click="2"><span class="wave-step-key">上下坡法</span>沿传播方向看，<Latex tex="P" /> 位于上坡段，向下运动。</div>
</div>
</div>
</div>

---
title: 练习：判断振动方向
clicks: 2
clickAnimation: none
---

# 练习：判断振动方向

<div class="page-grow page-grow-tight w32-tight">
<div class="ex-split">
<div class="ex-figure"><WaveExerciseFigure :show-answers="$clicks >= 1" /></div>
<div class="ex-side">
<div class="ex-stem">波沿 <Latex tex="+x" /> 方向传播，判断 <Latex tex="A" />、<Latex tex="B" />、<Latex tex="C" />、<Latex tex="D" /> 四个质点的振动方向，并说明它们的速度大小如何变化。</div>
<div class="ex-answer" v-click="1"><span class="ex-key">方向</span><Latex tex="A" />、<Latex tex="D" /> 向下；<Latex tex="B" />、<Latex tex="C" /> 向上。</div>
<div class="ex-answer" v-click="2"><span class="ex-key">速度</span><Latex tex="A" />、<Latex tex="C" /> 速度增大；<Latex tex="B" />、<Latex tex="D" /> 速度减小。</div>
</div>
</div>
</div>

---
title: 两个时刻的波形能确定传播方向吗？
clicks: 2
clickAnimation: none
---

<div class="page-grow page-grow-tight w32-tight">
<div class="wave-split">
<div class="wave-figure"><WaveAmbiguousFigure /></div>
<div class="wave-text">
<div class="wave-def">实线是 <Latex tex="t = 0" /> 时的波形，虚线是 <Latex tex="t = 0.1\ \text{s}" /> 后的波形。</div>
<div class="ask">能判定这列波向哪个方向传播吗？</div>
<div class="warn-hint" v-click="1">不能唯一确定。</div>
<div class="wave-step" v-click="2">若向右传播，波形移动 <Latex tex="0.3\ \text{m}" />；若向左传播，波形移动 <Latex tex="1.7\ \text{m}" />，两种情况都可能。</div>
</div>
</div>
</div>

---
title: 例题：波速和周期的计算
clicks: 3
---

# 例题：波速和周期的计算

<div class="page-grow page-grow-tight w32-tight">
<div class="ex-split">
<div class="ex-figure"><WaveExampleFigure /></div>
<div class="ex-side">
<div class="ex-stem">一列简谐波沿 <Latex tex="x" /> 轴传播，波长 <span class="nowrap"><Latex tex="\lambda = 0.24\ \text{m}" />。</span>实线是某时刻的波形，虚线是 <Latex tex="0.5\ \text{s}" /> 后的波形。已知周期 <Latex tex="T > 0.5\ \text{s}" />，求波速和周期。</div>
<div class="ex-step" v-click="1"><span class="ex-step-no">1</span><div>因为 <Latex tex="T > 0.5\ \text{s}" />，所以 <Latex tex="0.5\ \text{s}" /> 内波传播的距离小于一个波长。</div></div>
<div class="ex-step" v-click="2"><span class="ex-step-no">2</span><div>若波向左传播：<Latex tex="\Delta x = 0.06\ \text{m} = \dfrac{\lambda}{4}" />，<br /><Latex tex="v = \dfrac{\Delta x}{\Delta t} = 0.12\ \text{m/s}" />，<Latex tex="T = \dfrac{\lambda}{v} = 2.0\ \text{s}" />。</div></div>
<div class="ex-step" v-click="3"><span class="ex-step-no">3</span><div>若波向右传播：<Latex tex="\Delta x = 0.18\ \text{m} = \dfrac{3\lambda}{4}" />，<br /><Latex tex="v = \dfrac{\Delta x}{\Delta t} = 0.36\ \text{m/s}" />，<Latex tex="T = \dfrac{\lambda}{v} \approx 0.67\ \text{s}" />。</div></div>
</div>
</div>
</div>

---
title: 练习：质点 P 的振动
clicks: 3
clickAnimation: none
---

# 练习：质点 P 的振动

<div class="page-grow page-grow-tight w32-tight">
<div class="ex-split">
<div class="ex-figure"><WaveParticleFigure :step="$clicks" /></div>
<div class="ex-side">
<div class="ex-stem">一列简谐横波沿 <Latex tex="x" /> 轴正方向传播，<Latex tex="P" /> 是介质中的一个质点。</div>
<div class="ex-answer" v-click="1"><span class="ex-key">此时刻</span><Latex tex="P" /> 的速度向上，加速度向下。</div>
<div class="ex-answer" v-click="2"><span class="ex-key">经过 <Latex tex="\dfrac{T}{4}" /></span><Latex tex="P" /> 的速度向下，加速度向下。</div>
<div class="ex-answer" v-click="3"><span class="ex-key">一个周期</span>路程为 <Latex tex="4A_0" />；<Latex tex="\dfrac{T}{4}" /> 内的路程一般<br /><span class="nowrap">不是</span> <Latex tex="A_0" />。</div>
</div>
</div>
</div>

---
title: 练习：声波从空气进入水中
clicks: 3
clickAnimation: none
---

# 练习：声波从空气进入水中

<div class="page-grow page-grow-tight w32-tight">
<div class="ex-stem">在空气中波长为 <Latex tex="1\ \text{m}" /> 的声波，由空气传入水中，声波在水中的频率和波长各是多少？（此时温度为 <Latex tex="0\ \text{°C}" />）</div>
<div class="info-hint"><Latex tex="0\ \text{°C}" /> 时，空气中声速 <Latex tex="332\ \text{m/s}" />，水中声速 <Latex tex="1450\ \text{m/s}" />。</div>
<div class="ex-steps">
<div class="ex-step" v-click="1"><span class="ex-step-no">1</span><div>频率由波源决定，传入水中不变：<Latex tex="f = \dfrac{v_{\text{空气}}}{\lambda_{\text{空气}}} = \dfrac{332}{1} = 332\ \text{Hz}" />。</div></div>
<div class="ex-step" v-click="2"><span class="ex-step-no">2</span><div>水中的波速 <Latex tex="v_{\text{水}} = 1450\ \text{m/s}" />。</div></div>
<div class="ex-step" v-click="3"><span class="ex-step-no">3</span><div>水中的波长 <Latex tex="\lambda_{\text{水}} = \dfrac{v_{\text{水}}}{f} = \dfrac{1450}{332} \approx 4.37\ \text{m}" />。</div></div>
</div>
</div>

---
title: 一列波的描述
---

<div class="page-grow page-grow-tight w32-tight">
<div class="sum-chain">
<div class="sum-node">波形图</div>
<span class="sum-arrow">→</span>
<div class="sum-node">波长、周期、频率</div>
<span class="sum-arrow">→</span>
<div class="sum-node sum-node-main"><Latex tex="v = \lambda f" /></div>
<span class="sum-arrow">→</span>
<div class="sum-node">方向判断</div>
</div>
<div class="sum-list">
<div class="sum-row"><span class="sum-key">波形图</span><span>某一时刻各个质点的位移，横轴是平衡位置 <Latex tex="x" />。</span></div>
<div class="sum-row"><span class="sum-key">三个量</span><span>波长 <Latex tex="\lambda" />、周期 <Latex tex="T" />、频率 <Latex tex="f" /> 的关系：<Latex tex="v = \lambda f" />。</span></div>
<div class="sum-row"><span class="sum-key">方向</span><span>波的传播方向与质点振动方向可以互相判断。</span></div>
</div>
</div>
