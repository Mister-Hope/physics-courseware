---
theme: default
title: "波的形成"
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
chapter-no: "3.1"
chapter: "第三章 机械波"
---

<CoverDecorationSvg />

---
title: 彩带上的波浪
clicks: 1
---

<div class="page-grow">
<div class="ask-lead w31-question">彩带上的波浪向前传播时，彩带上的每个点也在向前运动吗？</div>
<div class="figure"><RibbonWaveSvg :step="$clicks" :animated="$clicks >= 1" /></div>
<div class="tip-hint w31-hint" v-click="1">彩带向前翻卷，带上的点却只在原处上下振动：向前传播的是振动，不是彩带本身。</div>
</div>

---
title: 绳波是怎样形成的
clicks: 6
---

<div class="page-grow page-grow-tight w31-tight">
<div class="ask">手连续上下抖动绳端，绳上的质点怎样运动？</div>
<div class="figure"><RopeWaveLab :step="$clicks" /></div>
<div class="w31-trio" v-click="5">
<div class="w31-trio-item"><div class="w31-trio-k">带动</div><div class="w31-trio-v">前一个带动后一个</div></div>
<div class="w31-trio-item"><div class="w31-trio-k">重复</div><div class="w31-trio-v">重复前一个的振动</div></div>
<div class="w31-trio-item"><div class="w31-trio-k">落后</div><div class="w31-trio-v">后一个晚些起振</div></div>
</div>
<div class="tip-hint w31-hint" v-click="6">红标记并没有随波迁移，只在原处上下振动；后面的质点总比前面的质点晚些起振。</div>
</div>

---
title: 绳波练习：判断横波与起振方向
clicks: 2
---

<div class="page-grow page-grow-tight w31-tight">
<div class="ask">一列绳波由波源 <Latex tex="P" /> 沿绳向右传播，此时刚好传到 <Latex tex="Q" /> 点。（1）这列波是横波还是纵波？（2）<Latex tex="P" /> 刚开始振动时朝哪个方向？</div>
<div class="figure"><RopeWaveFrontSvg :step="$clicks" /></div>
<div class="tip-hint w31-hint" v-click="1">（1）横波：振动方向与传播方向垂直。此时 <Latex tex="Q" /> 刚开始向下运动。</div>
<div class="tip-hint w31-hint" v-click="2">（2）向下：各质点的起振方向都与波源相同，<Latex tex="P" /> 刚开始也向下。</div>
</div>

---
title: 横波
clicks: 2
---

# 横波

<div class="page-grow page-grow-tight w31-tight">
<div class="ask">绳上质点上下振动，波沿绳向右传播：这两个方向有什么关系？</div>
<div class="figure"><TransverseWaveSvg :step="$clicks" /></div>
<div class="w31-lead" v-click="1">质点的振动方向与波的传播方向相互垂直，这样的波叫作<span class="w31-key">横波</span>。</div>
<div v-click="2">绳波、彩带波都是横波；凸起的最高处叫<span class="w31-key">波峰</span>，凹下的最低处叫<span class="w31-key">波谷</span>。</div>
</div>

---
title: 纵波
clicks: 2
---

# 纵波

<div class="page-grow page-grow-tight w31-tight">
<div class="ask">沿弹簧轴线方向推、拉弹簧，弹簧上会形成什么样的波？</div>
<div class="figure"><SpringWaveSvg :step="$clicks" /></div>
<div class="w31-lead" v-click="1">质点的振动方向与波的传播方向在同一直线上，这样的波叫作<span class="w31-key">纵波</span>。</div>
<div v-click="2">质点分布最密的位置叫<span class="w31-key">密部</span>，最疏的位置叫<span class="w31-key">疏部</span>。</div>
</div>

---
title: 声波是纵波
clicks: 2
---

# 声波是纵波

<div class="page-grow page-grow-tight w31-tight">
<div class="ask">音叉叉股左右振动，它周围的空气怎样把声音传出去？</div>
<div class="figure"><SoundWaveSvg /></div>
<div class="w31-lead" v-click="1">叉股压缩、拉伸邻近空气，疏密相间的状态向外传播，形成<span class="w31-key">声波</span>。</div>
<div class="tip-hint w31-hint" v-click="2">声波传入人耳，使鼓膜振动；它在空气、液体和固体中都能传播。</div>
</div>

---
title: 地震波
clicks: 2
---

# 地震波

<div class="page-grow">
<div class="ask">地震时，为什么地面先上下颠簸，后水平晃动？</div>
<div class="w31-pair" v-click="1">
<div class="w31-pair-card">
<div class="w31-pair-name">纵波 · 先到</div>
<div class="w31-pair-desc">传播较快，先到地面，使地面上下颠簸。</div>
</div>
<div class="w31-pair-card w31-pair-card--blue">
<div class="w31-pair-name">横波 · 后到</div>
<div class="w31-pair-desc">传播较慢，后到地面，使地面水平晃动。</div>
</div>
</div>
<div class="tip-hint" v-click="2">一次地震产生的机械波中，<span class="w31-key">既有纵波，也有横波</span>。</div>
</div>

---
title: 机械波
clicks: 3
---

# 机械波

<div class="page-grow page-grow-tight w31-tight">
<div class="ask-lead">把钟罩里的空气逐渐抽走，铃声会怎样变化？</div>
<div class="w31-pair" v-click="1">
<div class="w31-pair-card">
<div class="w31-pair-name">有空气</div>
<div class="w31-pair-desc">铃声清晰，能听到。</div>
</div>
<div class="w31-pair-card w31-pair-card--blue">
<div class="w31-pair-name">接近真空</div>
<div class="w31-pair-desc">铃声越来越弱，最后听不到。</div>
</div>
</div>
<div class="w31-lead" v-click="2">真空不能传声——机械波的形成需要<span class="w31-key">波源</span>和<span class="w31-key">介质</span>。</div>
<div v-click="3">
<DefinitionBox term="机械波" tone="gold">
<div>机械振动在介质中的传播，叫作<span class="def-term">机械波</span>。</div>
</DefinitionBox>
</div>
</div>

---
title: 波传递能量和信息
clicks: 3
---

# 波传递能量和信息

<div class="page-grow">
<div class="ask">波向外传播时，介质中的质点也随波一起迁移到远处了吗？</div>
<div class="w31-list">
<div class="w31-list-item" v-click="1"><span class="step-no">1</span><div><span class="w31-key">质点不随波迁移</span>：它只在原来的位置附近振动。</div></div>
<div class="w31-list-item" v-click="2"><span class="step-no">2</span><div><span class="w31-key">波传递能量</span>：水波使小船上下颠簸、左右摇晃。</div></div>
<div class="w31-list-item" v-click="3"><span class="step-no">3</span><div><span class="w31-key">波传递信息</span>：听到雷声，就知道将要下雨。</div></div>
</div>
</div>

---
title: 波的形成
clicks: 4
---

# 回到彩带

<div class="page-grow page-grow-tight w31-tight">
<div class="ask">彩带上的波浪为什么能一直向前传？</div>
<div class="w31-list">
<div class="w31-list-item" v-click="1"><span class="step-no">1</span><div>波源振动，带动相邻质点依次振动。</div></div>
<div class="w31-list-item" v-click="2"><span class="step-no">2</span><div>后一个质点重复前一个质点的振动，但晚些起振。</div></div>
<div class="w31-list-item" v-click="3"><span class="step-no">3</span><div>振动形式向外传播；质点只在原处振动，不随波迁移。</div></div>
</div>
<div class="tip-hint w31-hint" v-click="4">横波：振动方向与传播方向垂直；纵波：在同一直线上。机械波传播需要波源和介质，能传递能量和信息。</div>
</div>
