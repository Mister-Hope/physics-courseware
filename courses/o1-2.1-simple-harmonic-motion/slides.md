---
theme: default
title: "简谐运动"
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
chapter-no: "2.1"
chapter: "第二章 机械振动"
subtitle: "弹簧振子的位移随时间怎样变化"
---

<CoverDecorationSvg />

---
clicks: 2
title: "机械振动"
---

<div class="page-grow page-around">
<div class="ask ask-lead">钟摆来回摆动，浮标上下浮动，扁担下的物体颤动，树梢在微风中摇摆……这些运动有什么共同点？</div>
<div v-click="1" class="mini-title">物体或物体的一部分在某一位置附近做往复运动</div>
<div v-click="2" class="tip-hint">物体或物体的一部分在某一位置附近的往复运动，叫作<span class="def-term">机械振动</span>，简称振动。</div>
</div>

---
clicks: 3
title: "弹簧振子"
---

# 弹簧振子

<div class="page-grow page-grow-tight">
<div class="ask">把小球拉向右方后放开，它会怎样运动？</div>
<SpringDemo :step="$clicks" />
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">弹簧未形变时，小球所受合力为 <Latex tex="0" />，这个位置叫平衡位置。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">放开后，小球在平衡位置附近往复运动。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">忽略弹簧质量、空气阻力，小球和弹簧组成的系统叫弹簧振子。</div>
</div>

---
clicks: 1
title: "记录振动的位置"
---

<div class="page-grow">
<div class="ask ask-lead">怎样记录小球在不同时刻的位置？</div>
<div class="half-grid">
<div class="stack-tight">
<div class="mini-title">频闪照相</div>
<StrobeStripSvg />
<div class="mini-note">每隔 <Latex tex="0.05\ \text{s}" /> 记录一次小球的位置</div>
</div>
<div class="stack-tight">
<div class="mini-title">用白纸记录</div>
<PaperTraceSvg />
<div class="mini-note">铅笔随小球振动，白纸被匀速拖动</div>
</div>
</div>
<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">每隔相等的时间记录一次位置，把时刻 <Latex tex="t" /> 与位置 <Latex tex="x" /> 对应起来，就得到位移—时间图像。</div>
</div>

---
clicks: 3
title: "位移—时间图像"
---

# 位移—时间图像

<div class="page-grow">
<div class="shm-wide-left">
<div class="stack-tight">
<StrobeGraph :step="$clicks" />
</div>
<div class="stack-tight">
<div class="ask">怎样把频闪照片变成 <Latex tex="x\text{-}t" /> 图像？</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">以平衡位置为坐标原点，沿振动方向建立 <Latex tex="x" /> 轴，规定向右为正。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">把每一时刻 <Latex tex="t" /> 与对应的位移 <Latex tex="x" /> 描在坐标系中。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">用平滑曲线连接各点，得到位移—时间图像，即 <Latex tex="x\text{-}t" /> 图像。</div>
</div>
</div>
</div>

---
clicks: 3
title: "检验正弦曲线"
---

<div class="page-grow page-grow-tight">
<div class="ask ask-lead">这条 <Latex tex="x\text{-}t" /> 曲线是正弦曲线吗？</div>
<div class="shm-wide-left">
<div class="stack-tight">
<SineCurveGraph show-dots :step="$clicks" />
</div>
<div class="stack-tight">
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">假定它是正弦曲线：振幅 <Latex tex="A=4\ \text{cm}" />，周期 <Latex tex="T=0.8\ \text{s}" />，得 <Latex tex="x=4\sin(2.5\pi t)\ \text{cm}" />。</div>
<table class="shm-table shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">
<thead>
<tr><th><Latex tex="t/\text{s}" /></th><th>图上量得 <Latex tex="x/\text{cm}" /></th><th>公式算得 <Latex tex="x/\text{cm}" /></th></tr>
</thead>
<tbody>
<tr><td>0.05</td><td>1.5</td><td>1.5</td></tr>
<tr><td>0.10</td><td>2.8</td><td>2.8</td></tr>
<tr><td>0.15</td><td>3.7</td><td>3.7</td></tr>
<tr><td>0.20</td><td>4.0</td><td>4.0</td></tr>
</tbody>
</table>
<div class="tip-hint shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">图上量得的值与公式算得的值在误差范围内相等，图线是正弦曲线。</div>
</div>
</div>
</div>

---
clicks: 3
title: "简谐运动"
---

<div class="page-grow page-around">
<div class="ask ask-lead">位移与时间的关系遵从正弦函数规律，振动图像是一条正弦曲线的振动，叫什么？</div>
<div v-click="1" class="shm-answer-name">简谐运动</div>
<DefinitionBox v-click="2" term="简谐运动" tone="gold">
<div>如果物体的位移与时间的关系遵从正弦函数的规律，即它的振动图像（<Latex tex="x\text{-}t" /> 图像）是一条正弦曲线，这样的振动是一种<span class="def-term">简谐运动</span>。</div>
</DefinitionBox>
<div v-click="3" class="tip-hint">简谐运动是最基本的振动。</div>
</div>

---
clicks: 3
title: "图像与轨迹"
---

<div class="page-grow page-grow-tight">
<div class="shm-wide-left">
<div class="stack-tight">
<SineCurveGraph />
</div>
<div class="stack-tight">
<div class="ask">这条 <Latex tex="x\text{-}t" /> 图像就是小球运动的轨迹吗？</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">不是。<Latex tex="x\text{-}t" /> 图像描述的是位移随时间的变化：横轴是时间，纵轴是位移。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">小球的实际路径是一条直线——在平衡位置两侧沿杆往复运动。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }"><StraightTrackSvg /></div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">图线上某点的纵坐标，是小球在该时刻相对平衡位置的位移。</div>
</div>
</div>
</div>

---
clicks: 3
title: "竖直弹簧振子"
---

<div class="page-grow page-grow-tight">
<div class="ask">把钢球向上托起后释放，每隔 <Latex tex="0.04\ \text{s}" /> 拍一帧，会看到什么？</div>
<VerticalStrobeSvg :step="$clicks" />
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">钢球原来静止的位置是平衡位置。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }">把照片上端对齐、按时间向右铺开，就得到各个时刻钢球的位置。</div>
<div class="shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }">钢球高度随时间的变化，也是一条正弦曲线。</div>
</div>

---
clicks: 3
title: "从振动图像读出信息"
---

# 从振动图像读出信息

<div class="page-grow page-grow-tight">
<div class="shm-wide-left">
<div class="stack-tight">
<ReadingGraph />
</div>
<div class="stack-tight">
<div class="ask">（1）小球离开平衡位置的最大距离是多少？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }"><Latex tex="4\ \text{cm}" /></div>
<div class="ask">（2）<Latex tex="t=1.5\ \text{s}" /> 和 <Latex tex="t=2.5\ \text{s}" /> 时，小球在什么位置？向哪个方向运动？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }"><Latex tex="t=1.5\ \text{s}" />：平衡位置右侧 <Latex tex="2.8\ \text{cm}" /> 处，向负方向运动；<br /><Latex tex="t=2.5\ \text{s}" />：平衡位置左侧 <Latex tex="2.8\ \text{cm}" /> 处，向负方向运动。</div>
<div class="ask">（4）第 <Latex tex="2\ \text{s}" /> 末的位移是多少？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }"><Latex tex="0" /></div>
</div>
</div>
</div>

---
clicks: 3
title: "从振动图像读出信息"
---

# 从振动图像读出信息

<div class="page-grow page-grow-tight">
<div class="shm-wide-left">
<div class="stack-tight">
<ReadingGraph />
</div>
<div class="stack-tight">
<div class="ask">（3）哪些时间内，小球的位移方向与速度方向相同？哪些时间内相反？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 1 }">相同：<Latex tex="0\sim1\ \text{s}" />、<Latex tex="2\sim3\ \text{s}" />；相反：<Latex tex="1\sim2\ \text{s}" />、<Latex tex="3\sim4\ \text{s}" />。</div>
<div class="ask">（5）前 <Latex tex="2\ \text{s}" /> 内小球通过的路程是多少？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 2 }"><Latex tex="2A=8\ \text{cm}" /></div>
<div class="ask">变式：前 <Latex tex="3\ \text{s}" /> 内的路程是多少？</div>
<div class="shm-ans shm-reveal" :class="{ 'shm-hidden': $clicks < 3 }"><Latex tex="3A=12\ \text{cm}" /></div>
</div>
</div>
</div>

---
title: "课堂小结"
---

# 课堂小结

<div class="page-grow">
<div class="shm-summary-grid">
<div class="shm-summary-item"><div class="mini-title">机械振动</div><div>物体或物体的一部分在某一位置附近的往复运动。</div></div>
<div class="shm-summary-item"><div class="mini-title">弹簧振子</div><div>忽略弹簧质量、空气阻力，小球和弹簧组成的系统。弹簧未形变时的位置是平衡位置。</div></div>
<div class="shm-summary-item"><div class="mini-title">位移—时间图像</div><div>以平衡位置为原点，横轴是时间，纵轴是位移；图线是正弦曲线。</div></div>
<div class="shm-summary-item"><div class="mini-title">简谐运动</div><div>位移与时间的关系遵从正弦函数规律，是最基本的振动。</div></div>
</div>
<div class="tip-hint"><Latex tex="x\text{-}t" /> 图像不是小球的运动轨迹；小球的轨迹是一条直线。</div>
</div>
