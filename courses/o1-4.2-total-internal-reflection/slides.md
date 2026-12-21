---
theme: default
title: "全反射"
subtitle: "光从光密介质射向光疏介质时的特殊现象"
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
chapter-no: "4.2"
chapter: "第四章 光"
---
<CoverDecorationSvg />
---
layout: base-flex
title: 水中的气泡为什么特别明亮
clicks: 1
---
<div class="page-grow s42-intro">
  <div class="ask ask-lead">水中的气泡为什么特别明亮？</div>
  <div class="s42-intro-fig"><BubbleSvg :show-rays="$clicks >= 1" /></div>
  <div class="tip-hint s42-intro-tip" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">光从水射向气泡时，一部分光在界面上发生全反射，回到水中，气泡看起来就特别明亮。</div>
</div>
---
layout: base-flex
title: 入射角增大，折射光怎样变化
clicks: 1
---
<div class="page-grow s42-lab-page">
  <div class="ask">光从水射向空气，入射角增大时，折射光和反射光怎样变化？</div>
  <TotalReflectionDemo :show-conclusion="$clicks >= 1" />
</div>
---
layout: base-flex
title: 全反射和临界角
clicks: 3
---
<div class="page-grow s42-law-page">
  <div class="ask">折射光恰好消失时，入射角是多大？</div>
  <div class="s42-law-grid">
    <div class="s42-law-fig"><CriticalAngleSvg :n="1.5" medium-label="玻璃" /></div>
    <div class="s42-law-side">
      <div class="s42-law-block" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">
        <div class="s42-law-text">折射角等于 <Latex tex="90^\circ" /> 时，折射光沿界面传播，此时的入射角叫临界角 <Latex tex="C" />。</div>
        <div class="s42-law-formula"><Latex tex="\sin C=\dfrac{1}{n},\qquad C=\arcsin\dfrac{1}{n}" /></div>
      </div>
      <div class="s42-law-block" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">
        <div class="s42-law-sub">发生全反射的条件</div>
        <div class="s42-law-cond"><span class="s42-dot"></span>光从光密介质射向光疏介质</div>
        <div class="s42-law-cond"><span class="s42-dot"></span>入射角 <Latex tex="\theta_1\ge C" /></div>
      </div>
      <div class="s42-law-table-wrap" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">
        <table class="s42-table">
          <thead><tr><th>介质</th><th><Latex tex="n" /></th><th>临界角 <Latex tex="C" /></th></tr></thead>
          <tbody>
            <tr><td>水</td><td>1.33</td><td><Latex tex="48.8^\circ" /></td></tr>
            <tr><td>玻璃</td><td>1.5</td><td><Latex tex="41.8^\circ" /></td></tr>
            <tr><td>金刚石</td><td>2.42</td><td><Latex tex="24.4^\circ" /></td></tr>
          </tbody>
        </table>
        <div class="s42-table-note"><Latex tex="n" /> 越大，临界角越小。</div>
      </div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 全反射棱镜
clicks: 2
---
<div class="page-grow s42-prism-page">
  <div class="ask">等腰直角棱镜中的光在斜边上会发生全反射吗？</div>
  <div class="s42-prism-grid">
    <div class="s42-prism-fig"><PrismSvg :step="$clicks" /></div>
    <div class="s42-prism-side">
      <div class="s42-prism-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="s42-step-no">1</span><span>光垂直射入直角边，方向不变；射到斜边时，入射角为 <Latex tex="45^\circ" />。</span></div>
      <div class="s42-prism-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="s42-step-no">2</span><span>玻璃的临界角约 <Latex tex="41.8^\circ" />，<Latex tex="45^\circ>C" />，光在斜边发生全反射。</span></div>
      <div class="s42-prism-step" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="s42-step-no">3</span><span>反射光垂直射出另一条直角边，传播方向偏转 <Latex tex="90^\circ" />。</span></div>
      <div class="tip-hint s42-prism-tip" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">全反射棱镜的反射率接近 <Latex tex="100\%" />，常用于望远镜中改变光路。</div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 光导纤维
clicks: 1
---
<div class="page-grow s42-fiber-page">
  <div class="ask">光在弯曲的光导纤维中，为什么能不断向前传播？</div>
  <div class="s42-fiber-fig"><FiberSvg :show-rays="$clicks >= 1" /></div>
  <div class="s42-fiber-side">
    <div class="s42-fiber-line" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="s42-dot"></span>纤芯的折射率比外套大，光在纤芯与外套的界面上不断发生全反射。</div>
    <div class="s42-fiber-line" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="s42-dot"></span>每次射到芯壁的入射角都大于临界角，光被“约束”在纤芯内沿折线传播。</div>
  </div>
</div>
---
layout: base-flex
title: 例题：潜水员看到的范围
clicks: 3
---
<div class="page-grow s42-diver-page">
  <div class="s42-diver-grid">
    <div class="s42-diver-fig"><DiverConeSvg :show-angle="$clicks >= 1" /></div>
    <div class="divider-l s42-diver-side">
      <div class="s42-ex-label">例题</div>
      <div class="s42-ex-stem">水的折射率 <Latex tex="n=1.33" />。潜水员在水下看水面，岸上的景物出现在什么范围内？</div>
      <div class="s42-diver-line" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">岸上景物射向水面的光，入射角在 <Latex tex="0^\circ" /> 到接近 <Latex tex="90^\circ" /> 之间，射入水中后折射角最大为 <Latex tex="C" />。</div>
      <div class="s42-diver-line" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">几乎贴着水面入射的光，折射角为临界角：<Latex tex="C=\arcsin\dfrac{1}{1.33}\approx48.8^\circ" />。</div>
      <div class="s42-diver-line" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">其他方向的光折射角都小于 <Latex tex="C" />，所以景物都出现在顶角为 <Latex tex="2C\approx97.6^\circ" /> 的倒立圆锥内。</div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 练习：光导纤维的入射条件
clicks: 4
---
<div class="page-grow s42-ex-page">
  <div class="s42-ex-grid">
    <div class="s42-ex-fig"><FiberExerciseSvg :n="Math.SQRT2" :show-ray="$clicks >= 1" :show-angles="$clicks >= 2" /></div>
    <div class="divider-l s42-ex-side">
      <div class="s42-ex-label">教材 · 练习与应用</div>
      <div class="s42-ex-stem">光导纤维可简化为长为 <Latex tex="l" />、折射率为 <Latex tex="n" />（<Latex tex="n<\sqrt2" />）的玻璃丝，<Latex tex="AB" /> 为端面。光从端面以入射角 <Latex tex="\theta_1" /> 射入，要使光传到另一端，<Latex tex="\theta_1" /> 应满足什么条件？</div>
      <div class="s42-ex-steps">
        <div class="s42-ex-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="s42-step-no">1</span><span>端面折射：<Latex tex="\sin\theta_1=n\sin r" />。</span></div>
        <div class="s42-ex-step" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="s42-step-no">2</span><span>由几何关系，光射到侧壁时的入射角为 <Latex tex="90^\circ-r" />。</span></div>
        <div class="s42-ex-step" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="s42-step-no">3</span><span>侧壁发生全反射：<Latex tex="90^\circ-r\ge C" />，即 <Latex tex="r\le90^\circ-C" />。</span></div>
        <div class="s42-ex-step" :style="{ visibility: $clicks >= 4 ? 'visible' : 'hidden' }"><span class="s42-step-no">4</span><span>由 <Latex tex="\sin C=\dfrac1n" />，得 <Latex tex="\cos C=\dfrac{\sqrt{n^2-1}}{n}" />。<br />所以 <Latex tex="\sin\theta_1=n\sin r\le n\cos C=\sqrt{n^2-1}" />，<br />故 <Latex tex="\theta_1\le\arcsin\sqrt{n^2-1}" />。</span></div>
      </div>
    </div>
  </div>
</div>
---
layout: base-flex
title: 当堂检测
clicks: 3
---
# 当堂检测
<div class="page-grow s42-check-page">
  <div class="s42-check-list">
    <div class="s42-check-item">
      <span class="s42-check-no">1</span>
      <div>
        <div class="s42-check-q">光从折射率 <Latex tex="n=\sqrt2" /> 的介质，以 <Latex tex="40^\circ" /> 的入射角射向介质与空气的界面，能发生全反射吗？</div>
        <div class="s42-check-a" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><Latex tex="C=\arcsin\dfrac{1}{\sqrt2}=45^\circ" />，入射角 <Latex tex="40^\circ<45^\circ" />，不能发生全反射。</div>
      </div>
    </div>
    <div class="s42-check-item">
      <span class="s42-check-no">2</span>
      <div>
        <div class="s42-check-q">光在光纤中的折射率 <Latex tex="n=1.4" />，以 <Latex tex="\theta_1=40^\circ" /> 从端面射入，光在侧壁能发生全反射吗？</div>
        <div class="s42-check-a" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">端面：<Latex tex="\sin40^\circ=1.4\sin r" />，得 <Latex tex="r\approx27.3^\circ" />；侧壁入射角 <Latex tex="90^\circ-r\approx62.7^\circ" />。而 <Latex tex="C=\arcsin\dfrac{1}{1.4}\approx45.6^\circ" />，<Latex tex="62.7^\circ>45.6^\circ" />，能全反射。</div>
      </div>
    </div>
    <div class="s42-check-item">
      <span class="s42-check-no">3</span>
      <div>
        <div class="s42-check-q">上题中，为能从端面把光射入光纤，入射角最大不能超过多少？</div>
        <div class="s42-check-a" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">由 <Latex tex="\theta_1\le\arcsin\sqrt{n^2-1}" />，最大入射角为 <Latex tex="\arcsin\sqrt{1.4^2-1}\approx78.5^\circ" />。</div>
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
<div class="page-grow s42-sum-page">
  <div class="step-list s42-sum-list">
    <div class="step-item"><span class="step-no">1</span><div>光从光密介质射向光疏介质，入射角增大到临界角时，折射光恰好消失，只剩反射光，这就是全反射。</div></div>
    <div class="step-item"><span class="step-no">2</span><div>临界角 <Latex tex="C=\arcsin\dfrac{1}{n}" />；发生全反射的条件：光密到光疏，且 <Latex tex="\theta_1\ge C" />。</div></div>
    <div class="step-item"><span class="step-no">3</span><div>全反射棱镜可以改变光的传播方向；光导纤维依靠纤芯与外套界面上的反复全反射传光。</div></div>
    <div class="step-item"><span class="step-no">4</span><div>分析光路：先找法线和几何角，再用折射定律与临界角判断是否发生全反射。</div></div>
  </div>
</div>
