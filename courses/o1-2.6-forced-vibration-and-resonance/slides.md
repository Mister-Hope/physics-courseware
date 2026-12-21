---
theme: default
title: "受迫振动 共振"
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
chapter-no: "2.6"
chapter: "第二章 机械振动"
subtitle: "固有频率 · 受迫振动 · 共振"
---

<CoverDecorationSvg />

---
title: "洗盆里的水花"
clicks: 2
clickAnimation: none
---

<div class="page-grow o126-intro">
<div class="ask o126-intro-q">用手掌摩擦盆耳，为什么盆会发出嗡嗡声，<br>水花还会溅起来？</div>
<div class="o126-intro-figure"><WashBasinSvg :step="$clicks" /></div>
<div class="o126-intro-hints">
<div class="tip-hint" v-click="1">摩擦给盆耳一个周期性的力，盆与水受到周期性的驱动力。</div>
<div class="tip-hint" v-click="2">水花最大时，驱动力的频率接近盆的固有频率。</div>
</div>
</div>

---
title: "阻尼振动"
clicks: 2
clickAnimation: none
---

# 阻尼振动

<div class="page-grow o126-damp">
<div class="ask">秋千越荡越低，减少的机械能去了哪里？</div>
<div class="o126-damp-grid">
<DampedVibrationGraph :step="$clicks" />
<div class="stack o126-damp-copy">
<div v-click="1"><b>阻尼振动</b>：振幅逐渐减小的振动。</div>
<div v-click="1">阻力做负功：机械能转化为内能，部分随声波辐射出去。</div>
<div v-click="2"><b>固有振动</b>：没有外力干预时的振动。</div>
<div v-click="2"><b>固有频率</b>由系统自身性质决定，如单摆 <Latex tex="f_0=\dfrac{1}{2\pi}\sqrt{\dfrac{g}{L}}" />。</div>
</div>
</div>
</div>

---
title: "受迫振动"
clicks: 2
clickAnimation: none
---

<div class="page-grow o126-forced">
<div class="ask">秋千停下来后，怎样才能让它继续摆下去？</div>
<div class="o126-forced-figure"><DrivenOscillatorSvg :show-force="$clicks >= 1" /></div>
<div class="o126-forced-copy">
<div v-click="1"><b>驱动力</b>：周期性地作用在系统上的外力。</div>
<div v-click="1"><b>受迫振动</b>：系统在驱动力作用下的振动。</div>
<div v-click="2">驱动力做正功，补偿阻力消耗的能量；稳定后振幅保持不变。</div>
<div class="tip-hint" v-click="2">受迫振动稳定后，频率由什么决定？</div>
</div>
</div>

---
title: "受迫振动的频率"
clicks: 1
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">改变驱动力的频率，受迫振动稳定后的频率怎样变？</div>
<ForcedResponseLab />
<div class="tip-hint o126-force-conclusion" v-click="1">稳定后 <Latex tex="f=f_{\text{驱}}" />，与固有频率 <Latex tex="f_0" /> 无关；位移比驱动力滞后 <Latex tex="\varphi" />。</div>
</div>

---
title: "共振曲线"
clicks: 1
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">驱动力频率多大时，受迫振动的振幅最大？</div>
<ResonanceCurveLab />
<div class="tip-hint" v-click="1">当 <Latex tex="f_{\text{驱}}=f_0" /> 时振幅最大，这就是<b>共振</b>。阻尼越小，共振峰越高、越尖。</div>
</div>

---
title: "七只摆的受迫振动"
clicks: 2
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">D 摆先摆动，其余六只摆受迫振动。哪几只摆的振幅最大？</div>
<MultiPendulumLab :started="$clicks >= 1" :show-answer="$clicks >= 2" />
<div class="tip-hint" v-click="2">A、G 的摆长与 D 相同，振幅最大；C、E 的固有频率偏离较远。</div>
</div>

---
title: "共振的利用：转速计"
clicks: 1
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">转速计的钢片为什么能显示机器的转速？</div>
<TachometerLab />
<div class="tip-hint" v-click="1">机器每转一周，给钢片一次驱动力：<Latex tex="f_{\text{驱}}=\dfrac{n}{60}" />。振幅最大的钢片，其 <Latex tex="f_0=f_{\text{驱}}" />，所以 <Latex tex="n=60f_0" />。</div>
</div>

---
title: "共振的防止"
clicks: 1
clickAnimation: none
---

<div class="page-grow page-grow-tight">
<div class="ask">共振有时会带来破坏。工程上怎样避免它？</div>
<ResonancePreventionSvg :step="$clicks" />
<div class="o126-prevent-case" v-click="1">1940 年，美国塔科马海峡大桥在风中发生扭转共振，建成仅 4 个月后坍塌。</div>
<div class="o126-prevent-grid">
<div v-click="1"><b>避开共振频率</b>：设计桥梁、机器基础时，使固有频率远离驱动力的频率。</div>
<div v-click="1"><b>增大阻尼</b>：消耗振动能量；TMD 用质量块、弹簧和阻尼器减小主结构振动。</div>
</div>
</div>

---
layout: exercise-split
title: "练习：汽车颠簸"
clicks: 2
clickAnimation: none
---

<template v-slot:stem>

汽车的车身装在弹簧上，某车车身—弹簧系统的固有周期为 $1.5\ \text{s}$。这辆车在一条起伏不平的路上行驶，路面凸起处大约相隔 $8\ \text{m}$。汽车以多大速度行驶时，车身上下颠簸得最剧烈？

</template>

<div class="stack-tight o126-ex">
<div v-click="1">车身固有频率：<Latex tex="f_0=\dfrac{1}{T_0}=\dfrac{1}{1.5\ \text{s}}\approx0.667\ \text{Hz}" /></div>
<div v-click="1">车速 <Latex tex="v" /> 时，路面凸起的驱动力频率：<Latex tex="f_{\text{驱}}=\dfrac{v}{s}=\dfrac{v}{8\ \text{m}}" /></div>
<div v-click="2">共振时 <Latex tex="f_{\text{驱}}=f_0" />：<Latex tex="v=\dfrac{s}{T_0}=\dfrac{8\ \text{m}}{1.5\ \text{s}}\approx5.3\ \text{m/s}\approx19\ \text{km/h}" /></div>
</div>

---
layout: exercise-split
title: "练习：圆盘带动的小球"
clicks: 2
clickAnimation: none
---

<template v-slot:stem>

一个竖直圆盘匀速转动，圆盘上的小圆柱带动 T 形支架上下振动，支架下的小球浸没在水中。圆盘静止时，让小球在水中振动，其阻尼振动的频率约为 $3\ \text{Hz}$。现使圆盘以 $4\ \text{s}$ 的周期匀速转动，小球振动达到稳定后，频率是多少？

</template>

<div class="stack-tight o126-ex">
<div v-click="1">圆盘每 <Latex tex="4\ \text{s}" /> 转一周，驱动力频率 <Latex tex="f_{\text{驱}}=\dfrac{1}{T}=\dfrac{1}{4\ \text{s}}=0.25\ \text{Hz}" />。</div>
<div v-click="1">圆盘静止时的 <Latex tex="3\ \text{Hz}" /> 是小球振动的固有频率。</div>
<div v-click="2">稳定后，受迫振动的频率等于驱动力的频率：<Latex tex="f=0.25\ \text{Hz}" />。</div>
</div>

---
title: "受迫振动与共振"
clicks: 0
clickAnimation: none
---

# 受迫振动与共振

<div class="page-grow page-grow-tight">
<div class="o126-sum">
<div class="o126-sum-no">1</div>
<div><div class="o126-sum-title">阻尼振动</div><div>阻力做负功，振幅逐渐减小；机械能转化为内能、声波能量。</div></div>
</div>
<div class="o126-sum">
<div class="o126-sum-no">2</div>
<div><div class="o126-sum-title">受迫振动</div><div>驱动力做正功补偿能量损失。稳定后频率等于驱动力频率，与固有频率无关。</div></div>
</div>
<div class="o126-sum">
<div class="o126-sum-no">3</div>
<div><div class="o126-sum-title">共振</div><div>驱动频率等于固有频率时振幅最大。阻尼越小，共振峰越高、越尖。</div></div>
</div>
<div class="o126-sum">
<div class="o126-sum-no">4</div>
<div><div class="o126-sum-title">应用与防止</div><div>转速计利用共振；桥梁、机器设计要避开共振频率或增大阻尼（如 TMD）。</div></div>
</div>
</div>
