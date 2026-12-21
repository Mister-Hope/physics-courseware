---
theme: default
title: "光的折射"
subtitle: "光从一种介质进入另一种介质"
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
chapter-no: "4.1"
chapter: "第四章 光"
---
<CoverDecorationSvg />
---
layout: base-flex
title: 水中的鱼看到什么
clicks: 1
---
<div class="page-grow pt2">
  <div class="ask ask-lead">水中的鱼看到水面上的小昆虫，它在实际位置的上方还是下方？</div>
  <div class="p2-fig"><FishViewSvg :show-answer="$clicks >= 1" /></div>
  <div class="tip-hint" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">鱼逆着进入水中的折射光线看到虚像；虚像比昆虫的实际位置高。</div>
</div>
---
layout: base-flex
title: 光的折射现象
clicks: 1
---
<div class="page-grow pt3">
  <div class="p3-grid">
    <div class="p3-fig"><ChopstickCupSvg /></div>
    <div class="divider-l p3-side">
      <div class="ask">筷子斜插入水中，为什么看起来折断了？</div>
      <div class="p3-point"><span class="p3-dot"></span>水面处，水中的筷子看起来向上错开了</div>
      <div class="p3-point"><span class="p3-dot"></span>水中物体的位置看起来也变浅了</div>
    </div>
  </div>
  <div class="tip-hint" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">光从水中斜射入空气时传播方向改变，人逆着折射光看到水中筷子的虚像；光从一种介质斜射入另一种介质时，传播方向发生改变，这就是光的折射。</div>
</div>
---
layout: base-flex
title: 入射角与折射角
clicks: 1
---
# 入射角与折射角
<div class="page-grow pt4">
  <div class="p4-grid">
    <div class="p4-fig"><RefractionRaySvg :theta1="50" :n1="1" :n2="1.33" medium-label="水" :show-refracted="$clicks >= 1" :show-ray-labels="$clicks >= 1" :show-angle1="$clicks >= 1" :show-angle2="$clicks >= 1" /></div>
    <div class="divider-l p4-side">
      <div class="ask">光从空气斜射入水中，折射光线与入射光线、法线有什么关系？</div>
      <div class="p4-line p4-reserve" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">折射光线与入射光线分居法线两侧，向法线偏折。</div>
      <div class="p4-line p4-reserve" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">入射光线与法线的夹角 <Latex tex="\theta_1" /> 叫入射角。</div>
      <div class="p4-line p4-reserve" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">折射光线与法线的夹角 <Latex tex="\theta_2" /> 叫折射角。</div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 折射定律
clicks: 1
---
<div class="page-grow pt5">
  <div class="ask">入射角和折射角之间有什么定量关系？</div>
  <RefractionLawLab :show-conclusion="$clicks >= 1" />
</div>
---
layout: base-flex
title: 折射率
clicks: 1
---
<div class="page-grow pt6">
  <div class="ask">光从真空射入某种介质，入射角与折射角的正弦之比由什么决定？</div>
  <div class="p6-grid" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">
    <div class="p6-left">
      <DefinitionBox term="折射率" tone="gold">
        光从真空射入某种介质时，入射角的正弦与折射角的正弦之比，叫作这种介质的折射率。
      </DefinitionBox>
      <div class="p6-formula"><Latex tex="n=\dfrac{\sin\theta_1}{\sin\theta_2}=\dfrac{c}{v}" display /></div>
      <div class="p6-fact">真空的折射率为 <Latex tex="1" />，空气的折射率近似为 <Latex tex="1" />；任何介质的折射率都大于 <Latex tex="1" />。</div>
      <div class="p6-fact">光在介质中的速度 <Latex tex="v" /> 小于真空中的速度 <Latex tex="c" />。</div>
    </div>
    <div class="p6-right">
      <table class="p6-table">
        <thead><tr><th>介质</th><th>折射率</th><th>介质</th><th>折射率</th></tr></thead>
        <tbody>
          <tr><td>金刚石</td><td>2.42</td><td>氯化钠</td><td>1.54</td></tr>
          <tr><td>二硫化碳</td><td>1.63</td><td>酒精</td><td>1.36</td></tr>
          <tr><td>玻璃</td><td><Latex tex="1.5\sim1.8" /></td><td>水</td><td>1.33</td></tr>
          <tr><td>水晶</td><td>1.55</td><td>空气</td><td>1.000 28</td></tr>
        </tbody>
      </table>
      <div class="p6-caption">几种介质的折射率（<Latex tex="\lambda=589.3\ \text{nm}" />，<Latex tex="t=20\ ^\circ\text{C}" />）</div>
      <div class="p6-table-note"><Latex tex="n" /> 越大，光从真空射入时偏折越明显，光在介质中的速度越小。</div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 光路可逆与光疏、光密介质
clicks: 2
---
<div class="page-grow pt7">
  <div class="ask">光从水中斜射入空气，折射光线会靠近还是远离法线？</div>
  <div class="p7-grid">
    <div class="p7-fig"><RefractionRaySvg direction="water-to-air" :theta1="38" :n1="1.33" :n2="1" medium-label="水" :show-refracted="$clicks >= 1" :show-ray-labels="$clicks >= 1" :show-angle1="$clicks >= 1" :show-angle2="$clicks >= 1" /></div>
    <div class="p7-side">
      <div class="p7-block" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">
        <div class="p7-line">水到空气：折射角大于入射角，折射光线远离法线。</div>
        <div class="p7-concepts">
          <div class="p7-concept"><span class="p7-tag">光疏介质</span>折射率较小的介质</div>
          <div class="p7-concept"><span class="p7-tag">光密介质</span>折射率较大的介质</div>
        </div>
        <div class="p7-relative">水相对空气是光密介质，相对玻璃是光疏介质：光疏、光密是相对的。</div>
      </div>
      <div class="tip-hint p7-tip" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">光路可逆：光逆着折射光线从空气射入水中，将沿原入射光线射出。</div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 实验：测量玻璃的折射率
clicks: 2
---
<div class="page-grow pt8">
  <div class="p8-grid">
    <div class="p8-fig"><GlassBlockSvg :show-construction="$clicks >= 1" /></div>
    <div class="divider-l p8-side">
      <div class="ask">怎样用玻璃砖和大头针找到玻璃内的折射光线，测出折射率？</div>
      <div class="p8-steps">
        <div class="p8-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="step-no">1</span><span>在玻璃砖一侧插大头针 <Latex tex="A" />、<Latex tex="B" />，确定入射光线。</span></div>
        <div class="p8-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="step-no">2</span><span>在另一侧插 <Latex tex="C" />、<Latex tex="D" />，使 <Latex tex="C" /> 挡住 <Latex tex="A" />、<Latex tex="B" /> 的像，确定出射光线。</span></div>
        <div class="p8-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="step-no">3</span><span>移去玻璃砖，连接 <Latex tex="O" />、<Latex tex="O'" /> 得玻璃内的折射光线；画出法线。</span></div>
        <div class="p8-step" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="step-no">4</span><span>量出入射角 <Latex tex="\theta_1" />、折射角 <Latex tex="\theta_2" />，由 <Latex tex="n=\dfrac{\sin\theta_1}{\sin\theta_2}" /> 求折射率。</span></div>
      </div>
    </div>
  </div>
</div>
---
layout: exercise-split
title: 例题：储油桶
analysisLabel: 解析
clicks: 3
---
<template v-slot:stem>

桶的底面直径与高均为 <Latex tex="d" />。桶内没有油时，从 <Latex tex="A" /> 点恰能看到桶底边缘的 <Latex tex="B" /> 点；桶内油的深度为桶高的一半时，仍沿 <Latex tex="AB" /> 方向看去，恰好看到桶底上的 <Latex tex="C" /> 点，<Latex tex="C" />、<Latex tex="B" /> 相距 <Latex tex="\dfrac{d}{4}" />。求油的折射率和光在油中的速度。

</template>

<template v-slot:fig>

<div class="oil-fig"><OilBarrelSvg :step="$clicks" /></div>

</template>

<div class="oil-analysis">
  <div class="oil-line" v-click="1">过 <Latex tex="AB" /> 与油面的交点 <Latex tex="O" /> 作油面的法线 <Latex tex="NN'" />。由几何关系，<Latex tex="ON'=\dfrac{d}{2}" />，<Latex tex="CN'=\dfrac{d}{4}" />，<Latex tex="\angle AON=45^\circ" />。</div>
  <div class="oil-line" v-click="2">在 <Latex tex="\mathrm{Rt}\triangle OCN'" /> 中，<Latex tex="\sin\angle CON'=\dfrac{CN'}{OC}=\dfrac{1}{\sqrt{5}}" />。</div>
  <div class="oil-line" v-click="3"><Latex tex="n=\dfrac{\sin45^\circ}{\sin\angle CON'}=\sqrt{\dfrac{5}{2}}\approx1.58" />，<Latex tex="v=\dfrac{c}{n}\approx1.9\times10^8\ \text{m/s}" />。</div>
</div>
---
layout: base-flex
title: 当堂检测
clicks: 3
---
# 当堂检测
<div class="page-grow pt10">
  <div class="check-list">
    <div class="check-item">
      <span class="check-no">1</span>
      <div>
        <div class="check-q">光从空气以 <Latex tex="60^\circ" /> 的入射角射入折射率 <Latex tex="n=\sqrt{3}" /> 的玻璃，折射角多大？</div>
        <div class="check-a" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">由 <Latex tex="\sin\theta_2=\dfrac{\sin60^\circ}{\sqrt3}=\dfrac{1}{2}" />，得 <Latex tex="\theta_2=30^\circ" />。</div>
      </div>
    </div>
    <div class="check-item">
      <span class="check-no">2</span>
      <div>
        <div class="check-q">玻璃的折射率 <Latex tex="n=1.5" />，光在玻璃中的速度多大？</div>
        <div class="check-a" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><Latex tex="v=\dfrac{c}{n}=\dfrac{3.0\times10^8}{1.5}=2.0\times10^8\ \text{m/s}" />。</div>
      </div>
    </div>
    <div class="check-item">
      <span class="check-no">3</span>
      <div>
        <div class="check-q">一束光垂直射入水中，折射角是多少？传播方向怎样？</div>
        <div class="check-a" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">入射角为 <Latex tex="0^\circ" />，折射角为 <Latex tex="0^\circ" />，传播方向不变。</div>
      </div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 课堂小结
clicks: 0
---
# 课堂小结
<div class="page-grow pt11">
  <div class="step-list p11-list">
    <div class="step-item"><span class="step-no">1</span><div>光的折射：光从一种介质斜射入另一种介质时，传播方向发生改变。</div></div>
    <div class="step-item"><span class="step-no">2</span><div>折射定律：折射光线、入射光线和法线在同一平面内，折射光线与入射光线分居法线两侧，<Latex tex="\dfrac{\sin\theta_1}{\sin\theta_2}=n_{12}" />。</div></div>
    <div class="step-item"><span class="step-no">3</span><div>折射率 <Latex tex="n=\dfrac{\sin\theta_1}{\sin\theta_2}=\dfrac{c}{v}" />（光从真空射入介质），<Latex tex="n>1" />；<Latex tex="n" /> 越大，光在介质中的速度越小，偏折越明显。</div></div>
    <div class="step-item"><span class="step-no">4</span><div>折射现象中光路可逆；光疏介质与光密介质是相对的。</div></div>
  </div>
</div>
