---
theme: default
title: "运动学综合应用"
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
chapter: 第二章 匀变速直线运动的研究
lesson: 习题课
---

<CoverDecorationSvg />

---
clicks: 0
---

# 相遇追及问题

<div class="page-grow">
<div class="half-grid">
<div class="stack-tight">
<div>平直公路上，乙车在甲车正前方 <Latex tex="d" /> 处。某时刻甲车以初速度 <Latex tex="v_0" />、加速度 <Latex tex="a_1" /> 向右做匀变速直线运动；同时乙车由静止开始以加速度 <Latex tex="a_2" /> 向右做匀加速直线运动。</div>

<div class="step-item"><b class="text-accent-2">?</b><span class="min-w-0 break-words">运动过程中两车可能相遇 0 次、1 次、2 次——分别对应 <Latex tex="a_1" /> 的什么条件？</span></div>
</div>

<div class="figure mx-auto" style="max-width: 340px">
<TwoCarsMeetingSvg />
</div>
</div>
</div>

---
clicks: 4
---

# 位移相等就是一个二次方程

<div class="page-grow">
<div class="ask">"相遇"用位移写出来是什么方程？什么时候"解不出来"，什么时候"解出两个"？</div>

<div class="step-item" v-click="1"><b class="text-accent">①</b><span class="min-w-0 break-words">位移相等：<Latex tex="v_0t + \tfrac{1}{2}a_1t^2 = d + \tfrac{1}{2}a_2t^2" /></span></div>

<div class="step-item" v-click="2"><b class="text-accent">②</b><span class="min-w-0 break-words">整理成关于 <Latex tex="t" /> 的一元二次方程：<Latex tex="\tfrac{1}{2}(a_2 - a_1)t^2 - v_0t + d = 0" /></span></div>

<div class="step-item" v-click="3"><b class="text-accent">③</b><span class="min-w-0 break-words">判别式 <Latex tex="\Delta = v_0^2 - 2(a_2 - a_1)d" /></span></div>

<div class="tip-hint" v-click="4">判别式只看"有几个根"，还要看"根是不是正的"——只有 <Latex tex="t>0" /> 的根才真的追上过。</div>
</div>

---
clicks: 4
---

# 三种情况

<div class="page-grow">
<div class="ask">把 <Latex tex="\Delta" /> 与两根的正负讨论完，得到三条判据——先自己写写看。</div>

<div class="step-item" v-click="1"><b class="text-accent">2 次</b><span class="min-w-0 break-words"><Latex tex="\Delta > 0" /> 且两根都为正 ⇔ <Latex tex="a_2 - \dfrac{v_0^2}{2d} < a_1 < a_2" />（追上一次、再被反超一次）</span></div>

<div class="step-item" v-click="2"><b class="text-accent">1 次</b><span class="min-w-0 break-words"><Latex tex="a_1 \ge a_2" />（方程退化为一次，只有一个正根）或 <Latex tex="a_1 = a_2 - \dfrac{v_0^2}{2d}" />（判别式为 0，恰好相切）</span></div>

<div class="step-item" v-click="3"><b class="text-accent">0 次</b><span class="min-w-0 break-words"><Latex tex="a_1 < a_2 - \dfrac{v_0^2}{2d}" />（<Latex tex="\Delta < 0" />，还没追上就被重新拉开）</span></div>

<div class="tip-hint" v-click="4">分界线只有两条：相切线 <Latex tex="a_1 = a_2 - \dfrac{v_0^2}{2d}" /> 与退化线 <Latex tex="a_1 = a_2" />。</div>
</div>

---
clicks: 0
title: '调甲的加速度，数交点'
---

<!-- CoordAxes 的曲线组带 SVG clip-path（曲线被裁在坐标区里），但它外层 svg 是 overflow:visible，
     且曲线采样值超出纵轴范围 ⇒ 路径包围盒比图形本身高、向上探出画布 10.1px（屏幕上并没有画出来，见报告截图）。
     给页面容器一个显式裁剪，让「可见区域」与浏览器真正绘制出来的范围一致。 -->
<div class="page-grow" style="overflow: hidden">
<MeetCountModel />
</div>

---
---

# 三车同时刹车

<div class="page-grow">
<div>在同一直线的平直车道上，甲、乙、丙三车依次同向行驶（<b>丙在最前、乙在中间、甲在最后</b>），相邻两车的间距均为 <Latex tex="d = 5\ \text{m}" />。某时刻三车的速度分别为 <Latex tex="v_\text{丙} = 6\ \text{m/s}" />（最前）、<Latex tex="v_\text{乙} = 8\ \text{m/s}" />（中间）、<Latex tex="v_\text{甲} = 9\ \text{m/s}" />（最后）。此时甲车以 <Latex tex="a_\text{甲} = 1\ \text{m/s}^2" /> 制动；为避免追尾，乙、丙两车同时开始制动，且汽车停止后不会倒车。</div>

<div class="step-item"><b class="text-accent-2">?</b><span class="min-w-0 break-words">求乙车、丙车制动加速度大小<b>应该满足的条件</b>——"恰好不追尾"的两条界线各在哪里？</span></div>
</div>

---

<div class="page-grow">
<div class="ask">乙、丙各刹多狠，车距才能始终为正？</div>

<BrakeAvoidModel />
</div>

---
clicks: 4
---

# 刹车的易错点

<div class="page-grow">
<div class="ask">套公式解出"两车相遇"的时刻，这个时刻一定有意义吗？</div>

<div class="stack-tight">
<div v-click="1"><mdi-alert-circle-outline class="text-xl bad-line inline-block align-middle mr-1" /><b class="bad-line">易错点</b> 匀减速公式只在"还没停下"的这段时间成立；车停下后停在原地，不会反向加速。把解出的 <Latex tex="t" /> 代回去得到<b>负速度</b>，说明公式被用过了头。</div>

<div v-click="2"><mdi-calculator-variant-outline class="text-xl text-accent inline-block align-middle mr-1" /><b class="text-accent">本题</b> 照"速度相等时恰好接触"算甲–乙的临界：<Latex tex="a_\text{乙} = 1 - \dfrac{1^2}{2 \times 5} = 0.9\ \text{m/s}^2" />，对应的接触时刻是 <Latex tex="t = \dfrac{\Delta v}{\Delta a} = \dfrac{1}{0.1} = 10.0\ \text{s}" />——可甲车 <Latex tex="9.0\ \text{s}" /> 就停了（代回去 <Latex tex="v_\text{甲} = -1.0\ \text{m/s}" />），这是个假解。</div>

<div v-click="3"><mdi-check-decagram class="text-xl ok-line inline-block align-middle mr-1" /><b class="ok-line">正确做法</b> 先算每辆车的刹停时间 <Latex tex="t_\text{停} = v_0/a" />；解出的 <Latex tex="t > t_\text{停}" /> 就改用<b>停下来的位置</b>判断：甲停在 <Latex tex="x = \dfrac{9^2}{2 \times 1} = 40.5\ \text{m}" />，乙必须停在它后面 ⇒ <Latex tex="5 + \dfrac{8^2}{2a_\text{乙}} \ge 40.5" /> ⇒ <Latex tex="a_\text{乙} \le \dfrac{32}{35.5} \approx 0.901\ \text{m/s}^2" />（与 0.9 只差一点，但意义完全不同）。</div>
</div>

<div class="important-hint" v-click="4">刹车问题的第一句话永远是：这段时间里，它停了吗？</div>
</div>

---
clicks: 5
---

# 乙、丙的制动：两条界线

<div class="page-grow">
<div class="step-item" v-click="1"><b class="text-accent">①</b><span class="min-w-0 break-words">乙不能追尾丙：乙要比丙多刹 <Latex tex="\dfrac{(8-6)^2}{2 \times 5} = 0.4\ \text{m/s}^2" /> ⇒ <Latex tex="a_\text{乙} \ge a_\text{丙} + 0.4" />（<b>下限</b>）。</span></div>

<div class="step-item" v-click="2"><b class="text-accent">②</b><span class="min-w-0 break-words">甲也不能追尾乙：甲要比乙多刹 <Latex tex="\dfrac{(9-8)^2}{2 \times 5} = 0.1\ \text{m/s}^2" />，而甲给定 1 ⇒ <Latex tex="a_\text{乙} \le 1 - 0.1 = 0.9\ \text{m/s}^2" />（<b>上限</b>）。</span></div>

<div class="step-item" v-click="3"><b class="text-accent">③</b><span class="min-w-0 break-words">两条合起来：<Latex tex="a_\text{丙} + 0.4 \le a_\text{乙} \le 0.9" />，于是 <Latex tex="a_\text{丙} \le 0.5\ \text{m/s}^2" />。</span></div>

<div class="step-item" v-click="4"><b class="text-accent">④</b><span class="min-w-0 break-words">最小值：最前的丙可以不制动（<Latex tex="a_\text{丙} = 0" />），此时乙最少 <Latex tex="0.4\ \text{m/s}^2" />；最大值（恰好不撞）：乙 <Latex tex="0.9" />、丙 <Latex tex="0.5\ \text{m/s}^2" />。</span></div>

<div class="tip-hint" v-click="5">后车必须比前车<b>多刹</b> <Latex tex="\dfrac{(\Delta v)^2}{2d}" />——但多刹也有上限：<b>两头都是界线</b>。</div>
</div>

---
clicks: 1
---

# 四道题的要点

<div class="page-grow">
<div class="stack-tight">
<div class="step-item"><mdi-format-vertical-align-center class="text-xl text-accent" /><span class="min-w-0 break-words"><b>长杆穿筒</b>：两者加速度相同 ⇒ 换到杆上，筒以 <Latex tex="v_0" /> 匀速上升，<Latex tex="X = v_0t" /> 一步出结果。</span></div>

<div class="step-item"><mdi-arrow-up-bold-outline class="text-xl text-accent" /><span class="min-w-0 break-words"><b>先后上抛</b>：相遇必须发生在两球都还在空中的时候——两端正是"在地面相逢"和"B 的最高点"。</span></div>

<div class="step-item"><mdi-swap-horizontal class="text-xl text-accent" /><span class="min-w-0 break-words"><b>追及相遇</b>：位移相等写成一元二次方程，判别式数交点，再检查根是不是正的（<Latex tex="t > 0" />）。</span></div>

<div class="step-item"><mdi-car-multiple class="text-xl text-accent" /><span class="min-w-0 break-words"><b>三车避碰</b>：速度相等是临界；但匀减速公式只到停下为止——先问一句"它停了吗"。</span></div>
</div>

<div class="tip-hint" v-click="1">解这四道题都要做两件事：<b>看清相对运动</b>，<b>写对临界条件</b>。</div>
</div>


---
---

# 长杆穿筒

<div class="page-grow">
<div class="half-grid">
<div class="stack-tight">
<div>一根长 <Latex tex="L" /> 的竖直长直杆悬挂在空中，其下端到一个两端开口的薄壁圆筒上端的高度为 <Latex tex="H" />，筒身长 <Latex tex="l" />。重力加速度为 <Latex tex="g" />，不计空气阻力。</div>

<div class="step-item"><b class="text-accent-2">①</b><span class="min-w-0 break-words">圆筒固定不动，长杆由静止释放做自由落体——直杆完全穿过圆筒要经历多少时间？</span></div>

<div class="step-item"><b class="text-accent-2">②</b><span class="min-w-0 break-words">释放长杆的同时，圆筒以初速度 <Latex tex="v_0" /> 竖直向上抛出——从开始释放到直杆完全穿出圆筒要经历多少时间？</span></div>
</div>

<div class="figure mx-auto" style="max-width: 262px">
<RodThroughCylinderSvg />
</div>
</div>
</div>

---
clicks: 3
---

# 筒不动：两个时刻

<div class="page-grow">
<div class="ask">杆"完全穿过"筒——这件事从哪一刻开始、到哪一刻结束？起止各对应杆的哪一端？</div>

<div class="step-item" v-click="1"><b class="text-accent">①</b><span class="min-w-0 break-words">开始进入：杆的<b>下端</b>到达筒的上端，这段位移是 <Latex tex="H" /> ⇒ <Latex tex="t_1 = \sqrt{\dfrac{2H}{g}}" /></span></div>

<div class="step-item" v-click="2"><b class="text-accent">②</b><span class="min-w-0 break-words">完全穿出：杆的<b>上端</b>离开筒的<b>下端</b>，杆的位移是 <Latex tex="H + L + l" /> ⇒ <Latex tex="t_2 = \sqrt{\dfrac{2(H+L+l)}{g}}" /></span></div>

<div class="step-item" v-click="3"><b class="text-accent">③</b><span class="min-w-0 break-words">穿筒时间 <Latex tex="\Delta t = t_2 - t_1 = \sqrt{\dfrac{2(H+L+l)}{g}} - \sqrt{\dfrac{2H}{g}}" /></span></div>

</div>

---
title: '筒也上抛'
---

<div class="page-grow">
<div class="ask">杆下落、筒上升，相对位移 <Latex tex="X" /> 由什么决定？</div>

<LongRodCylinder />
</div>

---
title: '换到杆上'
---

<div class="page-grow">
<div class="ask">在杆"看来"，筒在做什么运动？换成这个参考系，"完全穿出"要多久？</div>

<LongRodCylinder initial-mode="rod" />
</div>

---
clicks: 2
---

# 两种解法对照

<div class="page-grow">
<div class="half-grid">
<div class="stack-tight">
<div class="mini-title"><mdi-earth /> 地面系：各算各的</div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words">杆下落 <Latex tex="h_1 = \tfrac{1}{2}gt^2" /></span></div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words">筒上升 <Latex tex="h_2 = v_0t - \tfrac{1}{2}gt^2" /></span></div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words">穿出条件 <Latex tex="h_1 + h_2 = H+L+l" /></span></div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words">代入后 <Latex tex="t^2" /> 项全部消掉</span></div>
</div>

<div class="stack-tight divider-l">
<div class="mini-title"><mdi-swap-horizontal /> 杆系：一步</div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words">两物体加速度相同，相对加速度为 <Latex tex="0" /></span></div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words">筒相对杆以 <Latex tex="v_0" /> 匀速上升</span></div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words"><Latex tex="X = v_0t = H+L+l" /></span></div>

<div class="step-item"><b class="text-accent">·</b><span class="min-w-0 break-words"><Latex tex="t = \dfrac{H+L+l}{v_0}" /></span></div>
</div>
</div>

<div class="step-item" v-click="1"><mdi-alert-circle-outline class="text-xl text-accent" /><span class="min-w-0 break-words">成立条件：筒不能落回抛出点以下，<Latex tex="t \le \dfrac{2v_0}{g}" />，即 <Latex tex="v_0 \ge \sqrt{\dfrac{g(H+L+l)}{2}}" />。</span></div>

<div class="tip-hint" v-click="2">加速度相同的两个物体，相对运动<b>一定是匀速的</b>——这就是换参考系能省力的原因；但要检查筒在这段时间里有没有落回桌面。</div>
</div>

---
---

# 先后上抛：两球能在空中相遇吗

<div class="page-grow">
<div>在同一竖直线上，A 球先以 <Latex tex="2v_0" /> 的初速度竖直向上抛出；间隔 <Latex tex="\Delta t" /> 后，B 球以 <Latex tex="v_0" /> 的初速度也从同一点竖直向上抛出。不计空气阻力，重力加速度为 <Latex tex="g" />。</div>

<div class="step-item"><b class="text-accent-2">①</b><span class="min-w-0 break-words">要使两球能在<b>空中相遇</b>，抛出时间间隔 <Latex tex="\Delta t" /> 的取值范围是什么？</span></div>

<div class="step-item"><b class="text-accent-2">②</b><span class="min-w-0 break-words">若要求两球<b>在 B 下降的过程中相遇</b>，<Latex tex="\Delta t" /> 满足什么条件？最大时间间隔 <Latex tex="t_{\max}" /> 是多少？</span></div>
</div>

---
clicks: 1
---

<div class="page-grow">
<div class="ask">问①：<Latex tex="\Delta t" /> 小到多少就再也追不上？大到多少就错过？</div>

<AirMeetModel :initial-dt="2" />

<div class="info-hint" v-click="1">两个界就是两球各自落地的时刻（A 飞 <Latex tex="4v_0/g" />、B 飞 <Latex tex="2v_0/g" />）：<Latex tex="\dfrac{2v_0}{g} < \Delta t < \dfrac{4v_0}{g}" />。</div>
</div>

---
clicks: 1
---

<div class="page-grow" style="--page-gap:.5rem;--hint-pad-y:.5rem">
<div class="ask">问②：相遇点落在 B 的哪一段才算"B 正在下降"？<Latex tex="\Delta t" /> 最大能到多少？</div>

<AirMeetModel :initial-dt="2.73" />

<div class="info-hint" v-click="1">相遇点恰好落在 B 的最高点（<Latex tex="\tau = v_0/g" />）时 <Latex tex="\Delta t" /> 最大：<Latex tex="\Delta t < \dfrac{(1+\sqrt{3})v_0}{g} \approx 2.73\dfrac{v_0}{g}" />。</div>
</div>

---
---

<div class="page-grow">
<div class="ask">相遇点落在 B 的上升段、最高点，还是下降段？</div>

<AirMeetModel />
</div>

---
clicks: 1
---

# 课堂小结：四个易错点

<div class="page-grow">
<div class="stack-tight">
<div class="step-item"><mdi-arrow-expand-vertical class="text-xl text-accent" /><span class="min-w-0 break-words">"完全穿出"的位移是 <Latex tex="H+L+l" />，别忘了 <Latex tex="H" />。</span></div>

<div class="step-item"><mdi-equal class="text-xl text-accent" /><span class="min-w-0 break-words">方程有根 ≠ 真的相遇：还要 <Latex tex="t > 0" />，还要落在各自的运动时间内。</span></div>

<div class="step-item"><mdi-timer-sand class="text-xl text-accent" /><span class="min-w-0 break-words">临界条件（速度相等）只在"相对速度能减到 0"的过程中适用。</span></div>

<div class="step-item"><mdi-car-brake-alert class="text-xl text-accent" /><span class="min-w-0 break-words"><b>刹车陷阱</b>：匀减速公式只到停下为止；先算刹停时间，解出的 <Latex tex="t" /> 比它大，就改用"停下来的位置"重算。</span></div>
</div>

<div class="important-hint" v-click="1">审题先问三句话：谁相对谁？临界在哪一刻？它停了吗？</div>
</div>

---
layout: course-cover
chapter: 第二章 匀变速直线运动的研究
lesson: 第二课时
title: "运动学综合应用"
subtitle: 运动图像的综合应用
---

<CoverDecorationSvg />

---
layout: base-flex
clicks: 3
title: 'x-t 图：斜率和交点'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell">

```comp CoordAxes
x-range: [0, 4.6]
y-range: [0, 9.5]
x-axis: { quantity: 't', unit: 's' }
y-axis: { quantity: 'x', unit: 'm' }
view: { width: 640, height: 430 }
ticks: { x: [1, 2, 3, 4], y: [2, 4, 6, 8] }
curves:
  - { points: [{ x: 0, y: 0 }, { x: 4, y: 8 }], color: 'var(--c-accent)', width: 3.6 }
  - { points: [{ x: 0, y: 8 }, { x: 4, y: 0 }], color: 'var(--c-accent-2)', width: 3.6 }
labels:
  - { x: 3.55, y: 7.85, tex: '甲', anchor: 'left', size: 20, color: 'var(--c-accent)' }
  - { x: 3.55, y: 0.55, tex: '乙', anchor: 'left', size: 20, color: 'var(--c-accent-2)' }
```

</div>
<div class="stack divider-l solution-stack">
<div class="ask">甲、乙两物体沿同一直线运动，<Latex tex="x\text{-}t" /> 图如图。图线能读出什么？</div>
<div v-click="1">斜率是速度：甲的 <Latex tex="v = \frac{8}{4} = 2\ \text{m/s}" />，乙的 <Latex tex="v = \frac{0 - 8}{4} = -2\ \text{m/s}" />，方向相反。</div>
<div v-click="2">交点：<Latex tex="t = 2\ \text{s}" /> 时二者都在 <Latex tex="x = 4\ \text{m}" /> 处——相遇。</div>
<div class="tip-hint" v-click="3">图线是位置随时间的变化，不是运动的轨迹；两图线相交，就是同一时刻在同一位置。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 4
title: 'v-t 图：斜率和面积'
---

<div class="page-grow">
<div class="half-grid half-grid-text">
<div class="figure-cell">

```comp CoordAxes
x-range: [0, 6.6]
y-range: [0, 5.2]
x-axis: { quantity: 't', unit: 's' }
y-axis: { quantity: 'v', unit: 'm/s' }
view: { width: 640, height: 430 }
ticks: { x: [2, 4, 6], y: [2, 4] }
curves:
  - { points: [{ x: 0, y: 0 }, { x: 2, y: 4 }, { x: 4, y: 4 }, { x: 6, y: 0 }], color: 'var(--c-accent)', width: 3.6 }
```

</div>
<div class="stack divider-l solution-stack">
<div class="ask">一条 <Latex tex="v\text{-}t" /> 图线，<br>斜率和面积各表示什么？</div>
<div v-click="1">斜率 = 加速度：0–2 s 的 <Latex tex="a = \frac{4}{2} = 2\ \text{m/s}^2" />；4–6 s 的 <Latex tex="a = \frac{0 - 4}{2} = -2\ \text{m/s}^2" />。</div>
<div v-click="2">面积 = 位移：0–6 s 的位移 <Latex tex="x = 4 + 8 + 4 = 16\ \text{m}" />。</div>
<div v-click="3">把时间分成很多小段，每段内 <Latex tex="v" /> 近似不变，位移 <Latex tex="\Delta x = v\Delta t" />；全部加起来，就是图线与 <Latex tex="t" /> 轴围成的面积。</div>
<div class="tip-hint" v-click="4">两条 <Latex tex="v\text{-}t" /> 图线的交点表示速度相同（共速），不是相遇。</div>
</div>
</div>
</div>

---
layout: base-flex
clicks: 3
---

<div class="page-grow">
<div class="ask">把左边的 <Latex tex="x\text{-}t" /> 图改画成 <Latex tex="v\text{-}t" /> 图。</div>
<XtVtConvert :step="$clicks" />
<div v-click="1">0–2 s：斜率 <Latex tex="\frac{4}{2} = 2" />，<Latex tex="v = 2\ \text{m/s}" />。</div>
<div v-click="2">2–4 s：斜率为 0，<Latex tex="v = 0" />。</div>
<div v-click="3">4–6 s：斜率 <Latex tex="\frac{0 - 4}{2} = -2" />，<Latex tex="v = -2\ \text{m/s}" />。</div>
</div>

---
layout: base-flex
---

# 课堂小结：两类图像

<div class="page-grow">
<div class="stack">
<div class="step-item"><b><Latex tex="x\text{-}t" /> 图</b>——纵坐标是位置，斜率是速度，交点表示相遇。</div>
<div class="step-item"><b><Latex tex="v\text{-}t" /> 图</b>——纵坐标是速度，斜率是加速度，面积是位移，交点表示共速。</div>
<div class="step-item"><b>互转</b>——<Latex tex="x\text{-}t" /> 图每一段的斜率，逐段写成 <Latex tex="v\text{-}t" /> 图的纵坐标。</div>
</div>

<div class="tip-hint">读图先看纵轴：同样的直线，纵轴不同，物理意义就不同。</div>
</div>
