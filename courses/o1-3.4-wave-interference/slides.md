---
theme: default
title: "波的干涉"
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
subtitle: "从雨滴的涟漪到稳定的干涉图样"
chapter: "第三章 机械波"
chapter-no: "3.4"
teacher: "张伯望"
defaults:
  layout: base-flex
  transition: fade
addons:
  - ../workspace/shared
---

<CoverDecorationSvg />

---
title: "雨滴的涟漪"
---

<div class="page-grow wi-rain-page">
<div class="ask ask-lead wi-rain-question">雨滴落在水面，激起一圈圈涟漪。<br>为什么有的地方振动剧烈，有的地方几乎平静？</div>
<div class="wi-wide-figure wi-rain-figure"><RipplesSvg /></div>
</div>

---
title: "两列波相遇"
clicks: 2
---

<div class="page-grow wi-meet-page">
<div class="ask ask-lead wi-meet-ask">两列波在同一点相遇，这一点会怎样振动？</div>
<div class="wi-wide-figure wi-meet-figure"><WaveMeetLab /></div>
<div class="wi-meet-answer" v-click="1">两列波相遇后，各自保持原来的波形，继续传播。</div>
<div class="wi-meet-answer" v-click="2">相遇处质点的位移，是两列波<strong>单独</strong>引起的位移的<strong>矢量和</strong>：<Latex tex="y=y_1+y_2" />——这就是波的叠加原理。</div>
</div>

---
title: "同频同相的水波相遇"
clicks: 1
---

<div class="page-grow wi-field-page">
<div class="ask ask-lead">两个同频、同相的水波源一起振动，水面会出现什么？</div>
<div class="wi-wide-figure wi-field-figure"><InterferenceWater3DLab /></div>
<div class="wi-observation-row" v-click="1">
<div class="wi-observation"><span class="wi-obs-dot wi-obs-strong"></span>有些区域始终加强</div>
<div class="wi-observation"><span class="wi-obs-dot wi-obs-weak"></span>有些区域始终减弱</div>
<div class="wi-observation">位置不随时间改变</div>
<div class="wi-observation">亮度表示合振幅</div>
</div>
</div>

---
title: "加强点与减弱点"
clicks: 3
---

<div class="page-grow wi-stable-page">
<div class="ask">设每列波单独到达时的振幅为 <Latex tex="A_0" />。M、N 两点为什么一个始终加强、一个始终减弱？</div>
<div class="wi-wide-figure wi-stable-wrap"><StablePointsLab :show-m="$clicks >= 1" :show-n="$clicks >= 2" /></div>
<div class="wi-stable-notes">
<div class="wi-stable-note" v-click="1"><span class="wi-point-tag wi-strong">M</span>波程差 <Latex tex="\Delta r=\lambda" />：两列波<strong>同相</strong>到达，合位移 <Latex tex="y=y_1+y_2" />，合振幅 <Latex tex="2A_0" />。</div>
<div class="wi-stable-note" v-click="2"><span class="wi-point-tag wi-weak">N</span>波程差 <Latex tex="\Delta r=\frac{\lambda}{2}" />：两列波<strong>反相</strong>到达；振幅相等时，合位移始终为 <Latex tex="0" />。</div>
<div class="tip-hint wi-stable-hint" v-click="3">加强点始终在振动，只是振幅最大；加强点、减弱点的位置不随时间改变。</div>
</div>
</div>

---
title: "波程差决定加强还是减弱"
clicks: 2
---

<div class="page-grow wi-pd-page">
<div class="ask ask-lead">波程差 <Latex tex="\Delta r" /> 怎样决定 P 点加强还是减弱？</div>
<div class="wi-wide-figure wi-pd-wrap"><InterferenceFieldLab :reveal="$clicks >= 1" /></div>
<div class="tip-hint wi-pd-tip" v-click="2">两波源同相、两列波振幅相同时：<Latex tex="\Delta r=n\lambda" />（<Latex tex="n=0,1,2,\cdots" />）→ 加强，合振幅 <Latex tex="2A_0" />；<Latex tex="\Delta r=(2n+1)\frac{\lambda}{2}" /> → 减弱，合振幅 <Latex tex="0" />。</div>
</div>

---
title: "波的干涉"
clicks: 2
---

<div class="page-grow wi-cohere-page">
<div class="ask ask-lead">稳定图样需要两个波源满足什么条件？</div>
<div class="wi-cohere-figure">
<WaterTankSvg />
<div class="wi-cohere-caption">同一振动片带动两根细杆</div>
</div>
<div class="wi-cohere-conditions" v-click="1">
<div class="wi-cohere-term">相干波源</div>
<div class="wi-cohere-condition">频率相同</div>
<div class="wi-cohere-condition">相位差恒定</div>
<div class="wi-cohere-condition">振动方向相同</div>
</div>
<div class="tip-hint wi-cohere-def" v-click="2">两列波叠加时，某些区域总是加强、某些区域总是减弱，形成稳定图样——<strong>波的干涉</strong>。</div>
<div class="wi-cohere-callout" v-click="2">图样叫<strong>干涉图样</strong>；干涉是波特有的现象。</div>
</div>

---
title: "例题：合振动振幅最小的位置"
layout: exercise-split
clicks: 3
---

<template v-slot:stem>

波源 <Latex tex="S_1" /> 和 <Latex tex="S_2" /> 振动方向相同，频率均为 <Latex tex="4\ \text{Hz}" />，分别置于均匀介质中的 A、B 两点，<Latex tex="AB=1.2\ \text{m}" />。两波源产生的简谐横波沿直线 AB 相向传播，波速为 <Latex tex="4\ \text{m/s}" />。已知两波源振动的初始相位相同，求 A、B 间合振动振幅最小的点的位置。

</template>

<template v-slot:fig>

<ABSourceSvg />

</template>

<div class="wi-work">
<div v-click="1">波长 <Latex tex="\lambda=\frac{v}{f}=\frac{4}{4}\ \text{m}=1.0\ \text{m}" />。</div>
<div v-click="2">同相波源，减弱条件：<Latex tex="\Delta r=(2n+1)\frac{\lambda}{2}" />。设该点到 A 的距离为 <Latex tex="x" />，则 <Latex tex="r_1=x" />、<Latex tex="r_2=1.2-x" />，<Latex tex="\Delta r=|2x-1.2|\ \text{m}" />。</div>
<div v-click="3">A、B 间 <Latex tex="\Delta r\le 1.2\ \text{m}" />，故只能取 <Latex tex="\Delta r=0.5\ \text{m}" />。由 <Latex tex="|2x-1.2|=0.5" /> 得 <Latex tex="x=0.35\ \text{m}" /> 或 <Latex tex="x=0.85\ \text{m}" />。即距 A <Latex tex="0.35\ \text{m}" />、<Latex tex="0.85\ \text{m}" /> 处。</div>
</div>

---
title: "练习：波峰在移动，质点在迁移吗"
layout: exercise-split
clicks: 3
---

<template v-slot:stem>

<div class="wi-q2-stem">
<div>图中 M 是波峰与波峰相遇的点，是凸起最高的位置之一。</div>
<div>（1）随着时间的推移，这个凸起最高的位置在向哪个方向移动？是不是 M 质点在向那个方向迁移？M 质点在哪个方向上运动？</div>
<div>（2）指出图中哪个位置是凹下最低的位置（只需指出一个）。它随时间向哪个方向移动？</div>
<div>（3）由图中时刻经过 <Latex tex="\frac{T}{4}" /> 时，M 质点的位移有什么特点？</div>
</div>

</template>

<template v-slot:fig>

<InterferenceCirclesSvg :show-low="$clicks >= 2" />

</template>

<div class="wi-work wi-answers">
<div v-click="1"><span class="wi-answer-tag">凸起</span>沿两波源连线的中垂线、背离波源移动；<strong>不是 M 质点迁移</strong>。M 只在竖直方向上下振动。</div>
<div v-click="2"><span class="wi-answer-tag">凹下</span>图中中垂线上、M 外侧的波谷—波谷交点 Q（只需指出一个）。它也沿中垂线背离波源移动。</div>
<div v-click="3"><span class="wi-answer-tag">位移</span>经过 <Latex tex="\frac{T}{4}" />，M 从正向最大位移回到平衡位置，位移为 <Latex tex="0" />。</div>
</div>

---
title: "练习：消声器"
layout: exercise-split
clicks: 3
---

<template v-slot:stem>

波长为 <Latex tex="\lambda" /> 的声波沿水平管道自左向右传播，在 <Latex tex="a" /> 处分成上下两束波，在 <Latex tex="b" /> 处相遇时可削弱噪声。试说明该消声器的工作原理及要达到良好消声效果必须满足的条件。

</template>

<template v-slot:fig>

<SoundMufflerSvg />

</template>

<div class="wi-work wi-answers">
<div v-click="1">在 a 处，声波分成来自同一列声波的两束，频率相同、相位差恒定，在 b 处相遇时发生干涉。</div>
<div v-click="2">当波程差 <Latex tex="\Delta r=(2n+1)\frac{\lambda}{2}" />（<Latex tex="n=0,1,2,\cdots" />）时，两束声波在 b 处反相，彼此减弱。</div>
<div class="tip-hint" v-click="3">良好消声：路程差为半波长的奇数倍；振幅相等时可完全抵消。</div>
</div>

---
title: "主动降噪"
clicks: 2
---

<div class="page-grow wi-anc-page">
<div class="ask ask-lead">降噪耳机为什么能抵消噪声？</div>
<div class="wi-wide-figure wi-anc-figure"><NoiseCancelLab /></div>
<div class="wi-anc-explain" v-click="1">麦克风采集噪声，电路产生与噪声<strong>频率相同、振幅相同、相位相反</strong>的声波；在耳边叠加，噪声被抵消。</div>
<div class="tip-hint wi-anc-hint" v-click="2">若两列波振幅不同，合振幅最小为 <Latex tex="|A_1-A_2|" />，不会完全抵消。</div>
</div>

---
title: "波的干涉 · 小结"
---

<div class="page-grow wi-recap">
<div class="wi-recap-lead">雨滴的涟漪，为什么会有稳定的加强区与减弱区？</div>
<div class="wi-recap-grid">
<div class="wi-recap-item">
<div class="wi-recap-no">01</div>
<div class="wi-recap-title">叠加</div>
<div class="wi-recap-text">两列波各自传播；相遇处位移是单独位移的矢量和。</div>
<div class="wi-recap-formula"><Latex tex="y=y_1+y_2" /></div>
</div>
<div class="wi-recap-item">
<div class="wi-recap-no">02</div>
<div class="wi-recap-title">稳定</div>
<div class="wi-recap-text">两列波频率相同、相位差恒定、振动方向相同，才能形成稳定图样。</div>
<div class="wi-recap-formula">波的干涉</div>
</div>
<div class="wi-recap-item">
<div class="wi-recap-no">03</div>
<div class="wi-recap-title">加强 / 减弱</div>
<div class="wi-recap-text">两波源同相、两列波振幅相等时：</div>
<div class="wi-recap-formula"><Latex tex="\Delta r=n\lambda" /> → 加强</div>
<div class="wi-recap-formula"><Latex tex="\Delta r=(2n+1)\frac{\lambda}{2}" /> → 减弱</div>
</div>
</div>
<div class="tip-hint wi-recap-hint">加强点始终在振动，只是振幅最大；两波振幅相等时，减弱点的合位移始终为 <Latex tex="0" />。</div>
<div class="wi-recap-end">干涉是波特有的现象。</div>
</div>
