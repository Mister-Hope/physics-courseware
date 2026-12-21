---
theme: default
title: "多普勒效应"
titleTemplate: '%s'
highlighter: shiki
transition: fade
mdc: true
layout: course-cover
colorSchema: dark
clickAnimation: card
fonts:
  sans: Nunito Sans
  mono: Fira Code
  provider: none
subtitle: "从救护车的鸣笛到星光的谱线"
chapter: "第三章 机械波"
chapter-no: "3.5"
teacher: "张伯望"
defaults:
  layout: base-flex
  transition: fade
addons:
  - ../workspace/shared
---

<CoverDecorationSvg />

---
title: "驶过的救护车"
clicks: 1
---

<div class="page-grow dp-hook-page">
<div class="ask ask-lead">救护车鸣笛驶过，为什么音调会由高变低？</div>
<div class="dp-hook-figure"><SirenPassScene /></div>
<div class="tip-hint dp-hook-hint" v-click="1">音调的高低，由耳朵<strong>接收到的频率</strong>决定。</div>
</div>

---
title: "让观察者动起来"
clicks: 1
---

<div class="page-grow dp-lab-page">
<div class="ask">波源不动，只让观察者靠近或远离。每秒相遇的波峰数怎样变？</div>
<div class="dp-lab"><DopplerObserverLab /></div>
<div class="tip-hint dp-lab-note" v-click="1">波长仍为 <Latex tex="\lambda_0" />。观察者靠近，每秒遇到的波峰数增多，<Latex tex="f'\gt f_0" />；远离则 <Latex tex="f'\lt f_0" />。</div>
</div>

---
title: "让波源动起来"
clicks: 1
---

<div class="page-grow dp-lab-page">
<div class="ask">波源向右运动。它前方的 <Latex tex="A" /> 与后方的 <Latex tex="B" />，接收到的波长和频率相同吗？</div>
<div class="dp-lab"><DopplerSourceLab /></div>
<div class="tip-hint dp-lab-note" v-click="1">前方波面被压缩：<Latex tex="\lambda_A\lt\lambda_0" />、<Latex tex="f_A\gt f_0" />；后方被拉疏：<Latex tex="\lambda_B\gt\lambda_0" />、<Latex tex="f_B\lt f_0" />。波源振动的频率仍是 <Latex tex="f_0" />。</div>
</div>

---
title: "两种情况，同一个原因"
clicks: 3
---

<div class="page-grow dp-cause-page">
<div class="ask">观察者运动和波源运动，效果完全相同吗？</div>
<div class="dp-cause-grid">
<div class="dp-cause-col" v-click="1">
<div class="dp-cause-title">观察者运动</div>
<div class="dp-cause-sub">波源静止</div>
<div class="dp-cause-line">介质中的波长不变：<Latex tex="\lambda=\lambda_0" />。</div>
<div class="dp-cause-line">靠近：<Latex tex="f'\gt f_0" />；远离：<Latex tex="f'\lt f_0" />。</div>
</div>
<div class="dp-cause-col" v-click="2">
<div class="dp-cause-title">波源运动</div>
<div class="dp-cause-sub">观察者静止</div>
<div class="dp-cause-line">前方：<Latex tex="\lambda" /> 变短，<Latex tex="f'\gt f_0" />；后方：<Latex tex="\lambda" /> 变长，<Latex tex="f'\lt f_0" />。</div>
<div class="dp-cause-line">波源振动的频率 <Latex tex="f_0" /> 不变。</div>
</div>
</div>
<div class="tip-hint dp-cause-sum" v-click="3">无论谁运动，关键都在于波源与观察者是<strong>相互靠近</strong>还是<strong>相互远离</strong>：靠近则接收频率升高，远离则降低。</div>
</div>

---
title: "再看救护车"
clicks: 3
---

<div class="page-grow dp-ambulance-page">
<div class="ask">救护车经过身旁前后，你听到的频率怎样变化？</div>
<div class="dp-ambulance-figure"><SirenPassScene /></div>
<div class="dp-ambulance-grid">
<div class="dp-ambulance-item" v-click="1"><strong>驶近</strong>：波面压密，每秒到达的波峰更多，<Latex tex="f'\gt f_0" />，音调高。</div>
<div class="dp-ambulance-item" v-click="2"><strong>驶离</strong>：波面拉疏，每秒到达的波峰更少，<Latex tex="f'\lt f_0" />，音调低。</div>
</div>
<div class="tip-hint dp-ambulance-note" v-click="3">救护车自身的鸣笛频率没有变。</div>
</div>

---
title: "频率的变化有什么用"
clicks: 1
---

<div class="page-grow dp-app-page">
<div class="ask">接收频率的变化，怎样帮助我们测出速度？</div>
<div class="dp-app-grid">
<div class="dp-app-block">
<div class="dp-app-head"><span class="dp-app-icon icon-lg"><mdi-speedometer /></span><span>交通测速</span></div>
<div class="dp-app-flow"><span>发射已知频率 <Latex tex="f_0" /> 的超声波</span><span class="dp-app-arrow">→</span><span>行驶车辆反射</span><span class="dp-app-arrow">→</span><span>测出反射波频率</span></div>
<div class="dp-app-note">比较反射波与发射波的频率差，得到车速。</div>
</div>
<div class="dp-app-block">
<div class="dp-app-head"><span class="dp-app-icon icon-lg"><mdi-heart-pulse /></span><span>医用彩超</span></div>
<div class="dp-app-flow"><span>探头向体内发射超声波</span><span class="dp-app-arrow">→</span><span>血管中的血流反射</span><span class="dp-app-arrow">→</span><span>测出反射波频率</span></div>
<div class="dp-app-note">由反射波的频率变化，判断血流速度。</div>
</div>
</div>
<div class="tip-hint dp-app-bridge" v-click="1">多普勒效应不只发生在声波上：光波和其他电磁波也有。</div>
</div>

---
title: "来自星体的光谱"
clicks: 2
---

<div class="page-grow dp-spectrum-page">
<div class="ask">远离我们的星体，发出的光到达地球时频率变低。它的谱线会向哪边移动？</div>
<div class="dp-spectrum-figure"><SpectrumShiftSvg :show-shift="$clicks >= 1" /></div>
<div class="tip-hint dp-spectrum-note" v-click="2">远离：频率降低，谱线向红端移动（红移）；靠近：频率升高，谱线向蓝端移动（蓝移）。比较谱线，就能判断星体是在靠近还是远离我们。</div>
</div>

---
title: "练习：接球的间隔"
layout: exercise-split
clicks: 3
---

<template v-slot:stem>

<div class="dp-work">
<div>甲每隔 <Latex tex="1\ \text{s}" /> 向乙抛一个球。如果甲、乙都站着不动，乙每隔 <Latex tex="1\ \text{s}" /> 接到一个球。</div>
<div>（1）如果甲抛球时仍然站着不动，而乙以一定速度向甲运动，乙接球的时间间隔是否还是 <Latex tex="1\ \text{s}" />？</div>
<div>（2）如果乙靠向甲的速度增大，乙接球的时间间隔是否会有变化？</div>
</div>

</template>

<template v-slot:fig>

<BallTossSvg />

</template>

<div class="dp-work">
<div v-click="1"><span class="dp-answer-tag">（1）</span>不是。乙迎着球走，相邻两个球到达乙的时间间隔小于 <Latex tex="1\ \text{s}" />。</div>
<div v-click="2"><span class="dp-answer-tag">（2）</span>会。乙靠向甲的速度越大，接球的时间间隔越短。</div>
<div class="tip-hint" v-click="3">把球换成波峰：观察者靠近波源，每秒遇到的波峰数增多，接收频率升高。</div>
</div>

---
title: "练习：音调变低的情况"
clicks: 2
---

<div class="page-grow dp-choice-page">
<div class="ask">火车上有一个声源发出频率一定的乐音。火车和观察者都静止时，观察者听到并记住了这个乐音的音调。以下哪种情况中，观察者听到的音调比原来<strong>低</strong>？请解释原因。</div>
<div class="dp-options">
<div>A. 观察者静止，火车向他驶来</div>
<div>B. 观察者静止，火车离他驶去</div>
<div>C. 火车静止，观察者乘汽车向着火车运动</div>
<div>D. 火车静止，观察者乘汽车远离火车运动</div>
</div>
<div class="dp-answer-line" v-click="1"><span class="dp-answer">B、D</span><span>这两种情况中，波源与观察者都在相互远离。</span></div>
<div class="dp-explain" v-click="2">相互远离时，单位时间内到达观察者的波峰数减少，接收频率降低，所以音调变低；A、C 中两者相互靠近，音调升高。</div>
</div>

---
title: "归纳"
clicks: 3
---

<div class="page-grow dp-recap">
<div class="dp-recap-lead">多普勒效应</div>
<div class="dp-recap-def">波源与观察者相互靠近或者相互远离时，<br>观察者接收到的频率发生变化，这种现象叫作多普勒效应。</div>
<div class="dp-recap-rule" v-click="1">
<div class="dp-recap-rule-item">相互靠近：<Latex tex="f'\gt f_0" />，音调升高。</div>
<div class="dp-recap-rule-item">相互远离：<Latex tex="f'\lt f_0" />，音调降低。</div>
</div>
<div class="tip-hint" v-click="2">波源本身振动的频率没有变；变化的是单位时间内到达观察者的波峰数。</div>
<div class="dp-recap-apps" v-click="3">应用：交通测速、医用彩超、天体光谱的红移与蓝移。</div>
</div>
