---
theme: default
title: "光的干涉"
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
chapter-no: "4.3"
chapter: "第四章 光"
---

<CoverDecorationSvg />

---
title: 肥皂膜上的彩色条纹
clicks: 1
clickAnimation: none
---

<div class="page-grow li-opening">
<div class="ask-li">阳光下，肥皂膜上为什么会浮现彩色的条纹？</div>
<div class="li-opening-stage"><SoapFilmSvg /></div>
<div class="tip-hint" v-click="1">肥皂膜的前、后两个表面都反射光，这两束反射光会在膜外相遇。</div>
</div>

---
title: 相干光源
clicks: 3
clickAnimation: none
---

<div class="page-grow li-coherent">
<div class="ask">两只相同的灯泡照亮同一区域，为什么看不到稳定的明暗条纹？怎样才能获得相干光？</div>
<div class="tip-hint" v-click="1">机械波发生稳定干涉：频率相同、相位差恒定、振动方向相同。</div>
<div class="li-coherent-figure" v-click="2"><CoherentLightSvg /></div>
<div class="tip-hint" v-click="3">普通灯泡独立发光，相位差随机变化；把同一束光分成两束，才能得到频率相同、振动方向相同、相位差恒定的相干光。</div>
</div>

---
title: 杨氏双缝实验
clicks: 2
clickAnimation: none
---

<div class="page-grow li-young">
<div class="ask">一束单色光穿过两条相距很近的狭缝，屏上会出现什么？</div>
<div class="li-young-figure"><DoubleSlitSvg :show-pattern="$clicks >= 1" /></div>
<div class="tip-hint" v-click="1">屏上出现等间距的明暗相间条纹——光的干涉现象。</div>
<div class="tip-hint" v-click="2">双缝由同一束光分出两束光，相当于两个步调总是一致的波源。1801 年，托马斯·杨用它有力地证明了光是一种波。</div>
</div>

---
title: 路程差决定明暗
clicks: 4
clickAnimation: none
---

<div class="page-grow li-path">
<div class="ask">两列光波到达屏上某点，什么情况下加强，什么情况下削弱？</div>
<div class="li-path-grid">
<div class="li-path-figure"><PathDiffSvg :step="$clicks" /></div>
<div class="li-path-reason">
<div class="li-reason-item" v-click="1"><Latex tex="P_0" /><span class="li-reason-sep">：</span><Latex tex="\Delta r=0" /><span class="li-reason-sep">→</span><span class="li-bright">光加强，明纹</span></div>
<div class="li-reason-item" v-click="2"><Latex tex="P_1" /><span class="li-reason-sep">：</span><Latex tex="\Delta r=\dfrac{\lambda}{2}" /><span class="li-reason-sep">→</span><span class="li-dark">光削弱，暗纹</span></div>
<div class="li-reason-item" v-click="3"><Latex tex="P_2" /><span class="li-reason-sep">：</span><Latex tex="\Delta r=\lambda" /><span class="li-reason-sep">→</span><span class="li-bright">光加强，明纹</span></div>
<div class="tip-hint li-rule-hint" v-click="4">两列波的路程差为波长的整数倍时加强，为半波长的奇数倍时削弱：<Latex tex="\Delta r=n\lambda" /> 明纹；<Latex tex="\Delta r=(2n+1)\dfrac{\lambda}{2}" /> 暗纹。</div>
</div>
</div>
</div>

---
title: 条纹间距与波长
clicks: 5
clickAnimation: none
---

<div class="page-grow li-derive">
<div class="ask">相邻两条亮纹相距多远？它与光的波长有什么关系？</div>
<div class="li-derive-note">双缝到屏的距离 <Latex tex="l" /> 远大于双缝间距 <Latex tex="d" />，<Latex tex="\theta" /> 很小。</div>
<div class="li-derive-grid">
<div class="li-geometry-figure"><FringeGeometrySvg :step="$clicks" /></div>
<div class="li-derive-steps">
<div class="li-step" v-click="1"><span class="li-step-no">1</span><div><Latex tex="\Delta r=r_2-r_1\approx d\sin\theta" /></div></div>
<div class="li-step" v-click="2"><span class="li-step-no">2</span><div><Latex tex="x\approx l\tan\theta\approx l\sin\theta" /></div></div>
<div class="li-step" v-click="3"><span class="li-step-no">3</span><div><Latex tex="\Delta r\approx d\,\dfrac{x}{l}" /></div></div>
<div class="li-step" v-click="4"><span class="li-step-no">4</span><div>明纹：<Latex tex="\Delta r=n\lambda" /><span class="li-step-arrow">→</span><Latex tex="x_n=n\dfrac{l\lambda}{d}" /></div></div>
<div class="li-step li-step-final" v-click="5"><span class="li-step-no">5</span><div><Latex tex="\Delta x=x_{n+1}-x_n=\dfrac{l\lambda}{d}" /></div></div>
</div>
</div>
</div>

---
title: 调一调：条纹间距
clicks: 1
clickAnimation: none
---

<div class="page-grow li-explore-page">
<div class="ask">双缝到屏的距离 <Latex tex="l=1.0\ \text{m}" />。改变波长或双缝间距，条纹间距怎样变化？</div>
<FringeSpacingExplorer />
<div class="tip-hint li-explore-hint" v-click="1">其他条件不变时，条纹间距与波长成正比，与双缝间距成反比：<Latex tex="\Delta x=\dfrac{l\lambda}{d}" />。</div>
</div>

---
title: 不同色光的条纹
clicks: 2
clickAnimation: none
---

<div class="page-grow li-colors">
<div class="ask">同一条双缝，分别用红光、黄光和蓝光照射，条纹有什么不同？</div>
<div class="li-colors-figure"><ColorFringesSvg /></div>
<div class="tip-hint" v-click="1">条纹间距与波长成正比：红光波长最长，条纹最宽；黄光次之；蓝光波长最短，条纹最窄。</div>
<div class="tip-hint" v-click="2">改用白光：各色光各自形成条纹，除中央明纹重合为白色外，两侧亮纹相互错开，形成彩色条纹。</div>
</div>

---
title: 薄膜干涉
clicks: 3
clickAnimation: none
---

<div class="page-grow li-film">
<div class="ask">肥皂膜前、后两个表面反射的光相遇，为什么会出现彩色条纹？</div>
<div class="li-film-grid">
<div class="li-film-figure"><ThinFilmSvg /></div>
<div class="li-film-explain">
<div class="li-idea" v-click="1"><span class="li-idea-dot"></span><div>同一束入射光在前、后两个表面分别反射，分成两束相干光。</div></div>
<div class="li-idea" v-click="2"><span class="li-idea-dot"></span><div>薄膜厚度不同，两束反射光的路程差不同，加强、削弱的位置就不同。</div></div>
<div class="li-idea li-idea-key" v-click="3"><span class="li-idea-dot"></span><div>白光中各种色光的波长不同，同一厚度处被加强的色光不同；不同位置呈现不同颜色，形成彩色条纹。</div></div>
</div>
</div>
</div>

---
title: 薄膜干涉的应用
clicks: 1
clickAnimation: none
---

<div class="page-grow li-uses">
<div class="ask">照相机镜头表面的镀膜，为什么能增加透射光？反射镜又怎样让反射光更强？</div>
<div class="li-uses-figure"><CoatingSvg /></div>
<div class="tip-hint" v-click="1">利用薄膜干涉，还可以检测透镜、镜面等光学平面的平整度。</div>
</div>

---
title: 例题：劈尖干涉
clicks: 3
clickAnimation: none
---

<div class="page-grow li-wedge">
<div class="li-wedge-stem"><span class="li-ex-tag">例题</span><div>两块平板玻璃之间夹入两张纸片，形成劈形空气薄膜。抽去一张纸片后，从上往下看到的干涉条纹会怎样变化？</div></div>
<div class="li-wedge-grid">
<div class="li-wedge-figure"><WedgeSvg :step="$clicks" /></div>
<div class="li-wedge-reason">
<div class="li-wedge-step" v-click="1"><span class="li-step-no">1</span>抽去一张纸片，右端空气层变薄，劈角变小。</div>
<div class="li-wedge-step" v-click="2"><span class="li-step-no">2</span>相邻明（暗）条纹对应的薄膜厚度差恒定；劈角越小，这一厚度差对应的水平距离越大。</div>
<div class="tip-hint li-wedge-answer" v-click="3">条纹变疏：相邻条纹的间距变大，同样的宽度内条纹数变少。</div>
</div>
</div>
</div>

---
title: 当堂检测
clicks: 2
clickAnimation: none
---

<div class="page-grow li-quiz">
<h1>当堂检测</h1>
<div class="li-quiz-grid">
<div class="li-quiz-card">
<div class="li-quiz-tag">1 · 双缝干涉</div>
<div class="li-quiz-q">屏上某点 <Latex tex="P" /> 到双缝 <Latex tex="S_1,S_2" /> 的路程差为 <Latex tex="7.5\times10^{-7}\ \text{m}" />，用频率 <Latex tex="6.0\times10^{14}\ \text{Hz}" /> 的光照射双缝。<Latex tex="P" /> 点出现亮条纹还是暗条纹？</div>
<div class="li-quiz-a" v-click="1"><div><Latex tex="\lambda=\dfrac{c}{f}=\dfrac{3.0\times10^{8}}{6.0\times10^{14}}\ \text{m}=5.0\times10^{-7}\ \text{m}" /></div><div><Latex tex="\dfrac{\Delta r}{\lambda}=\dfrac{7.5\times10^{-7}}{5.0\times10^{-7}}=1.5" /></div><div>路程差是半波长的 3 倍，为奇数倍，所以 <Latex tex="P" /> 点出现<strong class="li-dark">暗条纹</strong>。</div></div>
</div>
<div class="li-quiz-card">
<div class="li-quiz-tag">2 · 声波的干涉</div>
<div class="li-quiz-q">两只完全相同的扬声器发出波长 <Latex tex="0.6\ \text{m}" /> 的声波。观察者 <Latex tex="A" /> 到两声源的距离为 <Latex tex="4.5\ \text{m}" /> 和 <Latex tex="5.4\ \text{m}" />，观察者 <Latex tex="B" /> 为 <Latex tex="4.3\ \text{m}" /> 和 <Latex tex="5.5\ \text{m}" />。谁听到的声音较强？</div>
<div class="li-quiz-a" v-click="2"><div><Latex tex="A:\ \Delta r_A=5.4-4.5=0.9\ \text{m}=1.5\lambda" /></div><div><Latex tex="B:\ \Delta r_B=5.5-4.3=1.2\ \text{m}=2\lambda" /></div><div><Latex tex="A" /> 处路程差为半波长的奇数倍，声音较弱；<Latex tex="B" /> 处为波长的整数倍，声音较强。所以 <strong class="li-bright">B</strong> 听到的声音较强。</div></div>
</div>
</div>
</div>

---
title: 小结
---

<div class="page-grow li-summary">
<h1>小结</h1>
<div class="li-summary-row"><div class="li-summary-key">相干光</div><div>频率相同、振动方向相同、相位差恒定的两束光；可由同一束光分成两束获得。</div></div>
<div class="li-summary-row"><div class="li-summary-key">双缝干涉</div><div>路程差 <Latex tex="\Delta r=n\lambda" /> 时加强，出现明纹；<Latex tex="\Delta r=(2n+1)\dfrac{\lambda}{2}" /> 时削弱，出现暗纹。相邻条纹间距 <Latex tex="\Delta x=\dfrac{l\lambda}{d}" />。</div></div>
<div class="li-summary-row"><div class="li-summary-key">薄膜干涉</div><div>薄膜前、后表面反射的两束光叠加；白光因各色光加强位置不同而呈现彩色条纹。应用：增透膜、增反膜、平整度检测。</div></div>
</div>
