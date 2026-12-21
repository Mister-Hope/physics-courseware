---
theme: default
title: "光的衍射"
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
chapter-no: "4.5"
chapter: "第四章 光"
---

<CoverDecorationSvg />

---
clicks: 1
title: 波为什么能绕过障碍物
---

<div class="page-grow df-intro">
<div class="ask-lead">光沿直线传播，为什么遇到很小的孔或障碍物时，会绕过去继续传播？</div>
<div class="df-intro-figure"><DiffractionConditionSvg /></div>
<div v-click="1" class="tip-hint">波绕过障碍物继续传播的现象叫衍射。发生明显衍射的条件：障碍物或孔的尺寸比波长小，或者跟波长差不多。</div>
</div>

---
clicks: 2
---

# 单缝宽窄，条纹怎样变

<div class="page-grow df-compare-page">
<div class="df-compare-figure"><SingleSlitCompareSvg /></div>
<div class="df-note df-note-wide" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><strong>宽缝</strong>：光几乎沿直线传播，中央亮纹窄，衍射不明显。</div>
<div class="df-note df-note-narrow" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><strong>窄缝</strong>：光绕过缝边缘传播，中央亮纹变宽、亮度减弱，衍射明显。</div>
</div>

---
clicks: 2
---

# 单缝衍射图样有什么特征

<div class="page-grow df-single-page">
<div class="df-wall-figure"><DiffractionPatternSvg mode="single" /></div>
<div class="df-pattern-note" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><strong>中央亮纹</strong>又宽又亮，两侧亮纹明显更窄、更暗。</div>
<div class="df-pattern-note" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><strong>明暗相间</strong>，但亮纹的宽度和亮度并不均匀。</div>
</div>

---
clicks: 1
title: 缝越窄，衍射越明显
---

<div class="page-grow df-lab-page">
<div class="ask df-prompt">保持波长不变，减小缝宽，屏上光强的分布怎样变化？</div>
<div class="df-lab-wrap"><SlitWidthDemo /></div>
<div v-click="1" class="tip-hint">缝越窄，中央亮纹越宽，但亮度减弱；缝越宽，光越接近沿直线传播。</div>
</div>

---
clicks: 2
title: 白光通过单缝的图样
---

<div class="page-grow df-white-page">
<div class="df-wall-figure df-white-figure"><DiffractionPatternSvg mode="white" /></div>
<div class="df-pattern-note" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">中央亮纹是<strong>白色</strong>，两侧亮纹是<strong>彩色</strong>的。</div>
<div class="df-pattern-note" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">靠近中央的是紫光，远离中央的是红光：不同色光波长不同，衍射条纹的宽度和位置不同。</div>
</div>

---
clicks: 3
---

# 双缝干涉与单缝衍射，条纹有何不同

<div class="page-grow df-versus-page">
<div class="df-versus-grid">
  <div class="df-versus-panel">
    <div class="df-versus-title">双缝干涉</div>
    <DiffractionPatternSvg mode="double" />
    <div class="df-pattern-note df-versus-note" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">相邻亮纹<strong>等宽、等距</strong>，亮度相近。</div>
  </div>
  <div class="df-versus-panel">
    <div class="df-versus-title">单缝衍射</div>
    <DiffractionPatternSvg mode="single" />
    <div class="df-pattern-note df-versus-note" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><strong>中央亮纹宽而亮</strong>，两侧窄而暗，间距不等。</div>
  </div>
</div>
<div v-click="3" class="tip-hint">干涉是两列相干光叠加；衍射是同一狭缝内各点发出的光叠加。双缝图样中也会伴随单缝衍射效应。</div>
</div>

---
clicks: 3
---

# 为什么还要很多条狭缝

<div class="page-grow df-grating-page">
<div class="df-grating-figure"><GratingSvg /></div>
<div class="df-pattern-note" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }">只有一条狭缝时，亮纹宽而暗，不同波长的光也不容易分清。</div>
<div class="df-pattern-note" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }">用许多<strong>等宽、等距</strong>的狭缝：亮纹变窄、变亮，彼此分得更开。</div>
<div v-click="3" class="tip-hint">由许多等宽、等距的狭缝组成的光学元件叫光栅；狭缝数目增加，亮纹更窄、更亮。</div>
</div>

---
clicks: 2
title: 影子的中心为什么会有亮斑
---

<div class="page-grow df-poisson-page">
<div class="ask df-prompt">用点光源照射不透明圆盘，影的中心应该是什么样？</div>
<div class="df-poisson-wrap"><PoissonSpotSvg :show-spot="$clicks >= 1" /></div>
<div v-click="2" class="tip-hint">光绕过圆盘边缘后重新叠加，在影的中心形成亮斑。泊松曾据此质疑波动说，阿拉果却通过实验观察到了它，因此也叫泊松亮斑。</div>
</div>

---
clicks: 2
title: X射线为什么能照出晶体结构
---

<div class="page-grow df-xray-page">
<div class="ask df-prompt">X 射线的波长很短，为什么穿过晶体时能产生明显的衍射图样？</div>
<div class="df-xray-wrap"><XrayDiffractionSvg /></div>
<div v-click="1" class="tip-hint">晶体中的原子规则排列，相邻原子间距与 X 射线波长大致相同， X 射线通过晶体时发生明显衍射，屏上呈现对称的斑点。</div>
<div v-click="2" class="df-history">斑点记录了晶体内部结构的信息。1912 年劳厄的实验既证实了 X 射线的波动性，也证实了晶体原子的点阵结构；X 射线衍射后来还被用于研究 DNA 的双螺旋结构。</div>
</div>

---
clicks: 3
title: 当堂检测：衍射与干涉
---

<div class="page-grow df-check-page">
<div class="ask">判断下列说法是否正确，并说明理由。</div>
<div class="df-check-item"><div class="df-check-line"><span class="df-check-no">1</span><span>其他条件不变，单缝越窄，中央亮纹越宽，亮度越大。</span></div><div class="df-check-verdict" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="df-mark df-mark-wrong">错误</span>缝越窄，中央亮纹越宽，但通过的光减少，亮度减弱。</div></div>
<div class="df-check-item"><div class="df-check-line"><span class="df-check-no">2</span><span>双缝干涉相邻亮纹等宽等距，所以双缝图样就是单缝衍射图样。</span></div><div class="df-check-verdict" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="df-mark df-mark-wrong">错误</span>双缝干涉条纹等宽等距；单缝衍射中央宽而亮、两侧窄而暗，两者成因也不同。</div></div>
<div class="df-check-item"><div class="df-check-line"><span class="df-check-no">3</span><span>波的波长比障碍物或孔的尺寸小得多时，几乎观察不到明显衍射。</span></div><div class="df-check-verdict" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="df-mark df-mark-ok">正确</span>此时衍射不明显，波近似沿直线传播。</div></div>
</div>

---
clicks: 3
---

# 衍射：条件、图样与应用

<div class="page-grow df-summary-page">
<div class="df-summary-row" :style="{ visibility: $clicks >= 1 ? 'visible' : 'hidden' }"><span class="df-summary-key">条件</span><span>障碍物或孔的尺寸比波长小，或跟波长差不多；波长越长、孔越窄，衍射越明显。</span></div>
<div class="df-summary-row" :style="{ visibility: $clicks >= 2 ? 'visible' : 'hidden' }"><span class="df-summary-key">单缝</span><span>中央亮纹又宽又亮，两侧亮纹窄而暗；缝变窄时，中央亮纹变宽、亮度减弱。</span></div>
<div class="df-summary-row" :style="{ visibility: $clicks >= 3 ? 'visible' : 'hidden' }"><span class="df-summary-key">应用</span><span>光栅：许多等宽等距狭缝，亮纹更窄更亮；泊松亮斑支持波动说；X 射线衍射探测晶体结构。</span></div>
</div>
