---
theme: default
title: "楞次定律的应用"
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
chapter: "第二章 电磁感应"
lesson: "习题课"
subtitle: "从磁通量变化到感应电流的方向"
---

<CoverDecorationSvg />

---
clicks: 4
---

<div class="page-grow o121-map">
  <div class="ask-lead">楞次定律能推出哪些好用的推论？</div>
  <div class="o121-method-grid">
    <div class="o121-method-card" v-click="1">
      <div class="o121-method-name">增反减同</div>
      <div class="o121-method-text">磁通量增大，感应磁场与原磁场反向；<br />磁通量减小，方向相同。</div>
    </div>
    <div class="o121-method-card" v-click="2">
      <div class="o121-method-name">来拒去留</div>
      <div class="o121-method-text">磁体靠近导体，导体受斥力；<br />磁体远离导体，导体受引力。</div>
    </div>
    <div class="o121-method-card" v-click="3">
      <div class="o121-method-name">增缩减扩</div>
      <div class="o121-method-text">磁通量增大，线圈有收缩的趋势；<br />磁通量减小，有扩张的趋势。</div>
    </div>
  </div>
  <div class="tip-hint" v-click="4">感应电流的磁场总要阻碍引起感应电流的磁通量的变化。</div>
</div>

---
clicks: 3
---

<div class="page-grow o121-loop-page">
  <div class="ask">匀强磁场垂直纸面向里且正在增强。线圈中感应电流沿什么方向？</div>
  <div class="o121-split">
    <div class="o121-figure"><LoopFieldSvg :step="$clicks" /></div>
    <div class="o121-evidence">
      <div class="o121-evidence-line" v-click="1"><span class="o121-step-tag">1</span><span>原磁场向里、增大</span></div>
      <div class="o121-evidence-line" v-click="2"><span class="o121-step-tag">2</span><span>感应磁场向外</span></div>
    </div>
  </div>
  <div class="tip-hint" v-click="3">增反减同：感应磁场阻碍原磁通量的增大。</div>
</div>

---
clicks: 2
---

<div class="page-grow o121-ring-page">
  <div class="ask">磁体的 N 极靠近或远离铝环时，铝环受到什么方向的磁场力？</div>
  <div class="o121-ring-grid">
    <div class="o121-ring-panel">
      <div class="o121-ring-label">N 极靠近</div>
      <RingMagnetSvg mode="approach" :show-force="$clicks >= 1" />
    </div>
    <div class="o121-ring-panel">
      <div class="o121-ring-label">N 极远离</div>
      <RingMagnetSvg mode="away" :show-force="$clicks >= 1" />
    </div>
  </div>
  <div class="tip-hint" v-click="2">来拒去留：靠近时排斥，远离时吸引。</div>
</div>

---
clicks: 3
---

<div class="page-grow o121-stretch-page">
  <div class="ask">匀强磁场向里。磁场增强或减弱时，弹性金属环的面积分别怎样变化？</div>
  <div class="o121-stretch-grid">
    <div class="o121-stretch-panel o121-stretch-shrink">
      <div class="o121-stretch-label">磁场增强</div>
      <StretchLoopSvg :show-trend="$clicks >= 1" trend="shrink" />
    </div>
    <div class="o121-stretch-panel o121-stretch-expand">
      <div class="o121-stretch-label">磁场减弱</div>
      <StretchLoopSvg :show-trend="$clicks >= 2" trend="expand" />
    </div>
  </div>
  <div class="tip-hint" v-click="3">增缩减扩：磁通量增大，回路收缩；磁通量减小，回路扩张。</div>
</div>

---
clicks: 4
---

<div class="page-grow o121-rules-page">
  <div class="ask">拿到一个方向判断题，应该用哪个定则？</div>
  <div class="o121-rules-table">
    <div class="o121-rules-row o121-rules-head"><span>定则</span><span>已知</span><span>求</span></div>
    <div class="o121-rules-row" v-click="1"><span class="o121-rule-name">安培定则</span><span>电流方向</span><span>电流的磁场方向</span></div>
    <div class="o121-rules-row" v-click="2"><span class="o121-rule-name">左手定则</span><span>电流方向、磁场方向</span><span>安培力方向</span></div>
    <div class="o121-rules-row" v-click="3"><span class="o121-rule-name">右手定则</span><span>导体运动方向、磁场方向</span><span>感应电流方向（切割）</span></div>
    <div class="o121-rules-row" v-click="4"><span class="o121-rule-name">楞次定律</span><span>磁通量的变化</span><span>感应电流方向</span></div>
  </div>
  <div class="tip-hint" v-click="4">可按已知条件选：电流定磁场用安培定则，电流在磁场中受力用左手定则，导体切割用右手定则。</div>
</div>

---
clicks: 3
---

<div class="page-grow o121-wire-page">
  <div class="ask">长直导线中向右的电流 <Latex tex="I" /> 正在增大，下方闭合金属环如何响应？</div>
  <div class="o121-split">
    <div class="o121-figure"><WireLoopSvg :step="$clicks" /></div>
    <div class="o121-evidence">
      <div class="o121-evidence-line" v-click="1"><span class="o121-step-tag">1</span><span>导线下方：<Latex tex="B" /> 向里、增大</span></div>
      <div class="o121-evidence-line" v-click="2"><span class="o121-step-tag">2</span><span>感应磁场向外，电流逆时针</span></div>
      <div class="o121-evidence-line" v-click="3"><span class="o121-step-tag">3</span><span>安培力向下，环远离导线</span></div>
    </div>
  </div>
  <div class="tip-hint" v-click="3">也可用“来拒去留”：环被导线排斥，所以受力向下。</div>
</div>

---
clicks: 4
---

<div class="page-grow o121-check-page">
  <div class="ask">下列情境，判断方向应选哪个定则？</div>
  <div class="o121-check-grid">
    <div class="o121-check-card">
      <div class="o121-check-text"><span class="o121-check-no">1</span>导体棒向右切割磁感线，求感应电流方向。</div>
      <div class="o121-check-answer" v-click="1">右手定则</div>
    </div>
    <div class="o121-check-card">
      <div class="o121-check-text"><span class="o121-check-no">2</span>N 极靠近闭合线圈，求线圈受到的磁场力方向。</div>
      <div class="o121-check-answer" v-click="2">楞次定律（来拒去留）</div>
    </div>
    <div class="o121-check-card">
      <div class="o121-check-text"><span class="o121-check-no">3</span>通电直导线旁某点的磁场方向。</div>
      <div class="o121-check-answer" v-click="3">安培定则</div>
    </div>
    <div class="o121-check-card">
      <div class="o121-check-text"><span class="o121-check-no">4</span>电流与磁场已知，求导线所受安培力方向。</div>
      <div class="o121-check-answer" v-click="4">左手定则</div>
    </div>
  </div>
</div>

---
---

# 课堂小结

<div class="page-grow o121-sum-page">
  <div class="ask-lead">感应电流总要阻碍磁通量的变化。</div>
  <div class="o121-sum-grid">
    <div class="o121-sum-card">
      <div class="o121-sum-name">增反减同</div>
      <div class="o121-sum-text">磁通量增大，感应磁场反向；<br />磁通量减小，感应磁场同向。</div>
    </div>
    <div class="o121-sum-card">
      <div class="o121-sum-name">来拒去留</div>
      <div class="o121-sum-text">靠近时排斥；<br />远离时吸引。</div>
    </div>
    <div class="o121-sum-card">
      <div class="o121-sum-name">增缩减扩</div>
      <div class="o121-sum-text">磁通量增大，回路有收缩趋势；<br />磁通量减小，回路有扩张趋势。</div>
    </div>
  </div>
  <div class="tip-hint">判断感应电流：整体磁通量变化用楞次定律，导体切割磁感线用右手定则。</div>
</div>
