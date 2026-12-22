---
theme: default
title: "宇宙航行"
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
chapter-no: "7.4"
chapter: "第七章 万有引力与宇宙航行"
subtitle: 宇宙速度 · 人造地球卫星 · 载人航天与太空探索
---

<CoverDecorationSvg />

---
clicks: 2
---

<div class="page-grow">
<div class="split-wide">
<div class="stack">
<div class="ask ask-lead">牛顿设想：把物体从高山上水平抛出，速度一次比一次大，落地点就一次比一次远……抛出速度足够大时，物体还会落回地面吗？</div>
<div class="tip-hint" v-click="2">速度足够大，物体就不再落回地面，成为绕地球运动的人造卫星。<b>这个速度究竟有多大？</b></div>
</div>
<div class="figure" v-click="1"><NewtonCannonVisionSvg /></div>
</div>
</div>

---
clicks: 3
---

# 第一宇宙速度

<div class="page-grow">
<div class="ask ask-lead">卫星为什么不会掉下来？是什么力让它在圆轨道上一直转？</div>
<div class="text-xl" v-click="1">物体在地球附近绕地球运动时，太阳的作用可以忽略——它只受到指向地心的引力，运动可以看作匀速圆周运动。</div>
<div class="text-xl" v-click="2">万有引力提供向心力：<Latex tex="G\dfrac{m m_{\text{地}}}{r^2} = m\dfrac{v^2}{r}" />，由此解出 <Latex tex="v = \sqrt{\dfrac{G m_{\text{地}}}{r}}" />。</div>
<div class="tip-hint" v-click="3">近地卫星取 <Latex tex="r \approx R = 6.40\times10^{6}\ \text{m}" />、<Latex tex="m_{\text{地}} = 5.98\times10^{24}\ \text{kg}" />，代入上式：<Latex tex="v = \sqrt{\dfrac{6.67\times10^{-11}\times5.98\times10^{24}}{6.40\times10^{6}}}\ \text{m/s} = 7.9\ \text{km/s}" />，这就是<b>第一宇宙速度</b>。</div>
</div>

---
clicks: 3
---

# 用重力算第一宇宙速度

<div class="page-grow">
<div class="ask ask-lead">有人说，第一宇宙速度也可以用 <Latex tex="v = \sqrt{gR}" /> 算出，你认为正确吗？</div>
<div class="text-xl" v-click="1">近地卫星离地面很近，可以认为向心力就是重力：<Latex tex="mg = m\dfrac{v^2}{R}" />，同样解出 <Latex tex="v = \sqrt{gR}" />。</div>
<div class="text-xl" v-click="2">代入 <Latex tex="g = 9.8\ \text{m/s}^2" />、<Latex tex="R = 6.40\times10^{6}\ \text{m}" />：<Latex tex="v = \sqrt{9.8\times6.40\times10^{6}}\ \text{m/s} = 7.9\ \text{km/s}" />——与用万有引力算出的结果一致。</div>
<div class="tip-hint" v-click="3">两条路都对：近地卫星受到的引力就近似等于重力。所以 <Latex tex="7.9\ \text{km/s}" /> 既是近地卫星的环绕速度，也是发射人造地球卫星的<b>最小发射速度</b>。</div>
</div>

---
clicks: 1
---

# 抛出速度与轨道

<div class="page-grow">
<div class="ask">把抛出速度从 <Latex tex="4\ \text{km/s}" /> 一路加到 <Latex tex="12\ \text{km/s}" />，轨迹会怎样变化？</div>
<NewtonCannonLab />
<div class="tip-hint" v-click="1">发射速度决定轨道形状——速度足够大，物体就不再落回地面，成为人造地球卫星。</div>
</div>

---
clicks: 2
---

# 三个宇宙速度

<div class="page-grow" style="--page-gap:.4rem">
<div class="ask">发射速度继续增大，飞行器的去向会有什么不同？</div>
<CosmicVelocityScale />
<div class="three-col" v-click="1">
<div class="stack-tight">
<div class="mini-title"><mdi-orbit />第一宇宙速度</div>
<div class="text-xl"><Latex tex="v_1 = 7.9\ \text{km/s}" /></div>
<div class="mini-note">环绕地球做圆周运动</div>
</div>
<div class="stack-tight">
<div class="mini-title"><mdi-rocket-launch-outline />第二宇宙速度</div>
<div class="text-xl"><Latex tex="v_2 = 11.2\ \text{km/s}" /></div>
<div class="mini-note">克服地球引力，离开地球</div>
</div>
<div class="stack-tight">
<div class="mini-title"><mdi-star-shooting-outline />第三宇宙速度</div>
<div class="text-xl"><Latex tex="v_3 = 16.7\ \text{km/s}" /></div>
<div class="mini-note">挣脱太阳引力，飞出太阳系</div>
</div>
</div>
<div class="tip-hint" v-click="2"><Latex tex="7.9 \sim 11.2\ \text{km/s}" />：绕地球的椭圆；<Latex tex="11.2\ \text{km/s}" />：脱离地球；<Latex tex="16.7\ \text{km/s}" />：飞出太阳系。</div>
</div>

---
clicks: 1
---

# 人造地球卫星

<div class="page-grow">
<div class="ask">卫星的轨道半径越大，它的线速度和周期会怎样变化？</div>
<SatelliteOrbitLab />
<div class="tip-hint" v-click="1">轨道半径越大，线速度越小、周期越长。地球同步卫星的轨道平面与赤道平面重合、转动方向与地球自转相同，离地约 <Latex tex="3.6\times10^{4}\ \text{km}" />、<Latex tex="T = 24\ \text{h}" />，相对地面静止。</div>
</div>

---
clicks: 2
---

# 载人航天与太空探索

<div class="page-grow">
<div class="ask">人类第一次进入太空、第一次登上月球、我国的第一次载人飞行，分别在什么时候？</div>
<div v-click="1"><SpaceTimelineAxis /></div>
<div v-click="2"><b>世界</b>：1957-10-04 第一颗人造地球卫星升空；1961-04-12 加加林乘东方一号绕地球飞行一圈后返回；1969-07-20 阿姆斯特朗踏上月球。</div>
<div v-click="2"><b>中国</b>：1970-04-24 “东方红一号”发射成功；2003-10-15 神舟五号把杨利伟送入太空，中国成为能够独立开展载人航天活动的国家；2022-12-02 中国空间站开启长期有人驻留。</div>
</div>

---
clicks: 3
---

# 探月与深空探测

<div class="page-grow" style="--page-gap:.4rem">
<div class="ask">月球背面、月球采样、火星着陆——我国分别是用什么任务实现的？</div>
<div class="split-wide">
<div class="stack" style="--stack-gap:.4rem">
<div class="step-item" v-click="2"><span class="step-no">1</span><span><mdi-moon-waning-crescent /> 嫦娥四号（2019-01-03）实现人类航天器首次月球背面软着陆与巡视探测。</span></div>
<div class="step-item" v-click="2"><span class="step-no">2</span><span><mdi-test-tube /> 嫦娥五号（2020-12-01）着陆月球并采样返回，带回月球样品 1731 g。</span></div>
<div class="step-item" v-click="2"><span class="step-no">3</span><span><mdi-robot-outline /> 天问一号（2021-05-15）着陆火星，祝融号火星车开展巡视探测。</span></div>
</div>
<div class="figure" v-click="1"><LunarMarsSvg /></div>
</div>
<div class="tip-hint" style="--hint-pad-y:.45rem" v-click="3">我国探月工程完成了“绕、落、回”三步走；首次火星探测就一次实现了“绕、着、巡”。</div>
</div>

---

# 课堂小结

<div class="page-grow">
<div class="summary-line"><mdi-orbit /> 第一宇宙速度 <Latex tex="7.9\ \text{km/s}" />：近地圆轨道的环绕速度，也是最小的发射速度；第二宇宙速度 <Latex tex="11.2\ \text{km/s}" />：脱离地球；第三宇宙速度 <Latex tex="16.7\ \text{km/s}" />：飞出太阳系。</div>
<div class="summary-line"><mdi-satellite-variant /> 轨道半径越大，线速度越小、周期越长：近地卫星 <Latex tex="T \approx 85\ \text{min}" />，同步卫星离地约 <Latex tex="3.6\times10^{4}\ \text{km}" />、<Latex tex="T = 24\ \text{h}" /> 且相对地面静止。</div>
<div class="summary-line"><mdi-rocket-launch-outline /> 发射速度决定轨道：等于 <Latex tex="7.9\ \text{km/s}" /> 是圆，<Latex tex="7.9 \sim 11.2\ \text{km/s}" /> 是椭圆，达到 <Latex tex="11.2\ \text{km/s}" /> 就永远离开地球。</div>
<div class="tip-hint">万有引力提供向心力 <Latex tex="G\dfrac{m m_{\text{地}}}{r^2} = m\dfrac{v^2}{r}" />——这是“天上”和“地上”共用的规律。</div>
<div class="mini-note">“地球是人类的摇篮，但是人类不会永远生活在摇篮里。”</div>
</div>

---
layout: course-cover
chapter-no: "7.4"
chapter: 第七章 万有引力与宇宙航行
lesson: 第二课时
title: 天体运动中的四类问题
subtitle: 变轨 · 追及 · 双星 · 三类物体比较
---

<CoverDecorationSvg />

---
clicks: 3
---

# 变轨：为什么“加速”反而跑得更远？

<div class="page-grow orbit-burn">
<div class="ask">圆轨道上点火加速，卫星需要的向心力变大。万有引力还够吗？</div>
<div class="split-wide" style="--cols: minmax(0, 0.85fr) minmax(0, 1.2fr)">
<div class="figure"><OrbitTransferSvg :focus="$clicks" /></div>
<div class="stack stack-dense">
<div v-click="1">圆轨道上 <Latex tex="G\frac{m m_{\text{地}}}{r_1^2}=m\frac{v_1^2}{r_1}" />。P 点加速后 <Latex tex="v" /> 变大，需要的向心力大于万有引力，卫星做<b>离心运动</b>，进入椭圆轨道。</div>
<div v-click="2">到远地点 Q，速度已小于当地圆轨道所需速度；再加速一次，才能进入半径 <Latex tex="r_2" /> 的圆轨道。</div>
<div class="tip-hint" v-click="3">变轨只在 P、Q 瞬间点火；同一点的万有引力不变，加速度不变。从高轨回低轨，则在 Q、P 两次减速。</div>
</div>
</div>
</div>

---
clicks: 3
---

# 变轨后的速度，究竟谁大？

<div class="page-grow">
<div class="ask">加速后速度变大，为什么到远地点又变小了？</div>
<div class="stack">
<div v-click="1">低圆轨道 <Latex tex="v_1=\sqrt{\dfrac{Gm_{\text{地}}}{r_1}}" />。P 点加速后，进入椭圆轨道，<Latex tex="v_P>v_1" />。</div>
<div v-click="2">到远地点 Q，若仍按半径 <Latex tex="r_2" /> 做圆周运动，需要 <Latex tex="v_2=\sqrt{\dfrac{Gm_{\text{地}}}{r_2}}" />；而此时 <Latex tex="v_Q<v_2" />，所以要再加速。</div>
<div class="tip-hint" v-click="3">由 <Latex tex="v\propto\dfrac{1}{\sqrt r}" /> 知 <Latex tex="v_2<v_1" />，合起来：<Latex tex="v_Q<v_2<v_1<v_P" />。在椭圆轨道上只有万有引力做功，机械能守恒；两次点火使它增大。</div>
</div>
</div>

---
clicks: 3
---

# 追及：什么时候相距最近、最远？

<div class="page-grow">
<div class="ask">同一轨道平面内，<Latex tex="a" />、<Latex tex="b" /> 同向绕地球，<Latex tex="r_a<r_b" />。从最近开始计时，何时再次最近、何时最远？</div>
<div v-click="1">内圈快：<Latex tex="\omega_a=\sqrt{\frac{Gm_{\text{地}}}{r_a^3}}" />，<Latex tex="\omega_b=\sqrt{\frac{Gm_{\text{地}}}{r_b^3}}" />，所以 <Latex tex="\omega_a>\omega_b" />。相对角速度 <Latex tex="\Delta\omega=\omega_a-\omega_b" />。</div>
<div class="three-col" v-click="2">
<div class="stack-tight">
<div class="mini-title">同向 · 再次最近</div>
<div class="text-xl"><Latex tex="t=\frac{2\pi}{\omega_a-\omega_b}" /></div>
<div class="mini-note">相差 <Latex tex="\Delta\theta=2\pi" /></div>
</div>
<div class="stack-tight">
<div class="mini-title">同向 · 相距最远</div>
<div class="text-xl"><Latex tex="t=\frac{\pi}{\omega_a-\omega_b}" /></div>
<div class="mini-note">相差 <Latex tex="\Delta\theta=\pi" /></div>
</div>
<div class="stack-tight">
<div class="mini-title">反向 · 再次最近</div>
<div class="text-xl"><Latex tex="t=\frac{2\pi}{\omega_a+\omega_b}" /></div>
<div class="mini-note">相对角速度相加</div>
</div>
</div>
<div class="tip-hint" v-click="3">不能用线速度差除以弧长：“追上”比的是扫过的角度。若从最远开始，到再次最近需 <Latex tex="\frac{\pi}{\omega_a-\omega_b}" />。</div>
</div>

---
clicks: 3
---

# 双星：共同圆心在哪里？

<div class="page-grow">
<div class="ask">两颗恒星只受彼此的万有引力。它们绕各自的中点转，还是绕同一个点转？</div>
<div class="half-grid">
<div class="figure"><BinaryStarSvg /></div>
<div class="stack">
<div v-click="1">引力是一对相互作用力，大小相等，分别提供各自的向心力。两星始终与 <Latex tex="O" /> 共线，绕共同圆心转动，所以 <Latex tex="\omega" />、<Latex tex="T" /> 相同。</div>
<div v-click="2">设两星间距为 <Latex tex="L" />，轨道半径为 <Latex tex="r_1" />、<Latex tex="r_2" />。由 <Latex tex="m_1r_1=m_2r_2" />、<Latex tex="r_1+r_2=L" /> 得 <Latex tex="r_1=\frac{m_2L}{m_1+m_2}" />，<Latex tex="r_2=\frac{m_1L}{m_1+m_2}" />。</div>
<div class="tip-hint" v-click="3">质量大的星，轨道半径小、线速度小。<Latex tex="L" /> 是两星间距，不是任一颗星的轨道半径。</div>
</div>
</div>
</div>

---
clicks: 3
---

# 双星：周期由什么决定？

<div class="page-grow">
<div class="ask">用向心力的方程联立，为什么周期只由总质量和间距决定？</div>
<div v-click="1">对 <Latex tex="m_1" />：<Latex tex="G\frac{m_1m_2}{L^2}=m_1\omega^2r_1" />；对 <Latex tex="m_2" />：<Latex tex="G\frac{m_1m_2}{L^2}=m_2\omega^2r_2" />。两者的向心力大小相等、<Latex tex="\omega" /> 相同。</div>
<div v-click="2">代入 <Latex tex="r_1+r_2=L" />：<Latex tex="\omega=\sqrt{\frac{G(m_1+m_2)}{L^3}}" />，<Latex tex="T=2\pi\sqrt{\frac{L^3}{G(m_1+m_2)}}" />。</div>
<div class="tip-hint" v-click="3">双星间距 <Latex tex="L" /> 不变时，总质量 <Latex tex="m_1+m_2" /> 越大，周期越小。只看一颗星的质量，不能决定周期。</div>
</div>

---
clicks: 3
---

# 近地卫星、同步卫星、赤道物体：不能一律当卫星

<div class="page-grow object-compare">
<div class="ask">同步卫星和赤道上的物体周期相同，线速度、向心加速度也相同吗？</div>
<div class="split-wide" style="--cols: minmax(0, 0.82fr) minmax(0, 1.2fr)">
<div class="figure"><ThreeObjectOrbitSvg /></div>
<div class="stack stack-dense">
<div v-click="1">同步卫星与赤道上的物体都随地球自转：<Latex tex="\omega" />、<Latex tex="T" /> 相同。由 <Latex tex="v=\omega r" />、<Latex tex="a=\omega^2r" />，同步卫星的 <Latex tex="r" /> 更大，所以 <Latex tex="v_{\text{同}}>v_{\text{赤}}" />、<Latex tex="a_{\text{同}}>a_{\text{赤}}" />。</div>
<div v-click="2">近地卫星、同步卫星都由万有引力提供向心力：<Latex tex="G\frac{m m_{\text{地}}}{r^2}=m\frac{v^2}{r}=m\omega^2r=ma_n" />。半径越小，<Latex tex="v" />、<Latex tex="\omega" />、<Latex tex="a_n" /> 越大，周期越小。</div>
<div class="tip-hint" v-click="3">所以 <Latex tex="v_{\text{近}}>v_{\text{同}}>v_{\text{赤}}" />，<Latex tex="a_{\text{近}}>a_{\text{同}}>a_{\text{赤}}" />，<Latex tex="\omega_{\text{近}}>\omega_{\text{同}}=\omega_{\text{赤}}" />，<Latex tex="T_{\text{近}}<T_{\text{同}}=T_{\text{赤}}" />。赤道物体不是卫星，不能写 <Latex tex="G\frac{m m_{\text{地}}}{r^2}=m\frac{v^2}{r}" />。</div>
</div>
</div>
</div>

---
clicks: 1
---

# 天体运动四类问题：先分清对象，再选规律

<div class="page-grow">
<div class="review-grid">
<div class="summary-line"><mdi-orbit /> <b>变轨</b>：比较“需要的向心力”和万有引力；上高轨两次加速，同一点的 <Latex tex="a" /> 不变。</div>
<div class="summary-line"><mdi-satellite-variant /> <b>追及</b>：比较角速度；同向最近 <Latex tex="\frac{2\pi}{\Delta\omega}" />，<span style="white-space: nowrap">最远 <Latex tex="\frac{\pi}{\Delta\omega}" />；</span>反向用 <Latex tex="\omega_a+\omega_b" />。</div>
<div class="summary-line"><mdi-star-four-points-outline /> <b>双星</b>：同圆心、同 <Latex tex="\omega" />；<Latex tex="m_1r_1=m_2r_2" />，<Latex tex="L=r_1+r_2" />；<Latex tex="T=2\pi\sqrt{\frac{L^3}{G(m_1+m_2)}}" />。</div>
<div class="summary-line"><mdi-earth /> <b>三类物体</b>：赤道物体与同步卫星同 <Latex tex="\omega" />，都有 <Latex tex="v=\omega r" />；卫星由万有引力提供向心力。</div>
</div>
<div class="tip-hint" v-click="1">四类问题的共同语言都是万有引力提供向心力。先问：谁和谁比？哪些量相同？</div>
</div>
