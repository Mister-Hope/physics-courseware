---
theme: default
title: "简谐运动的描述"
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
chapter-no: "2.2"
chapter: "第二章 机械振动"
subtitle: "振幅 · 周期 · 相位"
---

<CoverDecorationSvg />

---
clicks: 3
title: "怎样描述简谐运动"
---

<div class="page-grow page-grow-tight shm-intro">
<div class="shm-intro-q">做简谐运动的物体，不断重复同样的运动。怎样描述这种运动？</div>
<div class="shm-intro-figure"><SpringOscillatorSvg /></div>
<div class="shm-intro-grid">
<div class="shm-intro-item">
<mdi-arrow-expand-horizontal class="icon-lg" />
<span>振动幅度有多大？</span>
<b class="shm-intro-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">振幅 <Latex tex="A" /></b>
</div>
<div class="shm-intro-item">
<mdi-timer-outline class="icon-lg" />
<span>振动有多快？</span>
<b class="shm-intro-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">周期 <Latex tex="T" />、频率 <Latex tex="f" /></b>
</div>
<div class="shm-intro-item">
<mdi-sine-wave class="icon-lg" />
<span>从哪儿开始、步调怎样？</span>
<b class="shm-intro-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">相位</b>
</div>
</div>
</div>

---
clicks: 2
title: "振幅"
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">振子离开平衡位置的最大距离是多少？</div>
<div class="shm-figure"><SpringOscillatorSvg :show-amplitude="$clicks >= 1" /></div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">振幅是离开平衡位置的最大距离，用 <Latex tex="A" /> 表示；<Latex tex="|x|\le A" />，运动范围是 <Latex tex="2A" />。</div>
<div class="ask">振幅就是路程吗？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">不是。振幅只描述离开平衡位置的最大距离；路程是实际运动轨迹的长度，与运动过程有关。</div>
</div>

---
clicks: 2
title: "一次全振动与周期"
---

# 一次全振动与周期

<div class="page-grow page-grow-tight">
<div class="shm-wide-left">
<div class="stack-tight"><FullVibrationGraph :step="$clicks" /></div>
<div class="stack-tight">
<div class="ask">振子完成一次全振动，经过怎样的路径？用多长时间？</div>
<div class="shm-path shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">O → M → O → M′ → O</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">从 <Latex tex="O" /> 出发，经 <Latex tex="M" /> 回到 <Latex tex="O" />，再经 <Latex tex="M'" /> 回到 <Latex tex="O" />，这样的完整运动叫一次全振动。完成一次全振动的时间叫周期 <Latex tex="T" />；一次全振动的路程是 <Latex tex="4A" />。</div>
<div class="summary-line shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">不管从哪个位置开始计时，一次全振动的时间都相同。</div>
</div>
</div>
</div>

---
clicks: 1
title: "周期、频率与圆频率"
---

# 周期、频率与圆频率

<div class="page-grow page-grow-tight">
<div class="ask">振动有多快？周期、频率和圆频率之间有什么关系？</div>
<div class="half-grid">
<div class="divider-l stack">
<div class="mini-title">周期与频率</div>
<div class="shm-formula"><Latex tex="f=\frac{1}{T}" /></div>
<div>频率的单位是赫兹（<Latex tex="\text{Hz}" />）。</div>
<div><Latex tex="1\ \text{Hz}=1\ \text{s}^{-1}" /></div>
<div><Latex tex="T" /> 越小，<Latex tex="f" /> 越大，振动越快。</div>
</div>
<div class="divider-l stack">
<div class="mini-title">圆频率</div>
<div class="shm-formula"><Latex tex="\omega=\frac{2\pi}{T}=2\pi f" /></div>
<div>圆频率也表示振动的快慢。</div>
<div>单位是 <Latex tex="\text{rad/s}" />。</div>
<div>简谐运动的表达式：<Latex tex="x=A\sin(\omega t+\varphi)" />。</div>
</div>
</div>
<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">测出 <Latex tex="n" /> 次全振动的时间 <Latex tex="t" />，周期 <Latex tex="T=t/n" />；<Latex tex="n" /> 取大一些可以减小测量误差。</div>
</div>

---
clicks: 2
title: "周期与振幅无关"
---

# 周期与振幅无关

<div class="page-grow page-grow-tight">
<div class="ask">振幅变小，周期会变吗？</div>

```comp CoordAxes
class: shm-chart
x-range: [0, 2.2]
y-range: [-1.25, 1.25]
x-axis: { quantity: t, unit: s }
y-axis: { quantity: x, unit: m }
view: { width: 900, height: 260 }
ticks: { x: [0, 0.5, 1, 1.5, 2], y: [-1, 0, 1], origin: false, labels: true, arrows: true }
curves:
  - formula: t => Math.sin(2 * Math.PI * t)
    samples: 360
    color: var(--c-accent)
    width: 2.6
  - formula: t => 0.5 * Math.sin(2 * Math.PI * t)
    samples: 360
    color: var(--c-sky)
    width: 2.4
labels:
  - { x: 0.25, y: 1, tex: A, anchor: top, dy: -4, dot: 3, dotColor: var(--c-accent) }
  - { x: 0.25, y: 0.5, tex: '\frac{A}{2}', anchor: top, dy: -4, dot: 3, dotColor: var(--c-sky) }
  - { x: 1.25, y: 0, tex: T, anchor: bottom, dy: 4 }
```

<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">两次实验的周期相同：振幅减小，周期不变。</div>
<div class="summary-line shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">所有简谐运动的周期都与振幅无关。</div>
</div>

---
clicks: 2
title: "相位与初相"
---

# 相位与初相

<div class="page-grow page-grow-tight">
<div class="ask">三个振子的振幅、周期都相同，振动步调相同吗？</div>
<div class="shm-chart"><PhaseWaves :step="$clicks" /></div>
<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">相位 <Latex tex="\omega t+\varphi" /> 描述振动在某一时刻的状态；<Latex tex="\varphi" /> 是 <Latex tex="t=0" /> 时的相位，叫初相。</div>
</div>

---
title: "简谐运动的表达式"
---

# 简谐运动的表达式

<div class="page-grow page-grow-tight">
<div class="ask">改变振幅、周期或初相，振动图象怎样变化？</div>
<ShmExplorer />
<div class="summary-line"><Latex tex="A" />、<Latex tex="T" />、<Latex tex="\varphi" /> 确定后，简谐运动的表达式和图象就确定了。</div>
</div>

---
title: "相位差"
---

# 相位差

<div class="page-grow page-grow-tight">
<div class="ask">两个同频率的简谐运动，步调相差多少？</div>
<PhaseComparison />
<div class="summary-line">同相：<Latex tex="\Delta\varphi=0" />；反相：<Latex tex="\Delta\varphi=\pm\pi" />。</div>
</div>

---
layout: exercise-split
title: "例题：可能的周期"
clicks: 3
---

<template v-slot:stem>

<div>振子在 <Latex tex="O" /> 点附近做简谐运动。从 <Latex tex="O" /> 点开始计时，<Latex tex="3\ \text{s}" /> 时第一次经过 <Latex tex="M" /> 点，再经过 <Latex tex="2\ \text{s}" /> 第二次经过 <Latex tex="M" /> 点。<br />求振动的周期。</div>

</template>

<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">情形一：第一次经过 <Latex tex="M" /> 时远离平衡位置。<Latex tex="O\to M" /> 用 <Latex tex="3\ \text{s}" />，<Latex tex="M" /> 到最大位移用 <Latex tex="1\ \text{s}" />，则 <Latex tex="\dfrac{T}{4}=4\ \text{s}" />，<Latex tex="T=16\ \text{s}" />。</div>

<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">情形二：第一次经过 <Latex tex="M" /> 时向平衡位置运动。设从 <Latex tex="O" /> 到 <Latex tex="M" /> 的对称点用时 <Latex tex="t'" />，则 <Latex tex="\dfrac{T}{2}+t'=3\ \text{s}" />，<Latex tex="\dfrac{T}{4}-t'=1\ \text{s}" />。两式相加得 <Latex tex="\dfrac{3T}{4}=4\ \text{s}" />，<Latex tex="T=\dfrac{16}{3}\ \text{s}" />。</div>

<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">所以周期可能是 <Latex tex="16\ \text{s}" /> 或 <Latex tex="\dfrac{16}{3}\ \text{s}" />。</div>

---
clicks: 4
title: "从振动过程求表达式"
---

<div class="page-grow page-grow-tight">
<div class="ask">弹簧振子的平衡位置为 <Latex tex="O" /> 点，在 <Latex tex="B" />、<Latex tex="C" /> 两点之间做简谐运动，<Latex tex="B" />、<Latex tex="C" /> 相距 <Latex tex="20\ \text{cm}" />。小球经过 <Latex tex="B" /> 点时开始计时，经过 <Latex tex="0.5\ \text{s}" /> 首次到达 <Latex tex="C" /> 点。求：（1）画出小球在第一个周期内的 <Latex tex="x\text{-}t" /> 图像；（2）<Latex tex="5\ \text{s}" /> 内小球通过的路程及 <Latex tex="5\ \text{s}" /> 末小球的位移。</div>
<div class="shm-wide-left">
<div class="stack-tight"><ExampleGraph :class="{ 'shm-hidden': $clicks < 3 }" /></div>
<div class="stack-tight">
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">振幅 <Latex tex="A=\dfrac{BC}{2}=0.1\ \text{m}" />；<Latex tex="B\to C" /> 是半个周期，<Latex tex="T=2\times0.5\ \text{s}=1.0\ \text{s}" />。</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }"><Latex tex="\omega=\dfrac{2\pi}{T}=2\pi\ \text{rad/s}" />；<Latex tex="t=0" /> 时在 <Latex tex="B" />（正向最大位移），<Latex tex="\varphi_0=\dfrac{\pi}{2}" />，<Latex tex="x=0.1\sin\left(2\pi t+\dfrac{\pi}{2}\right)\ \text{m}" />。</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 4 }"><Latex tex="5\ \text{s}=5T" />；路程 <Latex tex="s=5\times4A=2\ \text{m}" />；回到 <Latex tex="B" />，位移 <Latex tex="x=0.1\ \text{m}" />。</div>
</div>
</div>
</div>

---
clicks: 4
title: "从振动图像读出信息"
---

# 从振动图像读出信息

<div class="page-grow page-grow-tight">
<div class="shm-wide-left">
<div class="stack-tight"><ReadingGraph /></div>
<div class="stack-tight">
<div class="ask">从振动图像能读出哪些信息？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">振幅 <Latex tex="A=0.2\ \text{m}" />；周期 <Latex tex="T=2\ \text{s}" />，频率 <Latex tex="f=0.5\ \text{Hz}" />。</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">初相 <Latex tex="\varphi=\pi/3" />；表达式 <Latex tex="x=0.2\sin(\pi t+\pi/3)\ \text{m}" />。</div>
<div class="ask">变式：<Latex tex="t=0.5\ \text{s}" /> 时，位移是多少？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }"><Latex tex="x=0.2\sin(\pi/2+\pi/3)=0.2\sin(5\pi/6)=0.1\ \text{m}" />。</div>
<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 4 }">图象不是轨迹：振子沿直线运动，图象描述的是位移随时间的变化。</div>
</div>
</div>
</div>

---
title: "课堂小结"
---

# 课堂小结

<div class="page-grow page-grow-tight">
<div class="shm-summary-main"><Latex tex="x=A\sin(\omega t+\varphi)" /></div>
<div class="shm-summary-grid">
<div class="shm-summary-item"><div class="mini-title">振幅 <Latex tex="A" /></div><div>离开平衡位置的最大距离。</div></div>
<div class="shm-summary-item"><div class="mini-title">周期 <Latex tex="T" /></div><div>完成一次全振动的时间。</div></div>
<div class="shm-summary-item"><div class="mini-title">频率 <Latex tex="f" /></div><div><Latex tex="f=1/T" />，单位 <Latex tex="\text{Hz}" />。</div></div>
<div class="shm-summary-item"><div class="mini-title">圆频率 <Latex tex="\omega" /></div><div><Latex tex="\omega=2\pi/T=2\pi f" />。</div></div>
<div class="shm-summary-item"><div class="mini-title">初相 <Latex tex="\varphi" /></div><div><Latex tex="t=0" /> 时的相位。</div></div>
<div class="shm-summary-item"><div class="mini-title">相位差 <Latex tex="\Delta\varphi" /></div><div>两个同频率振动的步调差异。</div></div>
</div>
<div class="summary-line"><Latex tex="A" />、<Latex tex="T" />、<Latex tex="\varphi" /> 确定后，简谐运动就确定了。</div>
</div>
