---
theme: default
title: "带电粒子在匀强磁场中的运动"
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
chapter-no: "1.3"
chapter: "第一章 安培力与洛伦兹力"
---

<CoverDecor />

---
clicks: 1
---

<!-- 思考题（第一课时收尾 / 第二课时引课）：三个候选轨迹常显，点一下才判对错 -->
<div class="ask text-xl mb-3">电子束在磁场中会形成什么轨迹？</div>

<div class="page-grow">

<TrajectoryPredict :step="$clicks" />

</div>

---
clicks: 1
---

# $v$ 与 $B$ 平行时

<div class="ask text-xl">电子沿着磁感线方向射入（<Latex tex="v \parallel B" />），它还受洛伦兹力吗？</div>

<div class="page-grow">

<div class="half-grid items-center gap-6">

<div>

<VDivideB :initial-theta="0" :picker="false" :hint="$clicks >= 1" />

</div>

<div v-click="1">

<div class="text-xl leading-relaxed"><Latex tex="F = qvB\sin\theta" />，这里 <Latex tex="\theta = 0" /> ⟹ <Latex tex="F_{\text{洛}} = 0" /></div>

<div class="tip-hint mt-4">不受洛伦兹力 ⟹ 运动状态不改变 ⟹ <strong>匀速直线运动</strong></div>

</div>

</div>

</div>

---
clicks: 1
---

# $v$ 与 $B$ 垂直时

<div class="ask text-xl">用洛伦兹力演示仪垂直射入电子束，径迹是什么形状？</div>

<div class="page-grow">

<CircularOrbit :force="$clicks >= 1" :radius="$clicks >= 1" :hint="false" :readout="false" />

<div class="tip-hint" v-click="1">
磁感应强度 <Latex tex="B" /> 越大 → 半径越小、转得越快；改变速率 <Latex tex="v" /> → 圆的大小变了，但转的快慢不变
</div>

</div>

---
clicks: 2
---

# 为什么是匀速圆周运动？

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-8">

<div>

<table class="w-full overflow-hidden rounded-xl border text-lg" style="border-color: color-mix(in srgb, var(--c-neutral-700) 60%, transparent)">
<thead>
<tr style="background-color: color-mix(in srgb, var(--c-surface-solid) 60%, transparent)">
<th class="px-4 py-2 text-left font-semibold">物理量</th>
<th class="px-4 py-2 font-semibold">大小</th>
<th class="px-4 py-2 font-semibold">方向</th>
</tr>
</thead>
<tbody>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td class="px-4 py-2"><Latex tex="v" /></td>
<td class="px-4 py-2 text-center">不变</td>
<td class="px-4 py-2 text-center text-accent">改变</td>
</tr>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td class="px-4 py-2"><Latex tex="F_{\text{洛}}" /></td>
<td class="px-4 py-2 text-center">不变</td>
<td class="px-4 py-2 text-center text-accent">改变</td>
</tr>
</tbody>
</table>

<div class="mt-4 text-base leading-relaxed text-dim">
依据：<Latex tex="F_{\text{洛}} \perp v" /> ⟹ 只改方向、不改大小；<Latex tex="v" /> 大小不变 ⟹ <Latex tex="F_{\text{洛}} = qvB" /> 大小也不变。
</div>

</div>

<div class="stack">

<div class="text-xl leading-relaxed" v-click="1">
① <Latex tex="a = \dfrac{F_{\text{洛}}}{m}" />，<Latex tex="F_{\text{洛}}" /> 大小不变 ⟹ <Latex tex="a" /> 大小不变
</div>

<div class="text-xl leading-relaxed" v-click="1">
② <Latex tex="F_{\text{洛}}" /> 始终垂直于 <Latex tex="v" /> ⟹ <Latex tex="v" /> 的方向均匀改变
</div>

<div class="tip-hint" v-click="2">
③ 加速度大小不变、速度方向均匀改变 ⟹ <strong>匀速圆周运动</strong>
</div>

</div>

</div>

</div>


---

# 为什么一定在垂直于磁感线的平面内运动？

<!-- 结论页：把"平面 ⊥ B"讲成一条推理链 -->
<div class="page-grow">

<div class="half-grid items-center">

<div class="stack text-lg leading-relaxed">

<div>① <Latex tex="F_{\text{洛}} \perp v" /> 且 <Latex tex="F_{\text{洛}} \perp B" /> ⟹ 洛伦兹力始终落在<strong>垂直于 <Latex tex="B" /></strong> 的那个平面内</div>

<div>② 只要射入时 <Latex tex="v \perp B" />，速度就始终留在这个平面内</div>

<div class="tip-hint">所以：带电粒子在<strong>垂直于磁感线</strong>的平面内做匀速圆周运动，这个平面由入射点与 <Latex tex="B" /> 唯一确定</div>

</div>

<PlanePerpB />

</div>

</div>

---
clicks: 2
---

# 圆周运动的半径

<div class="page-grow">

<div class="text-xl leading-relaxed" v-click="1">
<Latex tex="F_{\text{洛}} = qvB = F_{\text{向}} = m\dfrac{v^2}{r}" /> ⟹ <span class="text-accent"><Latex tex="r = \dfrac{mv}{qB}" /></span>
</div>

<CircularOrbit :radius="$clicks >= 1" emphasis="r" :hint="false" readout-only="r" />

</div>

---
clicks: 2
---

# 圆周运动的周期

<div class="page-grow">

<div class="text-xl leading-relaxed" v-click="1">
<Latex tex="T = \dfrac{2\pi r}{v}" />，代入 <Latex tex="r = \dfrac{mv}{qB}" /> ⟹ <span class="text-accent"><Latex tex="T = \dfrac{2\pi m}{qB}" /></span>
</div>

<CircularOrbit emphasis="T" :hint="false" readout-only="T" />

<div class="text-xl text-center" v-click="2">
<Latex tex="T" /> 与轨道半径、运动速度<strong class="text-danger">无关</strong>
</div>

</div>

---
clicks: 2
---

# $v$ 与 $B$ 成夹角 $\theta$ 时

<div class="ask text-xl">速度方向与磁场成夹角 <Latex tex="\theta" />，运动该怎么拆？</div>

<div class="page-grow">

<VDivideB :hint="false" />

<div class="grid grid-cols-2 gap-8">
<div class="text-lg leading-relaxed" v-click="1">
<Latex tex="v_\parallel = v\cos\theta" />：沿 <Latex tex="B" />，<strong>不受洛伦兹力</strong> ⟹ 匀速直线运动
</div>
<div class="text-lg leading-relaxed" v-click="2">
<Latex tex="v_\perp = v\sin\theta" />：垂直 <Latex tex="B" />，受 <Latex tex="F = qBv_\perp" /> ⟹ 匀速圆周运动
</div>
</div>

</div>

---
clicks: 2
---

# 合运动：螺旋线

<div class="page-grow">

<div class="grid grid-cols-2 gap-x-10 gap-y-1 text-lg">
<div><Latex tex="v_\parallel = v\cos\theta" />：沿 <Latex tex="B" />，不受力 ⟹ 匀速直线运动</div>
<div><Latex tex="v_\perp = v\sin\theta" />：垂直 <Latex tex="B" />，受 <Latex tex="F = qBv_\perp" /> ⟹ 匀速圆周运动</div>
</div>

<HelixPath />

<div class="text-center text-lg" v-click="1">
合运动：<strong class="text-accent">螺旋线</strong>，螺距 <Latex tex="d = v_\parallel T = v\cos\theta \cdot \dfrac{2\pi m}{qB}" />
</div>

</div>

---

# 比荷

<!-- 比荷：由 r、T 反解；它是粒子自身的固有属性，也是 1.4 质谱仪的原理伏笔 -->
<div class="ask text-xl">这三个式子里，哪一个量最能代表粒子本身？</div>

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-center gap-8">

<div class="stack text-lg leading-relaxed">

<div><Latex tex="q/m" />（电荷量与质量之比）叫<strong>比荷</strong>，也叫荷质比</div>

<div>电荷量 <Latex tex="q" /> 越大 → 洛伦兹力越大；由 <Latex tex="F = ma" /> 得 <Latex tex="a = \dfrac{q}{m}vB" />，加速度正比于电荷量、反比于质量</div>

<div class="tip-hint">
<div class="opacity-80">把 <Latex tex="r = \dfrac{mv}{qB}" />、<Latex tex="T = \dfrac{2\pi m}{qB}" /> 反过来解：</div>
<div class="mt-1"><Latex tex="\dfrac{q}{m} = \dfrac{v}{Br}" />，<Latex tex="\dfrac{q}{m} = \dfrac{2\pi}{BT}" /></div>
</div>

<div class="text-base opacity-90">同一个磁场里量出半径或周期，就能算出比荷。</div>

</div>

<div>

<table class="charge-ratio-table w-full overflow-hidden rounded-xl border" style="border-color: color-mix(in srgb, var(--c-neutral-700) 60%, transparent)">
<thead>
<tr style="background-color: color-mix(in srgb, var(--c-surface-solid) 60%, transparent)">
<th class="text-left font-semibold">粒子</th>
<th class="text-left font-semibold">比荷</th>
</tr>
</thead>
<tbody>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td>电子</td>
<td><Latex tex="1.76\times10^{11}\ \text{C/kg}" /></td>
</tr>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td>质子</td>
<td><Latex tex="9.58\times10^{7}\ \text{C/kg}" /></td>
</tr>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td><Latex tex="\alpha" /> 粒子</td>
<td><Latex tex="4.79\times10^{7}\ \text{C/kg}" /></td>
</tr>
</tbody>
</table>

<div class="mt-2 text-center text-base opacity-80">比荷由粒子自身决定</div>

</div>

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div>

**例 1**（多选）用细线吊一个质量为 <Latex tex="m" /> 的带正电绝缘小球，小球处于方向垂直纸面向里的匀强磁场中，空气阻力不计。小球分别从 <Latex tex="A" /> 点和 <Latex tex="B" /> 点向最低点 <Latex tex="O" /> 运动，当小球两次经过 <Latex tex="O" /> 点时（　　）

</div>

<div class="half-grid items-center">

<div>

- A. 小球的动能相同
- B. 线所受的拉力相同
- C. 小球所受的洛伦兹力相同
- D. 小球的向心加速度大小相同

</div>

<div class="divider-l qp-fig">

<SwingInField />

</div>

</div>

</div>

---
clicks: 1
---

<div class="split-wide qp-solve">

<div class="stack stack-tight">

<div><b>例 1</b> 两次经过最低点</div>

<div>洛伦兹力始终垂直于速度、<b>不做功</b>：两次落下高度相同，经过 <Latex tex="O" /> 的动能相同 —— <b>A 对</b>。</div>

<div v-click="1">两次速度方向相反（<Latex tex="v_1" /> 向左、<Latex tex="v_2" /> 向右）⟹ 洛伦兹力也反过来：<Latex tex="F_{\text{洛}1}" /> 向下、<Latex tex="F_{\text{洛}2}" /> 向上 —— <b>C 错</b>。</div>

</div>

<div class="qp-fig qp-fig-corner">

<SwingInField show-analysis />

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve">

<div class="stack stack-tight">

<div><b>例 1</b> 拉力与向心加速度</div>

<div>沿半径方向列式：<Latex tex="F_T - mg \mp qvB = \dfrac{mv^2}{r}" /></div>

<div>两次的洛伦兹力一个向上 <Latex tex="F_{\text{洛}2}" />、一个向下 <Latex tex="F_{\text{洛}1}" /> ⟹ <b>线所受的拉力不同 —— B 错</b>。</div>

<div v-click="1"><Latex tex="a_n = \dfrac{v^2}{r}" /> 只由 <Latex tex="v" />、<Latex tex="r" /> 决定，两次完全相同 —— <b>D 对</b>。</div>

<div v-click="2" class="tip-hint">答案 <b>AD</b>。洛伦兹力<b>不做功 ⟹ 速率不变</b>；但它的方向总在变。</div>

</div>

<div class="qp-fig qp-fig-corner">

<SwingInField show-analysis />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div>

**例 2**（2021·湖北）（多选）如图，在方向垂直纸面向里的匀强磁场中，一个电中性微粒分裂成 <Latex tex="a" />、<Latex tex="b" />、<Latex tex="c" /> 三个微粒，其中 <Latex tex="a" />、<Latex tex="b" /> 的轨迹半径相等（图中箭头表示它们的环绕方向）。下列说法正确的是（　　）

</div>

<div class="half-grid items-center">

<div>

- A. <Latex tex="a" /> 带负电
- B. <Latex tex="b" /> 带正电
- C. <Latex tex="c" /> 带负电
- D. <Latex tex="a" />、<Latex tex="b" /> 的动量大小一定相等

</div>

<div class="divider-l qp-fig">

<SplitParticles />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve">

<div class="stack stack-tight">

<div><b>例 2</b> 先定三个微粒的带电性质</div>

<div>速度沿圆的切线、磁场垂直纸面向里：用左手定则检验，只有带<b>正电</b>时洛伦兹力才指向圆心 ⟹ <Latex tex="a" />、<Latex tex="b" /> 都带正电 —— <b>A 错、B 对</b>。</div>

<div v-click="1">电荷守恒 <Latex tex="q_a + q_b + q_c = 0" />：<Latex tex="a" />、<Latex tex="b" /> 都带正电 ⟹ <Latex tex="c" /> 必然带负电 —— <b>C 对</b>。</div>

<div v-click="2" class="tip-hint">答案 <b>BC</b>。半径 <Latex tex="R = \dfrac{p}{qB}" /> 相等只说明 <Latex tex="\dfrac{p}{q}" /> 相同，电荷量可以不同 —— <b>D 错</b>。</div>

</div>

<div class="qp-fig qp-fig-corner">

<SplitParticles show-analysis />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div>

**例 3** 如图所示（俯视图），光滑水平面上有一根长为 <Latex tex="L" /> 的细绳，一端固定在 <Latex tex="O" /> 点，另一端拴一个带正电的小球。空间存在竖直向下的匀强磁场，小球绕 <Latex tex="O" /> 点沿顺时针方向做匀速圆周运动。某时刻细绳突然断裂，下列说法正确的是（　　）

</div>

<div class="half-grid items-center">

<div>

- A. 细绳断裂后小球做匀速直线运动
- B. 细绳断裂后小球做匀速圆周运动，且速率变小
- C. 细绳断裂后小球做圆周运动的周期与断裂前相同
- D. 细绳断裂后小球做圆周运动的半径可能等于绳长

</div>

<div class="divider-l qp-fig">

<BreakString />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1.4fr) minmax(0, 1fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.3rem">

<div><b>例 3</b> 绳断之后，只剩洛伦兹力</div>

<div>绳断后竖直方向已平衡，水平面上小球<b>只受洛伦兹力</b>：它始终垂直于速度、大小不变 ⟹ 小球做<b>匀速圆周运动</b>，速率不变 —— <b>A、B 都错</b>。</div>

<div v-click="1">洛伦兹力提供向心力 <Latex tex="qvB = \dfrac{mv^2}{r'}" /> ⟹ <Latex tex="r' = \dfrac{mv}{qB}" />。绳断前是绳子的拉力提供向心力，<Latex tex="v" /> 与 <Latex tex="L" /> 之间没有固定关系 ⟹ <Latex tex="r'" /> 与 <Latex tex="L" /> 无必然联系 —— <b>D 对</b>。</div>

<div v-click="2" class="tip-hint">答案 <b>D</b>。周期 <Latex tex="T = \dfrac{2\pi m}{qB}" /> 只由 <Latex tex="m" />、<Latex tex="q" />、<Latex tex="B" /> 决定 —— <b>C 错</b>。</div>

</div>

<div class="qp-fig qp-fig-corner">

<BreakString show-analysis />

</div>

</div>

---

# 带电粒子做不完整的圆周运动：作三角形

<!-- 方法页：① 找圆心 ② 画轨迹 ③ 求半径 ④ 定圆心角 -->
<div class="ask text-xl">大量题目中粒子无法做完整的圆周运动，如何解题？</div>

<div class="page-grow">

<div class="half-grid items-center">

<div class="stack text-lg leading-relaxed">

<div>① <strong>找圆心</strong>：圆心在过入射点、垂直于 <Latex tex="v" /> 的直线上</div>

<div>② <strong>画轨迹</strong>：把圆弧画出来</div>

<div>③ <strong>求半径</strong>：弦、半径、圆心角放进三角形（勾股 + 三角函数）</div>

<div>④ <strong>定圆心角</strong>：<Latex tex="t = \dfrac{\alpha}{2\pi}T" />（<Latex tex="\alpha" /> 为圆心角）</div>

</div>

<TriangleMethod />

</div>

</div>

---
clicks: 4
---

# 例 4：求磁感应强度

<div class="ask text-lg mb-1">带负电的粒子（比荷 <Latex tex="\dfrac{q}{m}" />）从原点 <Latex tex="O" /> 沿 <Latex tex="x" /> 轴正半轴以 <Latex tex="v_0" /> 射入，磁场垂直纸面向里；经过第四象限的点 <Latex tex="P" />：<Latex tex="OP = L" />，<Latex tex="OP" /> 与 <Latex tex="y" /> 轴夹角 <Latex tex="\theta" />。求磁感应强度 <Latex tex="B" />。</div>

<div class="page-grow">

<div class="half-grid items-center">

<div class="stack text-lg leading-relaxed">

<div v-click="2">① 圆心在 <Latex tex="y" /> 轴上（<Latex tex="v_0 \perp B" />）；负电 + <Latex tex="B" /> 向里 ⟹ 力向下 ⟹ 圆心在 <Latex tex="O" /> 下方</div>

<div v-click="3">② 作三角形：<Latex tex="\cos\theta = \dfrac{L/2}{r}" /> ⟹ <Latex tex="r = \dfrac{L}{2\cos\theta}" /></div>

<div class="tip-hint" v-click="4"><Latex tex="B = \dfrac{mv_0}{qr} = \dfrac{2mv_0\cos\theta}{qL}" /></div>

</div>

<Example1Deflect :show-path="$clicks >= 1" :show-solution="$clicks >= 2" />

</div>

</div>

---
clicks: 4
---

# 例 5：求比荷

<div class="ask text-lg mb-1">第一象限内有垂直纸面向里、大小为 <Latex tex="B" /> 的匀强磁场；粒子从 <Latex tex="(0, a)" /> 沿 <Latex tex="x" /> 轴正半轴以 <Latex tex="v_0" /> 射出，经过 <Latex tex="x" /> 轴正半轴上的 <Latex tex="(b, 0)" />。求粒子的比荷 <Latex tex="\dfrac{q}{m}" />，并判断粒子带什么电。</div>

<div class="page-grow">

<div class="half-grid items-center">

<div class="stack text-lg leading-relaxed">

<div v-click="2">① 判电性：轨迹向下弯 ⟹ 洛伦兹力向下；<Latex tex="v" /> 沿 <Latex tex="+x" />、<Latex tex="B" /> 向里 ⟹ 粒子带<strong>负电</strong></div>

<div v-click="3">② 圆心在 <Latex tex="y" /> 轴上：<Latex tex="b^2 + y_0^2 = r^2" />，且 <Latex tex="r = a - y_0" /> ⟹ <Latex tex="r = \dfrac{a^2 + b^2}{2a}" /></div>

<div class="tip-hint" v-click="4"><Latex tex="\dfrac{q}{m} = \dfrac{v_0}{Br} = \dfrac{2av_0}{B\,(a^2 + b^2)}" />，粒子带负电</div>

</div>

<Example2ChargeMass :show-path="$clicks >= 1" :show-solution="$clicks >= 2" />

</div>

</div>

---
clicks: 3
---

# 例 6：沿半径射入，会沿什么方向射出？

<div class="ask text-lg mb-1">圆形匀强磁场区域，半径 <Latex tex="R" />、磁感应强度 <Latex tex="B" /> 垂直纸面向里。粒子从边界上的 <Latex tex="A" /> 点沿半径方向（指向圆心 <Latex tex="O" />）射入。证明：出射方向的反向延长线一定过圆心 <Latex tex="O" />。</div>

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)] items-center gap-8">

<div class="stack text-lg leading-relaxed">

<div v-click="1">① 在 <Latex tex="A" /> 点：速度沿 <Latex tex="AO" />，而洛伦兹力既垂直于速度、又指向轨迹圆心 <Latex tex="C" /> ⟹ <Latex tex="AC \perp AO" />，即 <Latex tex="\angle OAC = 90^\circ" /></div>

<div v-click="2">② <Latex tex="OA = OM = R" />、<Latex tex="CA = CM = r" /> ⟹ 四边形 <Latex tex="OACM" /> 关于 <Latex tex="OC" /> 对称 ⟹ <Latex tex="\angle OMC = \angle OAC = 90^\circ" />，即 <Latex tex="OM \perp CM" /></div>

<div class="tip-hint" v-click="3">③ 出射速度 <Latex tex="v' \perp CM" /> ⟹ <Latex tex="v'" /> 沿 <Latex tex="OM" /> 方向 ⟹ <strong>反向延长线必过圆心 <Latex tex="O" /></strong></div>

</div>

<Example3RadialIn :show-path="$clicks >= 1" :show-aux="$clicks >= 2" :show-out="$clicks >= 3" />

</div>

</div>

---
clicks: 3
---

# 例 7：圆外换成方向相反的磁场

<div class="ask text-lg mb-1">接例 7：磁场区域外也是匀强磁场——方向与圆内相反（<strong>大小可以不同</strong>）。粒子射出后沿着怎样的轨迹走？它还会再次沿半径方向射回圆心吗？</div>

<div class="page-grow" style="--hint-pad-y:.5rem">

<div class="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-center gap-8">

<div class="stack text-lg leading-relaxed" style="--stack-gap:.5rem">

<div v-click="1">① 粒子在 <Latex tex="M" /> 点射出时，速度沿半径向外</div>

<div v-click="2">② 出射速度 <Latex tex="v'" /> 垂直于圆内的半径 <Latex tex="CM" />、又沿 <Latex tex="OM" /> ⟹ 圆外轨迹的圆心 <Latex tex="C'" /> 也落在过 <Latex tex="M" />、垂直于 <Latex tex="OM" /> 的直线上——<strong>与圆外磁场多大无关</strong></div>

<div class="tip-hint" v-click="3">③ 把 <Latex tex="M" /> 关于直线 <Latex tex="OC'" /> 镜像得 <Latex tex="N" />：<Latex tex="O" /> 在镜像轴上 ⟹ <Latex tex="ON = OM = R" />（<Latex tex="N" /> 在边界上）、<Latex tex="\angle ONC' = \angle OMC' = 90^\circ" /> ⟹ 速度沿 <Latex tex="ON" />、<strong>指着圆心 <Latex tex="O" /></strong></div>

</div>

<Example4MirrorField :show-inner="$clicks >= 1" :show-outer="$clicks >= 2" :show-back="$clicks >= 3" />

</div>

</div>

---
clicks: 2
---

# 例 8：粒子能一直在磁场里吗？

<div class="ask text-lg mb-1">圆形匀强磁场区域，半径 <Latex tex="R" />、磁感应强度 <Latex tex="B" />。在边界上的 <Latex tex="P" /> 点以速率 <Latex tex="v_0" /> 向区域内发射粒子（方向可以任选）。问：比荷满足什么条件时，粒子无法保持在磁场中运动？</div>

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] items-center gap-8">

<div class="stack text-lg leading-relaxed">

<div v-click="1">① 要一直留在磁场里，轨迹圆必须整个位于磁场区域内。沿与半径垂直的方向（切线方向）射入时，轨迹圆占用的区域最小：轨迹圆与边界在 <Latex tex="P" /> 点内切。此时只要 <Latex tex="r \le R" />，粒子就能一直留在磁场里做圆周运动</div>

<div class="tip-hint" v-click="2">② 一旦 <Latex tex="r > R" />，轨迹圆就无论如何都装不进去（它必须过边界上的 <Latex tex="P" /> 点），粒子一定会穿出磁场 ⟹ <Latex tex="\dfrac{q}{m} < \dfrac{v_0}{BR}" /></div>

</div>

<Example5Confine :show-small="$clicks >= 1" :show-big="$clicks >= 2" />

</div>

</div>

---
clicks: 3
---

# 例 9：怎样射入，能待得最久？

<div class="ask text-lg mb-1">圆形匀强磁场区域，半径 <Latex tex="R" />、磁感应强度 <Latex tex="B" />。比荷 <Latex tex="q/m" />、初速率 <Latex tex="v_0" /> 已知，轨迹半径 <Latex tex="r = \frac{mv_0}{qB} > R" />。从边界上的 <Latex tex="P" /> 点向区域内发射，方向任选。问：沿哪个方向射入，运动时间最长？这个方向满足什么关系？</div>

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)] items-center gap-8">

<div class="stack text-lg leading-relaxed">

<div v-click="1">① <Latex tex="t = \frac{\theta}{2\pi}T" />，而 <Latex tex="T = \frac{2\pi m}{qB}" /> 与方向无关 ⟹ <strong><Latex tex="\theta" /> 越大，待得越久</strong>；<Latex tex="r > R" /> 时场内那段弧必是劣弧，故 <Latex tex="\theta = 2\arcsin\frac{PQ}{2r}" /> 随弦 <Latex tex="PQ" /> 变长而变大</div>

<div v-click="2">② 区域里最长的弦就是直径 <Latex tex="2R" /> ⟹ 让<strong>入射点、出射点关于圆心 <Latex tex="O" /> 对称</strong>（弦过 <Latex tex="O" />）时 <Latex tex="\theta" /> 最大，且 <Latex tex="OP \perp OC" /></div>

<div v-click="3">③ 入射速度 <Latex tex="v_0" /> 与弦 <Latex tex="PQ" /> 的夹角 <Latex tex="\gamma" />：<Latex tex="\sin\gamma = \frac{R}{r} = \frac{qBR}{mv_0}" /></div>

</div>

<Example5MaxAngle :show-arc="$clicks >= 1" :show-angle="$clicks >= 3" />

</div>

</div>

---
clicks: 2
---

# 例 9：最长能待多久？

<div class="ask text-lg mb-1">沿这个方向射入，粒子在磁场中运动的时间是多少？</div>

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)] items-center gap-8">

<div class="stack text-lg leading-relaxed">

<div v-click="1">① 把 <Latex tex="\theta_{\max} = 2\arcsin\dfrac{R}{r}" /> 代回 <Latex tex="t = \dfrac{\theta}{2\pi}T" />，并代入 <Latex tex="T = \dfrac{2\pi m}{qB}" /> 与 <Latex tex="r = \dfrac{mv_0}{qB}" /></div>

<div class="tip-hint" v-click="2">② <Latex tex="t_{\max} = \dfrac{m}{qB}\,\theta_{\max} = \dfrac{2m}{qB}\arcsin\dfrac{qBR}{mv_0}" />——<strong>它同时与比荷、入射速率有关</strong>，不再是单纯的 <Latex tex="\dfrac{\pi m}{qB}" /></div>

<div v-click="2">③ 两个极限：<Latex tex="r = R" />（轨迹圆恰好与边界内切）时 <Latex tex="t_{\max} = \dfrac{\pi m}{qB} = \dfrac{T}{2}" />；<Latex tex="r \to \infty" />（轨迹几乎成直线）时 <Latex tex="t_{\max} \to \dfrac{2R}{v_0}" /></div>

</div>

<Example5MaxAngle :show-arc="true" :show-angle="true" />

</div>

</div>

---
title: 课堂小结
---

<div class="page-grow">

<table class="w-full overflow-hidden rounded-xl border text-lg" style="border-color: color-mix(in srgb, var(--c-neutral-700) 60%, transparent)">
<thead>
<tr style="background-color: color-mix(in srgb, var(--c-surface-solid) 60%, transparent)">
<th class="px-4 py-2 text-left font-semibold">情形</th>
<th class="px-4 py-2 font-semibold">洛伦兹力</th>
<th class="px-4 py-2 font-semibold">运动</th>
</tr>
</thead>
<tbody>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td class="px-4 py-2"><Latex tex="v \parallel B" /></td>
<td class="px-4 py-2 text-center"><Latex tex="F_{\text{洛}} = 0" /></td>
<td class="px-4 py-2">匀速直线运动</td>
</tr>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td class="px-4 py-2"><Latex tex="v \perp B" /></td>
<td class="px-4 py-2 text-center"><Latex tex="F_{\text{洛}} = qvB" />（提供向心力）</td>
<td class="px-4 py-2">匀速圆周运动</td>
</tr>
<tr class="border-t" style="border-color: color-mix(in srgb, var(--c-neutral-700) 50%, transparent)">
<td class="px-4 py-2"><Latex tex="v" /> 与 <Latex tex="B" /> 成 <Latex tex="\theta" /></td>
<td class="px-4 py-2 text-center"><Latex tex="F_{\text{洛}} = qvB\sin\theta = qBv_\perp" /></td>
<td class="px-4 py-2">螺旋线，螺距 <Latex tex="d = v_\parallel T" /></td>
</tr>
</tbody>
</table>

<div class="grid grid-cols-2 gap-8">
<div class="text-center text-2xl"><Latex tex="r = \dfrac{mv}{qB}" /></div>
<div class="text-center text-2xl"><Latex tex="T = \dfrac{2\pi m}{qB}" /></div>
</div>

</div>

---
title: "带电粒子在匀强磁场中的运动"
layout: course-cover
chapter-no: "1.3"
chapter: "第一章 安培力与洛伦兹力"
lesson: 第二课时
subtitle: 带电粒子在磁场中运动的应用
---

<CoverDecor />

---
layout: base-flex
---

<div class="qp-page">

<div>

**例 1**（2023·山东青岛二中期末）在赤道处，将一小球向东水平抛出，落地点为 <Latex tex="a" />。给小球带上电荷后，仍以原来的速度抛出，考虑地磁场的影响，下列说法正确的是（　　）

</div>

<div class="half-grid items-center">

<div>

- A. 无论小球带何种电荷，小球落地时的速率都不变
- B. 若小球带正电荷，它在空中的运动过程中机械能增加
- C. 若小球带负电荷，则落地点在 <Latex tex="a" /> 点的东侧
- D. 若小球带正电荷，则落地点在 <Latex tex="a" /> 点的西侧

</div>

<div class="divider-l qp-fig">

<EquatorThrow />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1.05fr) minmax(0, 0.95fr); --hint-pad-y: 0.5rem">

<div class="stack stack-tight">

<div><b>例 1</b> 带电之后，落点往哪偏</div>

<div>赤道处地磁场水平向北：洛伦兹力始终垂直于速度、<b>不做功</b> ⟹ 落地时的速率与不带电时相同 —— <b>A 对、B 错</b>。</div>

<div v-click="1">抛出瞬间速度向东 ⟹ 洛伦兹力竖直向上；此后它的方向随速度一起转、<b>始终垂直于速度</b>。正电荷所受的洛伦兹力有竖直向上的分量，空中时间变长，落地点偏东，在 <Latex tex="a" /> 的东侧 —— <b>D 错</b>。</div>

<div v-click="2" class="tip-hint">答案 <b>A</b>。负电荷受力方向相反，落地点在 <Latex tex="a" /> 的西侧 —— <b>C 错</b>。</div>

</div>

<div class="qp-fig qp-fig-corner">

<EquatorThrow show-analysis />

</div>

</div>




---
layout: base-flex
---

<div class="qp-page">

<div>

**例 2** 如图，下端封闭、上端开口、内壁光滑的细玻璃管竖直放置，管底有一个带正电小球。整个装置以水平速度 <Latex tex="v" /> 垂直进入方向垂直纸面向里的匀强磁场；由于外力的作用，玻璃管在磁场中的速度保持不变，最终小球从上端管口飞出。下列说法正确的是（　　）

</div>

<div class="half-grid items-center">

<div>

- A. 洛伦兹力对小球做正功
- B. 小球在管中做匀速直线运动
- C. 小球的机械能守恒
- D. 小球在竖直方向上做匀加速运动

</div>

<div class="divider-l qp-fig">

<TubeInField />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1.45fr) minmax(0, 1fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.3rem">

<div><b>例 2</b> 管中小球的受力与运动</div>

<div>速度正交分解：随管水平运动的 <Latex tex="v" /> 产生<b>竖直向上</b>的洛伦兹力 <Latex tex="qvB" />，推着小球上升；小球向上有了 <Latex tex="v_y" />，又产生水平向左的 <Latex tex="qv_yB" />，被管壁的弹力平衡掉。</div>

<div v-click="1">竖直方向恒力 <Latex tex="qvB - mg" /> 保持不变 ⟹ 竖直方向<b>匀加速</b>；水平方向匀速 ⟹ 合运动是抛物线 —— <b>B 错、D 对</b>。</div>

<div v-click="2" class="tip-hint">答案 <b>D</b>。洛伦兹力的总功仍为零，只是竖直分量做正功、水平分量做等量负功：机械能的增加来自<b>维持管匀速的外力做功</b> —— <b>A、C 都错</b>。</div>

</div>

<div class="qp-fig qp-fig-corner">

<TubeInField show-analysis />

</div>

</div>




---
title: 例题：先加速，再进圆形磁场
---

<!-- 题干页：干净题干 + 干净题目图常显；轨迹、半径等分析标注点击后才出（下一页解析） -->
<div class="page-grow" style="justify-content:flex-start;padding-top:.6rem;--page-gap:.35rem">

<div style="font-size:.78rem;line-height:1.5">
<b>例 3</b> 如图所示，在真空环境中，存在一个加速电压为 <Latex tex="U" />、板间距为 <Latex tex="d" /> 的匀强加速电场，其右侧存在一个半径为 <Latex tex="R" /> 的圆形匀强磁场区域（磁场方向垂直于纸面）。一质量为 <Latex tex="m" />、电荷量为 <Latex tex="q" /> 的带正电粒子从静止开始经电场加速后，水平向右射入圆形磁场。已知入射点到磁场中心水平线的垂直距离为 <Latex tex="h = 0.6R" />。粒子在磁场中发生偏转，最终竖直向下射出圆形磁场区域（不计粒子重力）。
</div>

<div style="font-size:.78rem;line-height:1.5">
（1）粒子进入磁场时的速度 <Latex tex="v" /> 是多大？
（2）粒子在磁场中做圆周运动的轨道半径 <Latex tex="r" /> 是多少？
（3）粒子从电场中静止开始释放，到离开磁场时，总共经历的时间 <Latex tex="t" /> 是多少？
</div>

<div class="flex items-center justify-center" style="height:300px; flex-shrink:0">
<AccelCircularField />
</div>

</div>

---
title: 例题解析：加速 + 圆形磁场
clicks: 4
---

<!-- 解析页：分步点击；第 2 次点击时图上的轨迹圆弧 / 轨迹圆心 O′ / 半径 r / R 才出现 -->
<div class="page-grow grid grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] items-center gap-5">

<div class="stack" style="--stack-gap:.3rem;font-size:.85rem;line-height:1.45">

<div><b>例 3</b></div>

<div><b>① 电场加速</b>：<Latex tex="qU = \dfrac{1}{2}mv^2" /> ⟹ <Latex tex="v = \sqrt{\dfrac{2qU}{m}}" /></div>

<div v-click="2"><b>② 定轨迹圆心</b>：入射速度水平向右 ⟹ 轨迹圆心 <Latex tex="O'" /> 在 <Latex tex="A" /> 正下方；出射速度竖直向下 ⟹ <Latex tex="B" /> 在 <Latex tex="O'" /> 正右方。以 <Latex tex="O" /> 为原点、向右为 <Latex tex="x" /> 轴正方向、向上为 <Latex tex="y" /> 轴正方向：<Latex tex="A(-0.8R,\ 0.6R)" />，<Latex tex="O'(-0.8R,\ 0.6R-r)" />，<Latex tex="B(-0.8R+r,\ 0.6R-r)" /></div>

<div v-click="3"><b>② 求半径</b>：<Latex tex="B" /> 在磁场边界上，<Latex tex="(-0.8R+r)^2 + (0.6R-r)^2 = R^2" /> ⟹ <Latex tex="2r^2 - 2.8Rr = 0" /> ⟹ <Latex tex="r = 1.4R" /></div>

<div v-click="4"><b>③ 求总时间</b>：电场中 <Latex tex="t_1 = \dfrac{d}{v/2} = \dfrac{2d}{v}" />；磁场中速度偏转 <Latex tex="90^\circ" />，轨迹为四分之一圆，<Latex tex="t_2 = \dfrac{\pi r}{2v} = \dfrac{0.7\pi R}{v}" />。故 <Latex tex="t = t_1 + t_2 = \dfrac{2d + 0.7\pi R}{v} = (2d + 0.7\pi R)\sqrt{\dfrac{m}{2qU}}" /></div>

</div>

<div class="flex items-center justify-center" style="height:320px; min-height:0">
<AccelCircularField :show-analysis="$clicks >= 2" />
</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div class="ask text-xl"><b>例 4</b> 一束<b>平行</b>带电粒子（同种、同速）水平射入一个<b>圆形匀强磁场区域</b>，出射后会散开，还是可能交于同一点？</div>

<FocusQuestion />

</div>

---

<div class="qp-page">

<div class="ask">回旋半径 <Latex tex="r" /> 与磁场半径 <Latex tex="R" /> 满足什么关系时，所有出射粒子才交于同一点？</div>

<FocusConvergeDemo />

</div>

---
clicks: 3
---

# 磁汇聚 $r = R$

<div class="qp-page" style="--page-gap:.4rem;--hint-pad-y:.35rem">

<FocusProof :step="$clicks" />

<div class="stack stack-tight" style="gap:.35rem;font-size:.94em">

<div :style="{ opacity: $clicks >= 1 ? 1 : 0 }">轨迹圆心 <Latex tex="C" /> 在 <Latex tex="A" /> 正下方：<Latex tex="AC = r" />；<Latex tex="P" /> 同时在两个圆上。</div>

<div :style="{ opacity: $clicks >= 2 ? 1 : 0 }">取 <Latex tex="r = R" />：四边 <Latex tex="OA = AC = CP = PO = R" /> ⟹ <Latex tex="OACP" /> 是<b>菱形</b>。</div>

<div :style="{ opacity: $clicks >= 3 ? 1 : 0 }" class="tip-hint">菱形 ⟹ <Latex tex="\overrightarrow{OP} = \overrightarrow{AC}" />：无论从哪儿入射，<Latex tex="P" /> 都落在 <Latex tex="O" /> 正下方 <Latex tex="R" /> 处的最低点。</div>

</div>

</div>

---

# 磁控束

<div class="ask text-lg">薄膜材料制备中的<b>磁控束</b>：一束宽度为 <Latex tex="d_1" /> 的平行带电粒子束（同种、同速），要变成宽度 <Latex tex="d_2" />、方向不变的平行束。磁场区域该设计成什么形状？</div>

<div class="page-grow">
<BeamWidthQuestion />
</div>

---
clicks: 3
---

# 磁汇聚的应用——磁控束

<div class="page-grow">
<BeamWidthShaper :step="$clicks" />
</div>

<div class="stack stack-tight" style="gap:.2rem;font-size:.8em">

<div :style="{ opacity: $clicks >= 1 ? 1 : 0 }">宽 <Latex tex="d_1" /> 的平行束在左面两片大叶里全部会聚到 <Latex tex="O" />：叶形弧的半径 = <Latex tex="d_1/2" />，正好是该区的回旋半径。</div>

<div :style="{ opacity: $clicks >= 2 ? 1 : 0 }" class="tip-hint">右面两片小叶把散开的粒子重新变成平行束，宽度变为 <Latex tex="d_2" />；<Latex tex="B_2" /> 越大、<Latex tex="d_2" /> 越小。</div>

<div :style="{ opacity: $clicks >= 3 ? 1 : 0 }"><b>给定 <Latex tex="v" /> 和比荷 <Latex tex="q/m" />，场强还必须配对</b>：<Latex tex="B_1 = \dfrac{2mv}{qd_1}" />、<Latex tex="B_2 = \dfrac{2mv}{qd_2}" />（<Latex tex="\dfrac{B_2}{B_1} = \dfrac{d_1}{d_2}" />）——只把叶形画出来不够。</div>

</div>


---
title: "带电粒子在匀强磁场中的运动"
layout: course-cover
chapter-no: "1.3"
chapter: "第一章 安培力与洛伦兹力"
lesson: 第三课时
subtitle: 带电粒子在磁场中运动的临界问题与多解问题
---

<CoverDecor />

---

<div class="ask text-lg"><b>例 1</b>　一对水平放置的平行金属板，板长 <Latex tex="L" />、间距 <Latex tex="d" />，板间有垂直纸面向外、磁感应强度为 <Latex tex="B" /> 的匀强磁场。一质量为 <Latex tex="m" />、电荷量为 <Latex tex="+q" /> 的粒子从板的左上角沿板方向水平射入，不计重力。求粒子速度 <Latex tex="v" /> 满足什么条件时，粒子不会打在板上？</div>

<div class="page-grow">
<PlatesCritical />
</div>

---
clicks: 3
---

# 例 1：两种临界情况

<div class="page-grow">
<PlatesCritical :step="$clicks" />
</div>

<div class="stack stack-tight" style="gap:.2rem;font-size:.78em">

<div :style="{ opacity: $clicks >= 1 ? 1 : 0 }">① 速度小：临界是轨迹与下板左端相切，<Latex tex="2r=d" /> ⟹ <Latex tex="v<\frac{qBd}{2m}" />。</div>

<div :style="{ opacity: $clicks >= 2 ? 1 : 0 }">② 速度大：临界是轨迹恰好经过下板右端，<Latex tex="L^2+(r-d)^2=r^2" /> ⟹ <Latex tex="v>\frac{qB(L^2+d^2)}{2md}" />。</div>

<div :style="{ opacity: $clicks >= 3 ? 1 : 0 }" class="tip-hint">所以 <Latex tex="v<\frac{qBd}{2m}" /> 或 <Latex tex="v>\frac{qB(L^2+d^2)}{2md}" />——中间的速度一定打在下板上。</div>

</div>

---

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-center gap-7" style="flex:1 1 auto;min-height:0;grid-template-rows:minmax(0,1fr)">

<div class="flex h-full min-h-0 flex-col" style="min-width:0">
<BaffleCritical />
</div>

<div class="ask" style="font-size:.86em"><b>例 2</b>　在 <Latex tex="xOy" /> 平面内，第一、二象限有垂直纸面向里、大小为 <Latex tex="B" /> 的匀强磁场；第二象限内有一块平行于 <Latex tex="x" /> 轴、与 <Latex tex="x" /> 轴相距 <Latex tex="d" /> 的足够长挡板，右端在 <Latex tex="y" /> 轴上。原点 <Latex tex="O" /> 处的粒子源向第一、二象限各方向均匀发射质量 <Latex tex="m" />、电荷量 <Latex tex="+q" /> 的粒子，速度均为 <Latex tex="v = \dfrac{qBd}{m}" />。求挡板上、下表面被粒子打到的坐标范围。</div>

</div>

</div>

---
clicks: 3
---

# 例 2：上表面和下表面

<div class="page-grow">

<div class="grid grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-center gap-7" style="flex:1 1 auto;min-height:0;grid-template-rows:minmax(0,1fr)">

<div class="flex h-full min-h-0 flex-col" style="min-width:0">
<BaffleCritical :step="$clicks" />
</div>

<div class="stack stack-tight" style="gap:.55rem;font-size:.84em">

<div :style="{ opacity: $clicks >= 1 ? 1 : 0 }">① <Latex tex="r=\frac{mv}{qB}=d" />：<Latex tex="\theta=60^\circ" /> 时，轨迹第一次与 <Latex tex="y=d" /> 的交点恰在 <Latex tex="y" /> 轴上，是分界。</div>

<div :style="{ opacity: $clicks >= 2 ? 1 : 0 }">② <Latex tex="\theta>60^\circ" />：第一次交点已在第二象限 ⟹ 打在<b>下表面</b>，<Latex tex="x\in[-d,\,0]" />。</div>

<div :style="{ opacity: $clicks >= 3 ? 1 : 0 }">③ <Latex tex="\theta<60^\circ" />：先越过 <Latex tex="y=d" /> 再从上方落下 ⟹ <b>上表面</b>，<Latex tex="x\in[-\sqrt{3}d,\,-d]" />。</div>

<div :style="{ opacity: $clicks >= 3 ? 1 : 0 }">向第二象限射出的粒子最高点低于 <Latex tex="y=d" />，打不到挡板。</div>

</div>

</div>

</div>


---
layout: base-flex
---

<div class="qp-page">

<div class="split-wide" style="--cols: minmax(0, 1fr) minmax(0, 1.18fr);align-items:center;flex:1 1 auto;min-height:0">

<div class="stack stack-tight" style="gap:.75rem;font-size:.95em">

<div><b>例 3</b>　如图，平面直角坐标系 <Latex tex="xOy" /> 中，第 I 象限内存在沿 <Latex tex="y" /> 轴负方向的匀强电场，场强大小为 <Latex tex="E" />；第 II、III、IV 象限内均存在垂直纸面向外的匀强磁场，磁感应强度大小为 <Latex tex="B" />。一质量为 <Latex tex="m" />、电荷量为 <Latex tex="+q" /> 的粒子（不计重力）从 <Latex tex="y" /> 轴正半轴上的 <Latex tex="P(0, b)" /> 点以水平向右的初速度 <Latex tex="v_0" /> 射入第一象限，经 <Latex tex="x" /> 轴上的 <Latex tex="Q(a, 0)" /> 点进入第四象限。</div>

<div>(1) 求电场强度 <Latex tex="E" /> 的大小；</div>

<div>(2) 粒子在磁场中运动，最后回到 <Latex tex="y" /> 轴正半轴时，速度方向与 <Latex tex="y" /> 轴正半轴的夹角小于 <Latex tex="90^\circ" />，求磁感应强度 <Latex tex="B" /> 的取值范围。</div>

</div>

<div class="qp-fig qp-fig-center">

<QuadrantFieldDeflect />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 3（1）</b>　第一象限内是类平抛</div>

<div v-click="1">水平方向匀速：<Latex tex="v_0 t_1 = a" />，得 <Latex tex="t_1 = \dfrac{a}{v_0}" />；竖直方向初速度为零、受力恒为 <Latex tex="qE" />，于是 <Latex tex="b = \dfrac{1}{2}\cdot\dfrac{qE}{m}\,t_1^2" />。</div>

<div v-click="2">代入 <Latex tex="t_1" /> 解得 <Latex tex="E = \dfrac{2mb v_0^2}{q a^2}" />。</div>

<div v-click="2" class="tip-hint" style="font-size:.9em">类平抛就是“水平跑完 <Latex tex="a" />、竖直落下 <Latex tex="b" />”：水平匀速定时间，竖直匀加速定场强。</div>

</div>

<div class="qp-fig qp-fig-center">

<QuadrantFieldDeflect :step="1" />

</div>

</div>

---
clicks: 3
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 3（2）</b>　到 <Latex tex="Q" /> 点的速度与圆周半径</div>

<div v-click="1">过 <Latex tex="Q" /> 时：<Latex tex="v_x = v_0" />，<Latex tex="v_y = \dfrac{qE}{m}t_1 = \dfrac{2b v_0}{a}" />，故 <Latex tex="v = \dfrac{v_0}{a}\sqrt{a^2+4b^2}" />，<Latex tex="\sin\theta = \dfrac{2b}{\sqrt{a^2+4b^2}}" />。</div>

<div v-click="2">正电荷、<Latex tex="B" /> 垂直纸面向外 ⟹ 洛伦兹力指向速度右侧 ⟹ <b>顺时针</b>圆周运动，<Latex tex="R = \dfrac{mv}{qB}" />，圆心 <Latex tex="C(a - R\sin\theta,\ -R\cos\theta)" />。</div>

<div v-click="3">要能绕到第 II、III 象限再回到 <Latex tex="y" /> 轴，圆与 <Latex tex="x" /> 轴的另一个交点必须落在 <Latex tex="x" /> 轴负半轴：<Latex tex="x_2 = a - 2R\sin\theta < 0" /> ⟹ <Latex tex="R > \dfrac{a}{2\sin\theta}" />，即 <Latex tex="B < \dfrac{4mb v_0}{q a^2}" />。</div>

</div>

<div class="qp-fig qp-fig-center">

<QuadrantFieldDeflect :step="$clicks === 0 ? 1 : 2" />

</div>

</div>

---
clicks: 3
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.6rem;font-size:.92em">

<div><b>例 3（2）</b>　回到 <Latex tex="y" /> 轴时的速度方向</div>

<div v-click="1">回到 <Latex tex="+y" /> 轴处，速度是顺时针轨迹的切线：<b>水平分量向右</b>。要与 <Latex tex="+y" /> 轴夹角小于 <Latex tex="90^\circ" />，竖直分量必须<b>向上</b>，即圆心横坐标 <Latex tex="x_C = a - R\sin\theta > 0" />。</div>

<div v-click="2">于是 <Latex tex="R < \dfrac{a}{\sin\theta}" />，即 <Latex tex="B > \dfrac{2mb v_0}{q a^2}" />。</div>

<div v-click="3" class="tip-hint" style="font-size:.9em">综合两条：<Latex tex="\dfrac{2mb v_0}{q a^2} < B < \dfrac{4mb v_0}{q a^2}" />，即 <Latex tex="\dfrac{E}{v_0} < B < \dfrac{2E}{v_0}" />。两端都取不到：一个回到原点，一个夹角恰为 <Latex tex="90^\circ" />。</div>

</div>

<div class="qp-fig qp-fig-center">

<QuadrantFieldDeflect :step="$clicks === 0 ? 2 : 3" />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div class="split-wide" style="--cols: minmax(0, 1.1fr) minmax(0, 0.9fr);align-items:center;flex:1 1 auto;min-height:0">

<div class="stack stack-tight" style="gap:1.1rem;font-size:.95em">

<div><b class="ex-no">例 4</b>（多选）如图所示，左、右边界分别为 <Latex tex="PP'" />、<Latex tex="QQ'" /> 的匀强磁场的宽度为 <Latex tex="d" />，磁感应强度大小为 <Latex tex="B" />，方向垂直于纸面向里。一个质量为 <Latex tex="m" />、电荷量为 <Latex tex="q" /> 的粒子从 <Latex tex="PP'" /> 边界上的某处沿图示方向以速度 <Latex tex="v_0" /> 垂直于磁场方向射入磁场。欲使粒子不能从边界 <Latex tex="QQ'" /> 射出，粒子入射速度 <Latex tex="v_0" /> 的最大值可能是（　　）</div>

<div class="ex-options">

<div><b>A.</b> <Latex tex="\dfrac{Bqd}{m}" /></div>
<div><b>B.</b> <Latex tex="\dfrac{(2+\sqrt2)Bqd}{m}" /></div>
<div><b>C.</b> <Latex tex="\dfrac{(2-\sqrt2)Bqd}{m}" /></div>
<div><b>D.</b> <Latex tex="\dfrac{\sqrt2qBd}{2m}" /></div>

</div>

</div>

<div class="qp-fig qp-fig-center">

<BoundaryFieldTangency />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.25fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.6rem;font-size:.92em">

<div><b>例 4（一）</b>　若粒子带正电：圆心在 <Latex tex="PP'" /> 左侧</div>

<div v-click="1">速度斜向右上，洛伦兹力指向左上方，轨迹向左上方弯曲；<Latex tex="v_0" /> 越大、半径越大，轨迹向右伸得越远。轨迹恰与 <Latex tex="QQ'" /> 相切时，<Latex tex="v_0" /> 最大。</div>

<div v-click="2">设轨迹半径为 <Latex tex="R_1" />，相切时圆心到 <Latex tex="QQ'" /> 的距离等于半径：<Latex tex="R_1\sin45^\circ + d = R_1" />，得 <Latex tex="R_1 = (2+\sqrt2)d" />。由 <Latex tex="R_1 = \dfrac{mv_0}{qB}" /> 得 <Latex tex="v_0 = \dfrac{(2+\sqrt2)Bqd}{m}" />，对应 B。</div>

</div>

<div class="qp-fig qp-fig-center">

<BoundaryFieldTangency mode="positive" :step="$clicks" />

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.25fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.6rem;font-size:.92em">

<div><b>例 4（二）</b>　若粒子带负电：圆心在 <Latex tex="PP'" /> 右侧</div>

<div v-click="1">洛伦兹力指向右下方，轨迹向右下方弯曲，圆心 <Latex tex="O'" /> 落在磁场内。同样是轨迹右端与 <Latex tex="QQ'" /> 相切时 <Latex tex="v_0" /> 最大。</div>

<div v-click="2">设半径为 <Latex tex="R_2" />，相切时仍有 <Latex tex="R_2 + R_2\cos45^\circ = d" />，得 <Latex tex="R_2 = (2-\sqrt2)d" />，故 <Latex tex="v_0 = \dfrac{(2-\sqrt2)Bqd}{m}" />，对应 C。答案选 <b class="text-accent">BC</b>。</div>

</div>

<div class="qp-fig qp-fig-center">

<BoundaryFieldTangency mode="negative" :step="$clicks" />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div class="split-wide" style="--cols: minmax(0, 1.18fr) minmax(0, 0.82fr);align-items:center;flex:1 1 auto;min-height:0">

<div class="stack stack-tight" style="gap:1.1rem;font-size:.92em">

<div><b class="ex-no">例 5</b>　如图所示，在 <Latex tex="xOy" /> 平面的第 I、IV 象限内有一圆心为 <Latex tex="O" />、半径为 <Latex tex="R" /> 的半圆形匀强磁场（边界无磁场），线状粒子源从 <Latex tex="y" /> 轴左侧平行于 <Latex tex="x" /> 轴正方向不断射出质量为 <Latex tex="m" />、电荷量为 <Latex tex="q" />、速度大小为 <Latex tex="v_0" /> 的带正电的粒子。磁场的磁感应强度大小为 <Latex tex="\dfrac{mv_0}{2qR}" />、方向垂直于平面 <Latex tex="xOy" /> 向里。不考虑粒子间的相互作用，不计粒子受到的重力。所有从不同位置进入磁场的粒子中，在磁场中运动的时间最长为（　　）</div>

<div class="ex-options">

<div><b>A.</b> <Latex tex="\dfrac{\pi R}{6v_0}" /></div>
<div><b>B.</b> <Latex tex="\dfrac{\pi R}{4v_0}" /></div>
<div><b>C.</b> <Latex tex="\dfrac{\pi R}{3v_0}" /></div>
<div><b>D.</b> <Latex tex="\dfrac{\pi R}{2v_0}" /></div>

</div>

</div>

<div class="qp-fig qp-fig-center">

<SemicircleFieldTime />

</div>

</div>

</div>

---
clicks: 3
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1.05fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 5</b>　圆心角越大，运动时间越长</div>

<div v-click="1">由 <Latex tex="qv_0B = m\dfrac{v_0^2}{r}" /> 和 <Latex tex="B = \dfrac{mv_0}{2qR}" /> 得 <Latex tex="r = 2R" />。周期 <Latex tex="T = \dfrac{2\pi r}{v_0}" /> 与速度无关，运动时间只由轨迹对应的圆心角 <Latex tex="\alpha" /> 决定：<Latex tex="t = \dfrac{\alpha}{2\pi}T" />。</div>

<div v-click="2">入射速度水平，轨迹圆心 <Latex tex="O'" /> 必在 <Latex tex="y" /> 轴上。设出射点的横坐标为 <Latex tex="x_E" />，则 <Latex tex="\sin\alpha = \dfrac{x_E}{r}" />；出射点在半径为 <Latex tex="R" /> 的边界圆上，<Latex tex="x_E \leqslant R" />，故 <Latex tex="\sin\alpha \leqslant \dfrac{R}{2R} = \dfrac12" />。</div>

<div v-click="3">等号在出射点落在 <Latex tex="x" /> 轴上时取到：<Latex tex="\alpha_{\max} = \dfrac{\pi}{6}" />，于是 <Latex tex="t_{\max} = \dfrac{T}{12} = \dfrac{\pi R}{3v_0}" />，选 C。</div>

</div>

<div class="qp-fig qp-fig-center">

<SemicircleFieldTime :step="$clicks" />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div class="split-wide" style="--cols: minmax(0, 1.08fr) minmax(0, 0.92fr);align-items:center;flex:1 1 auto;min-height:0">

<div class="stack stack-tight" style="gap:1.1rem;font-size:.95em">

<div><b class="ex-no">例 6</b>　如图所示，以直角三角形 <Latex tex="AOC" /> 为边界的匀强磁场区域中，磁感应强度为 <Latex tex="B" />，<Latex tex="CO = 2L" />，<Latex tex="AO = L" />。在 <Latex tex="O" /> 点放置一个粒子源，同时向磁场内各个方向均匀发射某种带正电的粒子（不计重力和粒子间的相互作用），粒子的比荷为 <Latex tex="\dfrac{q}{m}" />，发射速度大小都为 <Latex tex="v_0" />。</div>

<div>(1) 若 <Latex tex="v_0 = \dfrac{2qBL}{m}" />，沿 <Latex tex="OA" /> 方向射入的带电粒子经磁场偏转后从 <Latex tex="D" /> 点射出 <Latex tex="AC" /> 边界，求 <Latex tex="AD" /> 的长度；</div>

<div>(2) 若带电粒子能够经过 <Latex tex="C" /> 点，求 <Latex tex="v_0" /> 的取值范围。</div>

</div>

<div class="qp-fig qp-fig-center">

<TriangleFieldPass />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.6rem;font-size:.92em">

<div><b>例 6（1）</b>　沿 <Latex tex="OA" /> 射入：圆心恰是 <Latex tex="C" /></div>

<div v-click="1"><Latex tex="v_0 = \dfrac{2qBL}{m}" /> 时，<Latex tex="r = \dfrac{mv_0}{qB} = 2L" />。沿 <Latex tex="OA" /> 射入时洛伦兹力指向 <Latex tex="CO" /> 方向，圆心在 <Latex tex="CO" /> 上；而 <Latex tex="CO = 2L = r" />，所以 <Latex tex="C" /> 就是轨迹圆心。</div>

<div v-click="2"><Latex tex="CD" /> 为半径，<Latex tex="CD = 2L" />；又 <Latex tex="AC = \sqrt{AO^2 + CO^2} = \sqrt5 L" />，故 <Latex tex="AD = AC - CD = (\sqrt5 - 2)L" />。</div>

</div>

<div class="qp-fig qp-fig-center">

<TriangleFieldPass mode="part1" :step="$clicks" />

</div>

</div>

---
clicks: 3
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.18fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.5rem;font-size:.92em">

<div><b>例 6（2）</b>　要经过 <Latex tex="C" />：轨迹与 <Latex tex="AC" /> 相切于 <Latex tex="C" /></div>

<div v-click="1">轨迹要同时过 <Latex tex="O" />、<Latex tex="C" />，又不能先穿出 <Latex tex="AC" />。临界情形：轨迹与 <Latex tex="AC" /> 相切于 <Latex tex="C" />，粒子恰好从 <Latex tex="C" /> 射出。</div>

<div v-click="2">圆心 <Latex tex="X" /> 在 <Latex tex="OC" /> 的中垂线上，且 <Latex tex="CX \perp AC" />。设 <Latex tex="M" /> 为 <Latex tex="OC" /> 中点，<Latex tex="CM = L" />，则 <Latex tex="\angle XCM = 90^\circ - \angle C" />，在 Rt <Latex tex="\triangle XMC" /> 中 <Latex tex="\sin\angle C = \dfrac{CM}{CX} = \dfrac{L}{r}" />。</div>

<div v-click="3">而 <Latex tex="\sin\angle C = \dfrac{AO}{AC} = \dfrac{1}{\sqrt5}" />，得 <Latex tex="r = \sqrt5 L" />，<Latex tex="v_0 = \dfrac{\sqrt5 qBL}{m}" />。半径再大，轨迹更平缓、仍能到 <Latex tex="C" />，故 <Latex tex="v_0 \geqslant \dfrac{\sqrt5 qBL}{m}" />。</div>

</div>

<div class="qp-fig qp-fig-center">

<TriangleFieldPass mode="part2" :step="$clicks" />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div class="split-wide" style="--cols: minmax(0, 1.16fr) minmax(0, 0.84fr);align-items:center;flex:1 1 auto;min-height:0">

<div class="stack stack-tight" style="gap:1.1rem;font-size:.92em">

<div><b class="ex-no">例 7</b>　如图所示，在水平面内存在半径为 <Latex tex="2R" /> 和半径为 <Latex tex="R" /> 的两个同心圆，半径为 <Latex tex="R" /> 的小圆和半径为 <Latex tex="2R" /> 的大圆之间形成一环形区域。小圆和环形区域内分别存在垂直于水平面、方向相反的匀强磁场，小圆内匀强磁场的磁感应强度大小为 <Latex tex="B" />。位于圆心处的粒子源 <Latex tex="S" /> 沿水平面向各个方向发射速率为 <Latex tex="\dfrac{qBR}{m}" /> 的带正电的粒子，粒子的电荷量为 <Latex tex="q" />、质量为 <Latex tex="m" />。为了将所有粒子束缚在半径为 <Latex tex="2R" /> 的圆内，环形区域的磁感应强度大小至少为（　　）</div>

<div class="ex-options">

<div><b>A.</b> <Latex tex="B" /></div>
<div><b>B.</b> <Latex tex="\dfrac45B" /></div>
<div><b>C.</b> <Latex tex="\dfrac53B" /></div>
<div><b>D.</b> <Latex tex="\dfrac43B" /></div>

</div>

</div>

<div class="qp-fig qp-fig-center">

<ConcentricFieldConfine />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 0.95fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.6rem;font-size:.92em">

<div><b>例 7（一）</b>　小圆内：出射方向与半径成 <Latex tex="30^\circ" /></div>

<div v-click="1">小圆内轨迹半径 <Latex tex="r_0 = \dfrac{mv}{qB} = R" />。轨迹圆过 <Latex tex="S" />，与边界圆交于出射点 <Latex tex="A" />。</div>

<div v-click="2">设轨迹圆心为 <Latex tex="S_1" />，则 <Latex tex="SS_1 = S_1A = SA = R" />，<Latex tex="\triangle SS_1A" /> 是等边三角形，<Latex tex="\angle S_1AS = 60^\circ" />。出射速度垂直于 <Latex tex="S_1A" />，故与半径 <Latex tex="SA" /> 成 <Latex tex="30^\circ" />：所有粒子都如此。</div>

</div>

<div class="qp-fig qp-fig-center">

<ConcentricFieldConfine mode="inner" :step="$clicks" />

</div>

</div>

---
clicks: 3
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.18fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.5rem;font-size:.92em">

<div><b>例 7（二）</b>　环形区域内：轨迹圆恰与大圆相切</div>

<div v-click="1">环形区域内磁场反向，轨迹反向弯曲、向外凸出。所有粒子进入环形区域时都与半径成 <Latex tex="30^\circ" />，各条轨迹只是彼此旋转的复制，所以"轨迹圆与大圆相切"就是最强的约束。</div>

<div v-click="2">设环内轨迹半径为 <Latex tex="r" />、圆心为 <Latex tex="O_2" />。相切时 <Latex tex="OO_2 = 2R - r" />；在 <Latex tex="\triangle OAO_2" /> 中，<Latex tex="OA = R" />，<Latex tex="AO_2 = r" />，<Latex tex="\angle OAO_2 = 90^\circ + 30^\circ = 120^\circ" />。</div>

<div v-click="3">由余弦定理 <Latex tex="(2R - r)^2 = R^2 + r^2 - 2Rr\cos120^\circ" />，得 <Latex tex="3R^2 = 5Rr" />，即 <Latex tex="r = \dfrac{3R}{5}" />。由 <Latex tex="r = \dfrac{mv}{qB'}" /> 得 <Latex tex="B' = \dfrac{5mv}{3qR} = \dfrac53 B" />，选 C。</div>

</div>

<div class="qp-fig qp-fig-center">

<ConcentricFieldConfine mode="annulus" :step="$clicks" />

</div>

</div>

---
layout: base-flex
---

<div class="qp-page">

<div><b class="ex-no">例 8</b>（多选）如图所示，匀强磁场的磁感应强度大小为 <Latex tex="B" />，方向垂直于 <Latex tex="xOy" /> 平面向外。某时刻一个质子从点 <Latex tex="(L_0, 0)" /> 处沿 <Latex tex="y" /> 轴负方向进入磁场；一个 <Latex tex="\alpha" /> 粒子同时从点 <Latex tex="(-L_0, 0)" /> 进入磁场，速度方向在 <Latex tex="xOy" /> 平面内。设质子的质量为 <Latex tex="m" />、电荷量为 <Latex tex="e" />，不计质子和 <Latex tex="\alpha" /> 粒子的重力以及它们之间的相互作用。若 <Latex tex="\alpha" /> 粒子第一次到达原点时恰能与质子相遇，已知质子和 <Latex tex="\alpha" /> 粒子都带正电，且 <Latex tex="\alpha" /> 粒子的质量是质子质量的 4 倍、<Latex tex="\alpha" /> 粒子带的电荷量是质子的 2 倍，则（　　）</div>

<div class="half-grid items-center">

<div class="ex-options" style="grid-template-columns:1fr">

<div><b>A.</b> 质子的速度大小为 <Latex tex="\dfrac{2eBL_0}{m}" /></div>
<div><b>B.</b> 质子的速度大小为 <Latex tex="\dfrac{eBL_0}{2m}" /></div>
<div><b>C.</b> 两粒子相遇时，<Latex tex="\alpha" /> 粒子运动的时间可能是 <Latex tex="\dfrac{3\pi m}{eB}" /></div>
<div><b>D.</b> 两粒子相遇时，<Latex tex="\alpha" /> 粒子运动的时间可能是 <Latex tex="\dfrac{5\pi m}{2eB}" /></div>

</div>

<div class="divider-l qp-fig">

<DualParticleMeet />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 8（一）</b>　质子过原点：半径只能是 <Latex tex="L_0/2" /></div>

<div v-click="1">质子带正电、<Latex tex="B" /> 垂直纸面向外 ⟹ 沿<b>顺时针</b>做圆周运动，圆心在 <Latex tex="(L_0 - r_p,\ 0)" />。要与 <Latex tex="\alpha" /> 粒子在原点相遇，原点必须在质子轨迹上：<Latex tex="|L_0 - r_p| = r_p" />，得 <Latex tex="r_p = \dfrac{L_0}{2}" />。</div>

<div v-click="2">由 <Latex tex="r_p = \dfrac{mv_p}{eB}" /> 得 <Latex tex="v_p = \dfrac{eBL_0}{2m}" />，B 对、A 错。质子每转一圈经过原点一次，时刻为 <Latex tex="t_p = (2n+1)\dfrac{\pi m}{eB}" />（<Latex tex="n = 0, 1, 2, \cdots" />）。</div>

</div>

<div class="qp-fig qp-fig-center">

<DualParticleMeet mode="proton" :step="$clicks" />

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 8（二）</b>　<Latex tex="\alpha" /> 粒子：两条镜像路径</div>

<div v-click="1"><Latex tex="\alpha" /> 粒子带正电、<Latex tex="B" /> 向外 ⟹ 也顺时针转；从 <Latex tex="(-L_0, 0)" /> 出发又经过原点的圆有两个（圆心在弦 <Latex tex="(-L_0,0)O" /> 的中垂线两侧），对应「先向右上」和「先向左上」两种入射方向。</div>

<div v-click="2">设轨迹圆心角为 <Latex tex="\theta" />、半径为 <Latex tex="r_\alpha" />，则弦长 <Latex tex="L_0 = 2r_\alpha\sin\dfrac{\theta}{2}" />。两条路径的圆心角一个小于 <Latex tex="\pi" />、一个大于 <Latex tex="\pi" />；具体数值由「与质子相遇」的时间条件定。</div>

</div>

<div class="qp-fig qp-fig-center">

<DualParticleMeet mode="alpha" :step="$clicks" />

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 8（三）</b>　用「同时到达」定出 <Latex tex="\theta" /> 与 <Latex tex="r_\alpha" /></div>

<div v-click="1"><Latex tex="\alpha" /> 粒子的周期 <Latex tex="T_\alpha = \dfrac{2\pi\cdot 4m}{2eB} = \dfrac{4\pi m}{eB}" />，运动时间 <Latex tex="t_\alpha = \dfrac{\theta}{2\pi}T_\alpha = \dfrac{2\theta m}{eB}" />。相遇要求 <Latex tex="t_\alpha = t_p" />，即 <Latex tex="2\theta = (2n+1)\pi" />；又 <Latex tex="0 < \theta < 2\pi" />，故 <Latex tex="\theta = \dfrac{\pi}{2}" /> 或 <Latex tex="\dfrac{3\pi}{2}" />。</div>

<div v-click="2">代回弦长关系得 <Latex tex="r_\alpha = \dfrac{L_0}{2\sin(\theta/2)} = \dfrac{L_0}{\sqrt2}" />；于是 <Latex tex="t_\alpha = \dfrac{\pi m}{eB}" /> 或 <Latex tex="\dfrac{3\pi m}{eB}" />（后者对应质子第二次经过原点）。所以 C 对、D 错，答案选 <b class="text-accent">BC</b>。</div>

</div>

<div class="qp-fig qp-fig-center">

<DualParticleMeet mode="alpha" :step="$clicks + 2" />

</div>

</div>

---

<div class="qp-page">

<div class="split-wide" style="--cols: minmax(0, 0.98fr) minmax(0, 1.02fr);align-items:center;flex:1 1 auto;min-height:0">

<div class="stack stack-tight" style="gap:1rem;font-size:.94em">

<div><b class="ex-no">例 9</b>　如图所示，空间存在垂直纸面向外、磁感应强度大小为 <Latex tex="B" /> 的匀强磁场。粒子源 <Latex tex="O" /> 可沿纸面向各个方向以相同的速率发射质量为 <Latex tex="m" />、带电荷量为 <Latex tex="q" /> 的正粒子。一薄光屏与纸面的交线为 <Latex tex="PQ" />，<Latex tex="OQ=L" />，<Latex tex="PQ=2L" />，<Latex tex="OQ\perp PQ" />。要使 <Latex tex="PQ" /> 左、右两侧所有点均能被粒子打中，求粒子的速率 <Latex tex="v" /> 的范围。</div>

</div>

<div class="qp-fig qp-fig-center">

<ScreenBothSides />

</div>

</div>

</div>

---
clicks: 2
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.55rem;font-size:.92em">

<div><b>例 9（一）</b>　左侧（朝向 <Latex tex="O" /> 的一面）</div>

<div v-click="1">速率不变，各方向射出的轨迹都是半径 <Latex tex="R" />、过 <Latex tex="O" /> 的圆。这些圆合起来，正好是<b>以 <Latex tex="O" /> 为圆心、半径 <Latex tex="2R" /> 的圆</b>——只要整条 <Latex tex="PQ" /> 都落在这个圆里，这一面上就没有一点打不到。</div>

<div v-click="2">屏上离 <Latex tex="O" /> 最远的是 <Latex tex="P" />：<Latex tex="OP=\sqrt{L^2+(2L)^2}=\sqrt{5}L" />。左侧全部被打中，就要求 <Latex tex="2R\ge OP" />，即 <Latex tex="v\ge\frac{\sqrt{5}qBL}{2m}" />（条件 ①）。</div>

</div>

<div class="qp-fig qp-fig-center">

<ScreenBothSides mode="left" :step="$clicks" />

</div>

</div>

---
clicks: 4
---

<div class="split-wide qp-solve" style="--cols: minmax(0, 1fr) minmax(0, 1.2fr);--hint-pad-y:.5rem">

<div class="stack stack-tight" style="gap:.45rem;font-size:.9em">

<div><b>例 9（二）</b>　右侧（背面）：必须绕过 <Latex tex="P" /> 端</div>

<div v-click="1">背面被屏挡住，粒子只能从 <Latex tex="P" />、<Latex tex="Q" /> 的外侧绕过去再打回来。每个点都要能打到，最难的仍是离 <Latex tex="O" /> 最远的 <Latex tex="P" />：极限是轨迹<b>与屏相切于 <Latex tex="P" /></b>，圆心 <Latex tex="C" /> 在过 <Latex tex="P" /> 的屏垂线上，<Latex tex="CP=CO=R" />。</div>

<div v-click="2"><Latex tex="C" /> 与 <Latex tex="P" /> 等高，所以水平距离为 <Latex tex="R-L" />、竖直距离为 <Latex tex="2L" />：<Latex tex="(R-L)^2+(2L)^2=R^2" />。</div>

<div v-click="3">解得 <Latex tex="R=\frac{5L}{2}" />，即 <Latex tex="v\ge\frac{5qBL}{2m}" />（条件 ②）。</div>

<div v-click="4" class="tip-hint">①、② 要同时满足，取更强的：<Latex tex="v\ge\frac{5qBL}{2m}" />。速度越大两侧都越容易打中，没有上限。</div>

</div>

<div class="qp-fig qp-fig-center">

<ScreenBothSides mode="right" :step="$clicks" />

</div>

</div>
