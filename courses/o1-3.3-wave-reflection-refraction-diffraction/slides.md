---
theme: default
title: "波的反射、折射和衍射"
titleTemplate: '%s'
highlighter: shiki
transition: fade
mdc: true
layout: course-cover
colorSchema: dark
clickAnimation: none
addons:
  - ../workspace/shared
fonts:
  sans: Nunito Sans
  mono: Fira Code
  provider: none
subtitle: "从回声、水波的偏折到绕过障碍物"
chapter-no: "3.3"
chapter: "第三章 机械波"
defaults:
  layout: base-flex
  transition: fade
---
<CoverDecorationSvg />

---
layout: base-flex
title: 波的反射
clicks: 2
---
# 波的反射
<div class="page-grow refl-page">
<div class="ask">水波斜射到挡板，反射波沿什么方向返回？反射角与入射角有什么关系？</div>
<ReflectionLab :step="$clicks" />
<div class="tip-hint refl-hint" v-click="2">反射线、入射线和法线在同一平面内；反射线与入射线分居法线两侧；反射角等于入射角。</div>
</div>

---
layout: exercise-split
title: 例题：回声定位
analysisLabel: 解析
clicks: 3
---
<template v-slot:stem>
蝙蝠在夜间飞行，靠声波的回声发现障碍物。科学家在蝙蝠飞行的空间里横跨了许多系着铜铃的细绳，蝙蝠在黑暗中飞行时不会碰撞细绳而使铜铃发声。据此，蝙蝠发出的声波应具有怎样的特征？试估算它发出声波的频率。
</template>

<div class="ana">
<div class="ana-line" v-click="1">蝙蝠发出声波，声波遇到障碍物反射回来，这就是回声定位。</div>
<div class="ana-line" v-click="2">要分辨细绳、铜铃并避开它们，声波的波长应与毫米量级的尺寸相差不多或更小：取 <Latex tex="\lambda\sim1\ \text{mm}" />。</div>
<div class="ana-line" v-click="3">声速取 <Latex tex="v\approx340\ \text{m/s}" />，由 <Latex tex="v=\lambda f" /> 得 <Latex tex="f=\dfrac{v}{\lambda}\sim3.4\times10^{5}\ \text{Hz}" />，属于超声波。</div>
</div>

---
layout: base-flex
title: 波的折射
clicks: 2
---
# 波的折射
<div class="page-grow refr-page">
<div class="ask">水波从深水区斜射入浅水区，折射波线会靠近法线还是远离法线？</div>
<RefractionLab :step="$clicks" />
<div class="tip-hint refr-hint" v-click="2">水波从深水区进入浅水区，折射波线向法线偏折：<Latex tex="\theta_2<\theta_1" />。</div>
</div>

---
layout: base-flex
title: 折射中什么变、什么不变
clicks: 3
---
# 折射中什么变、什么不变
<div class="page-grow prop-page">
<div class="ask">波从深水区进入浅水区，频率、波速和波长中，哪些会改变？</div>
<RefractionSpeedLab :step="$clicks" />
<div class="tip-hint prop-hint" v-click="3">频率由波源决定，进入不同介质时不变；由 <Latex tex="v=\lambda f" />，波速改变，波长也随之改变。</div>
</div>

---
layout: base-flex
title: 波的衍射
clicks: 2
---
# 波的衍射
<div class="page-grow diff-page">
<div class="ask">两块挡板中间的缝都能让水波通过。哪边的水波绕到了挡板后面？这类现象叫什么？</div>
<DiffractionCompare />
<div class="diff-hints">
<div class="info-hint" v-click="1">波可以绕过障碍物继续传播，这种现象叫作波的衍射。</div>
<div class="tip-hint" v-click="2">右边缝宽 <Latex tex="d" /> 与波长 <Latex tex="\lambda" /> 相差不多：波绕过挡板边缘，向各个方向展开。</div>
</div>
</div>

---
layout: base-flex
title: 明显衍射的条件
clicks: 1
---
# 明显衍射的条件
<div class="page-grow cond-page">
<div class="ask">保持水波波长不变，改变缝宽。缝宽与波长之比 <Latex tex="d/\lambda" /> 越小，衍射越明显还是越不明显？</div>
<DiffractionLab :show-status="$clicks >= 1" />
<div class="tip-hint cond-hint" v-click="1">缝、孔或障碍物的尺寸跟波长相差不多，或者比波长更小时，衍射才明显。</div>
</div>

---
layout: base-flex
title: 生活里的衍射
clicks: 1
---
# 生活里的衍射
<div class="page-grow life-page">
<div class="ask">隔着墙能听到声音，却看不到说话的人。声波和光波的衍射为什么差这么多？</div>
<SoundLightSvg />
<div class="life-grid">
<div class="life-card life-card--sound" v-click="1">
<strong>声波</strong>
<span>波长约 <Latex tex="1.7\ \text{cm}\sim17\ \text{m}" />，与一般障碍物的尺寸可比，衍射明显，能绕过障碍物。</span>
</div>
<div class="life-card life-card--light" v-click="1">
<strong>光波</strong>
<span>波长很短，一般障碍物的尺寸远大于光波长，衍射不明显，光近似沿直线传播。</span>
</div>
</div>
</div>

---
layout: exercise-split
title: 例题：大楼后的音乐
analysisLabel: 解析
clicks: 3
---
<template v-slot:stem>
操场上的喇叭正在播放音乐，有高音也有低音。走到离操场不远的教学大楼后面，听到喇叭播放的音乐声有所减弱。是高音还是低音减弱得明显一些？为什么？
</template>

<div class="ana">
<div class="ana-line" v-click="1">声波遇到教学大楼，部分被阻挡，部分绕过大楼继续传播，绕过大楼是波的衍射。</div>
<div class="ana-line" v-click="2">低音的频率低。声速近似相同，由 <Latex tex="\lambda=v/f" /> 可知低音的波长长，衍射更明显，更容易绕过大楼。</div>
<div class="ana-line" v-click="3">高音频率高、波长短，衍射不明显，被大楼挡住，所以高音减弱得更明显。</div>
</div>

---
layout: exercise-split
title: 例题：挡板小孔
analysisLabel: 解析
clicks: 3
---
<template v-slot:stem>
如图，挡板 <Latex tex="M" /> 固定，<Latex tex="N" /> 可以上下移动。把 <Latex tex="M" />、<Latex tex="N" /> 之间的空隙当作一个“小孔”做水波的衍射实验，出现了图示图样，<Latex tex="P" /> 点的水没有振动起来。为了使挡板左边的振动传到 <Latex tex="P" /> 点，可以采用什么办法？
</template>

<template v-slot:fig>
<SlitBaffleSvg class="baffle-fig" />
</template>

<div class="ana">
<div class="ana-line" v-click="1"><Latex tex="P" /> 点没有振动，说明衍射不明显：缝宽比波长大得多，波主要沿直线传播，<Latex tex="P" /> 点在“阴影区”。</div>
<div class="ana-line" v-click="2">把 <Latex tex="N" /> 向上移动，减小缝宽，使缝宽跟波长相差不多或比波长小。</div>
<div class="ana-line" v-click="3">也可以保持缝宽不变，增大波长（降低波源的频率），使衍射变得明显。</div>
</div>

---
layout: exercise-split
title: 练习：毫米级的声波
analysisLabel: 解析
clicks: 2
---
<template v-slot:stem>
假想人耳可听的声波波长在毫米数量级。从波的衍射角度思考，这对我们的生活会产生什么影响？
</template>

<div class="ana">
<div class="ana-line" v-click="1">一般障碍物、门窗的尺寸远大于毫米级波长，衍射不明显，声音近似沿直线传播。</div>
<div class="ana-line" v-click="2">障碍物后会出现明显的“声影”：隔墙或拐角处很难听到声音，听声更有方向性，但不利于察觉背后的声源。</div>
</div>

---
layout: base-flex
title: 三种现象对比
clicks: 4
---
# 三种现象对比
<div class="page-grow compare-page">
<div class="compare-table">
<div class="compare-row compare-head">
<span>现象</span><span>传播方向</span><span>频率</span><span>发生条件</span><span>实例</span>
</div>
<div class="compare-row" v-click="1">
<span>反射</span><span>返回原介质</span><span>不变</span><span>遇到界面</span><span>回声、水波遇挡板</span>
</div>
<div class="compare-row" v-click="2">
<span>折射</span><span>进入另一种介质，方向偏折</span><span>不变</span><span>斜射入不同介质</span><span>深水区到浅水区</span>
</div>
<div class="compare-row" v-click="3">
<span>衍射</span><span>绕过障碍物，过孔后向各方向展开</span><span>不变</span><span>缝、孔或障碍物的尺寸与波长相差不多或更小</span><span>闻其声而不见其人</span>
</div>
</div>
<div class="tip-hint compare-hint" v-click="4">一切波都能发生反射、折射和衍射；衍射是波特有的现象。</div>
</div>
