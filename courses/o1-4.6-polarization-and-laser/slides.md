---
theme: default
title: "光的偏振 激光"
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
chapter-no: "4.6"
chapter: "第四章 光"
---

<CoverDecorationSvg />

---
clicks: 2
title: 立体电影为什么有立体感
---

<div class="page-grow ds-hook-page">
<div class="ask-lead">看 3D 电影时不戴特制眼镜，画面重影；戴上后左右眼各看到一幅画面。眼镜的两个镜片有什么不同？</div>
<div class="ds-hook-figure"><StereoGlassesSvg :reveal="$clicks >= 1" /></div>
<div v-click="2" class="tip-hint">两幅画面用振动方向互相垂直的偏振光放映；左右镜片只让各自方向的偏振光通过。</div>
</div>

---
clicks: 3
---

# 从机械波看偏振

<div class="page-grow ds-mech-page">
<div class="ask ds-prompt">绳波与弹簧波都能穿过圆孔。谁只能通过特定方向的狭缝？</div>
<div class="ds-mech-figure"><MechanicalPolarizationSvg :step="$clicks" /></div>
<div class="ds-mech-note" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">只有横波能产生偏振现象。光也能偏振，所以光是横波。</div>
</div>

---
clicks: 2
---

# 自然光与偏振光

<div class="page-grow ds-pol-page">
<div class="ask ds-prompt">普通光源的光，各方向的振动都有吗？通过偏振片 P 后还剩什么？</div>
<div class="ds-pol-figure"><PolarizerFrontSvg :transmitted="$clicks >= 1" /></div>
<div class="ds-pol-defs" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">
  <div class="ds-def-chip"><strong>自然光</strong><span>垂直于传播方向，各方向振动的强度相同</span></div>
  <div class="ds-def-chip ds-def-polar"><strong>偏振光</strong><span>光波的振动只沿特定方向</span></div>
</div>
<div v-click="2" class="tip-hint">偏振片有确定的透振方向：透振方向上的振动通过，垂直方向的振动被吸收。</div>
</div>

---
clicks: 1
---

# 转一转检偏器 Q

<div class="page-grow ds-pair-page">
<div class="ds-pair-question">P 后是竖直振动的光。把 Q 转过角 θ，透射光强怎样变？</div>
<div class="ds-pair-wrap"><PolarizerPairLab /></div>
<div v-click="1" class="tip-hint">理想偏振片：<Latex tex="I=I_0\cos^2\theta" />。平行最亮，垂直消光；Q 转一周，明暗交替两次。</div>
</div>

---
clicks: 3
title: 马吕斯定律的推导
---

<div class="page-grow ds-malus-page">
<div class="ask ds-prompt">从 P 透出的光振幅为 <Latex tex="E_0" />，振动竖直。经过转过 θ 的 Q，哪些分量能留下？</div>
<div class="ds-malus-grid">
  <div class="ds-malus-figure"><MalusResolutionSvg :step="$clicks" /></div>
  <div class="ds-malus-steps">
    <div class="ds-malus-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="ds-malus-tag">看 Q</span><div>Q 只允许沿其透振方向的分量通过，垂直分量被吸收。</div></div>
    <div class="ds-malus-step" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="ds-malus-tag">分解</span><div><Latex tex="E_{\parallel}=E_0\cos\theta" /> 沿 Q 通过；<Latex tex="E_{\perp}=E_0\sin\theta" /> 被吸收。</div></div>
    <div class="ds-malus-step ds-malus-result" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="ds-malus-tag">光强</span><div><Latex tex="I\propto E^2" />，<Latex tex="I_0\propto E_0^2" /><br /><Latex tex="I=I_0\cos^2\theta" /></div></div>
  </div>
</div>
</div>

---
clicks: 2
---

# 反射光也是偏振光吗

<div class="page-grow ds-reflect-page">
<div class="ask ds-prompt">让光射到白色光屏反射，再用 Q 检验反射光。转动 Q，会看到什么？</div>
<div class="ds-reflect-figure"><WhiteScreenReflectionSvg :show-test="$clicks >= 1" /></div>
<div v-click="2" class="tip-hint">反射光能变暗甚至消失，说明它也是偏振光。自然光在玻璃、水面、桌面反射后，反射光和折射光都是偏振光。</div>
</div>

---
clicks: 3
title: 偏振现象的应用
---

<div class="page-grow ds-apps-page">
<div class="ask ds-prompt">立体电影、摄影滤镜、液晶屏，怎样利用偏振？</div>
<div class="ds-app-list">
  <div class="ds-app-row">
    <span class="ds-app-icon"><mdi-projector class="icon-lg" /></span>
    <div><div class="ds-app-title">立体电影</div><div class="ds-app-text" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">两幅画面由振动方向互相垂直的偏振光投射；两块镜片的透振方向不同，左右眼分别看到对应画面。</div></div>
  </div>
  <div class="ds-app-row">
    <span class="ds-app-icon"><mdi-camera-outline class="icon-lg" /></span>
    <div><div class="ds-app-title">摄影与太阳镜</div><div class="ds-app-text" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">水面、玻璃反射光中水平振动的成分较强；用透振方向竖直的偏振滤光片，可减弱反射光，使水下或玻璃后的景物清晰。</div></div>
  </div>
  <div class="ds-app-row">
    <span class="ds-app-icon"><mdi-monitor class="icon-lg" /></span>
    <div><div class="ds-app-title">液晶显示</div><div class="ds-app-text" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">液晶屏利用偏振片和液晶调制每个像素的透光强弱；转过屏幕前的偏振片，观察亮度变化可检验偏振效果。</div></div>
  </div>
</div>
</div>

---
clicks: 2
title: 激光为什么是相干光
---

# 普通光与激光的波列

<div class="page-grow ds-coherent-page">
<div class="ask ds-prompt">普通白炽灯和激光都能发光，为什么激光更容易产生稳定的干涉？</div>
<div class="ds-coherent-figure"><LightSourceComparisonSvg :reveal="$clicks >= 1" /></div>
<div v-click="2" class="tip-hint">相干光要求频率相同、相位差恒定、振动方向一致。激光的相干性很好，1960 年梅曼制成第一台激光器。</div>
</div>

---
clicks: 3
title: 激光的三个特点
---

<div class="page-grow ds-laser-page">
<div class="ask ds-prompt">同一束激光，为什么既能做干涉源，又能测月距、切割钢板？</div>
<div class="ds-feature-list">
  <div class="ds-feature-row">
    <span class="ds-feature-icon"><mdi-waves class="icon-lg" /></span>
    <div><div class="ds-feature-title">相干性好</div><div class="ds-feature-text" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">频率相同、相位差恒定、振动方向一致 → 干涉、衍射、全息照相；可被调制后用于光纤通信。</div></div>
  </div>
  <div class="ds-feature-row">
    <span class="ds-feature-icon"><mdi-crosshairs-gps class="icon-lg" /></span>
    <div><div class="ds-feature-title">平行度好</div><div class="ds-feature-text" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">传播很远仍保持较强强度、光斑很小 → 激光测距、准直与指向。</div></div>
  </div>
  <div class="ds-feature-row">
    <span class="ds-feature-icon"><mdi-flash class="icon-lg" /></span>
    <div><div class="ds-feature-title">亮度高</div><div class="ds-feature-text" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }">能量在很短时间、很小空间集中 → 切割、焊接、打孔和医学上的“光刀”。</div></div>
  </div>
</div>
</div>

---
clicks: 3
title: 例题：激光测月距
---

<div class="page-grow ds-example-page">
<div class="ds-stem">向月球表面的反射器发射一束极短的激光脉冲，经过 <Latex tex="t=2.53\ \text{s}" /> 接收到回波。已知 <Latex tex="c=3.00\times10^8\ \text{m/s}" />，估算地球到月球的距离。</div>
<div class="ds-calc-step" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="ds-calc-no">①</span><span>激光往返的路程：<Latex tex="s_{\text{总}}=ct=3.00\times10^8\times2.53\ \text{m}=7.59\times10^8\ \text{m}" /></span></div>
<div class="ds-calc-step" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="ds-calc-no">②</span><span>地月距离是往返路程的一半：<Latex tex="d=\dfrac{s_{\text{总}}}{2}=\dfrac{7.59\times10^8}{2}\ \text{m}\approx3.80\times10^8\ \text{m}=3.80\times10^5\ \text{km}" /></span></div>
<div v-click="3" class="tip-hint">约 38 万千米。激光的平行度好，光斑能到达月面反射器；亮度高，返回的弱光仍能被探测。</div>
</div>

---
title: 核心结论
---

<div class="page-grow ds-summary-page">
<div class="ds-summary-grid">
  <div class="ds-summary-col ds-summary-pol">
    <div class="ds-summary-head"><mdi-sunglasses class="icon-md" /><span>光的偏振</span></div>
    <div class="ds-summary-item">光是横波：偏振是横波特有现象。</div>
    <div class="ds-summary-item">自然光各方向振动等强；偏振片只让沿透振方向的分量通过。</div>
    <div class="ds-summary-item">P、Q 夹角 θ：<Latex tex="I=I_0\cos^2\theta" />；平行最亮，垂直消光。</div>
    <div class="ds-summary-item">应用：立体电影、摄影滤镜、太阳镜、液晶显示。</div>
  </div>
  <div class="ds-summary-col ds-summary-laser">
    <div class="ds-summary-head"><mdi-laser-pointer class="icon-md" /><span>激光</span></div>
    <div class="ds-summary-item"><strong>相干性好</strong>：频率相同、相位差恒定、振动方向一致 → 干涉、衍射、通信。</div>
    <div class="ds-summary-item"><strong>平行度好</strong>：传播远、光斑小 → 激光测距与准直。</div>
    <div class="ds-summary-item"><strong>亮度高</strong>：能量高度集中 → 切割、焊接、打孔、医学光刀。</div>
  </div>
</div>
</div>
