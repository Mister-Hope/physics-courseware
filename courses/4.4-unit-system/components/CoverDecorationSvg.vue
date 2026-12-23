<template>
  <!-- 第 1 页封面右下角装饰：SI 七个基本物理量按真实物理公式构建的关联网络，中心为 SI -->
  <svg viewBox="-250 -180 500 360" width="340" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="u44-halo" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.17" />
        <stop offset="0.5" stop-color="var(--c-velocity)" stop-opacity="0.08" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="u44-tri" x1="0" y1="-120" x2="117" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.22" />
        <stop offset="0.55" stop-color="var(--c-velocity)" stop-opacity="0.1" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0.16" />
      </linearGradient>
      <linearGradient id="u44-mainline" x1="-94" y1="-75" x2="117" y2="27" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--c-velocity-light)" stop-opacity="0.46" />
        <stop offset="0.5" stop-color="var(--c-accent)" stop-opacity="0.42" />
        <stop offset="1" stop-color="var(--c-accent-glow)" stop-opacity="0.4" />
      </linearGradient>
      <radialGradient id="u44-si" cx="0.38" cy="0.32" r="0.75">
        <stop offset="0" stop-color="var(--c-accent)" stop-opacity="0.3" />
        <stop offset="0.65" stop-color="var(--c-accent)" stop-opacity="0.08" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0.9" />
      </radialGradient>
    </defs>
    <circle cx="0" cy="0" r="112" fill="url(#u44-halo)" />
    <!-- ==================== 0. 外圈基准虚线圆环（体现七个基本量同属 SI 体系，取代原版无物理意义的死板正七边形） ==================== -->
    <circle cx="0" cy="0" r="120" fill="none" stroke="color-mix(in srgb, var(--c-text-dim) 16%, transparent)" stroke-width="1.2" stroke-dasharray="4 5" />
    <circle cx="0" cy="0" r="129" fill="none" stroke="color-mix(in srgb, var(--c-accent) 14%, transparent)" stroke-width="0.9" stroke-dasharray="1.5 8" />

    <!-- ==================== 1. 次级跨学科物理公式连线（底层细弦） ==================== -->
    <g stroke="color-mix(in srgb, var(--c-text-dim) 24%, transparent)" stroke-width="1.15" stroke-linecap="round">
      <!-- 长度 l ↔ 物质的量 n：摩尔体积 V = n·V_m = l³ -->
      <line x1="0" y1="-120" x2="-117" y2="26.7" />
      <!-- 长度 l ↔ 热力学温度 T：理想气体做功 pV = nRT / 热膨胀 Δl = α·l₀·ΔT -->
      <line x1="0" y1="-120" x2="-52.1" y2="108.1" />
      <!-- 质量 m ↔ 电流 I：电功与机械能转化 UIt = ½mv² -->
      <line x1="93.8" y1="-74.8" x2="52.1" y2="108.1" />
      <!-- 时间 t ↔ 热力学温度 T：热功率与内能 Pt = Q = cmΔT -->
      <line x1="117" y1="26.7" x2="-52.1" y2="108.1" />
      <!-- 电流 I ↔ 热力学温度 T：焦耳定律 Q = I²Rt = cmΔT -->
      <line x1="52.1" y1="108.1" x2="-52.1" y2="108.1" />
      <!-- 电流 I ↔ 物质的量 n：法拉第电解定律 It = zFn -->
      <line x1="52.1" y1="108.1" x2="-117" y2="26.7" />
      <!-- 发光强度 I_v ↔ 质量 m：坎德拉定义与辐射机械功率 I_v = K_cd·P/Ω ~ m·l²/t³ -->
      <line x1="-93.8" y1="-74.8" x2="93.8" y2="-74.8" />
      <!-- 发光强度 I_v ↔ 热力学温度 T：黑体辐射定律 M = σT⁴ -->
      <line x1="-93.8" y1="-74.8" x2="-52.1" y2="108.1" />
    </g>

    <!-- ==================== 2. 核心高中物理公式主干连线（中层高亮弦） ==================== -->
    <g stroke="url(#u44-mainline)" stroke-width="1.65" stroke-linecap="round">
      <!-- 长度 l ↔ 电流 I：安培力公式 F = BIL -->
      <line x1="0" y1="-120" x2="52.1" y2="108.1" />
      <!-- 质量 m ↔ 热力学温度 T：分子平均平动动能 ½mv² = (3/2)k_B·T 及比热容 Q = cmΔT -->
      <line x1="93.8" y1="-74.8" x2="-52.1" y2="108.1" />
      <!-- 质量 m ↔ 物质的量 n：摩尔质量公式 m = nM -->
      <line x1="93.8" y1="-74.8" x2="-117" y2="26.7" />
      <!-- 时间 t ↔ 电流 I：电流定义式 q = It -->
      <line x1="117" y1="26.7" x2="52.1" y2="108.1" />
      <!-- 热力学温度 T ↔ 物质的量 n：理想气体状态方程 pV = nRT -->
      <line x1="-52.1" y1="108.1" x2="-117" y2="26.7" />
      <!-- 发光强度 I_v ↔ 长度 l：照度距离平方反比律 E_v = I_v / r² -->
      <line x1="-93.8" y1="-74.8" x2="0" y2="-120" />
      <!-- 发光强度 I_v ↔ 时间 t：光通量/辐射功率 P = W/t 与单色光频率 ν = 1/t -->
      <line x1="-93.8" y1="-74.8" x2="117" y2="26.7" />
      <!-- 注：发光强度(cd) 与 物质的量(mol)、电流(A) 之间无直接基本公式联系，故故意留白不连 -->
    </g>

    <!-- ==================== 3. 力学三大基本量核心三角【长度 l — 质量 m — 时间 t】（顶层金色强调） ==================== -->
    <!-- v = l/t、a = Δl/Δt²、F = ma、E_k = ½mv²：支撑整个物理大厦的力学基石 -->
    <polygon
      points="0,-120 93.8,-74.8 117,26.7"
      fill="url(#u44-tri)"
      stroke="color-mix(in srgb, var(--c-accent) 68%, transparent)"
      stroke-width="1.9"
      stroke-linejoin="round"
    />

    <!-- ==================== 4. 中心 SI 枢纽（带深色遮罩底盘，避免内部公式弦穿过 SI 文字） ==================== -->
    <circle cx="0" cy="0" r="30" fill="var(--c-bg-soft)" />
    <circle
      cx="0"
      cy="0"
      r="27"
      fill="url(#u44-si)"
      stroke="color-mix(in srgb, var(--c-accent) 78%, transparent)"
      stroke-width="1.9"
    />
    <circle cx="0" cy="0" r="33" fill="none" stroke="color-mix(in srgb, var(--c-accent) 24%, transparent)" stroke-width="1" />
    <text x="0" y="9" text-anchor="middle" font-family="KaTeX_Main" font-size="25" fill="var(--c-accent)">SI</text>

    <!-- ==================== 5. 七个基本物理量节点与文字标注 ==================== -->
    <!-- ① 长度 l (m) -->
    <circle cx="0" cy="-120" r="7.5" fill="color-mix(in srgb, var(--c-accent) 20%, transparent)" />
    <circle cx="0" cy="-120" r="4.8" fill="var(--c-accent)" />
    <text x="0" y="-144" text-anchor="middle" font-size="20" fill="var(--c-text-dim)">长度</text>

    <!-- ② 质量 m (kg) -->
    <circle cx="93.8" cy="-74.8" r="7.5" fill="color-mix(in srgb, var(--c-accent-2) 20%, transparent)" />
    <circle cx="93.8" cy="-74.8" r="4.8" fill="var(--c-accent-2)" />
    <text x="112.6" y="-83.8" text-anchor="start" font-size="20" fill="var(--c-text-dim)">质量</text>

    <!-- ③ 时间 t (s) -->
    <circle cx="117" cy="26.7" r="7.5" fill="color-mix(in srgb, var(--c-physics) 20%, transparent)" />
    <circle cx="117" cy="26.7" r="4.8" fill="var(--c-physics)" />
    <text x="140.4" y="38" text-anchor="start" font-size="20" fill="var(--c-text-dim)">时间</text>

    <!-- ④ 电流 I (A) -->
    <circle cx="52.1" cy="108.1" r="7.5" fill="color-mix(in srgb, var(--c-force) 20%, transparent)" />
    <circle cx="52.1" cy="108.1" r="4.8" fill="var(--c-force)" />
    <text x="62.5" y="135.7" text-anchor="start" font-size="20" fill="var(--c-text-dim)">电流</text>

    <!-- ⑤ 热力学温度 T (K) -->
    <circle cx="-52.1" cy="108.1" r="7.5" fill="color-mix(in srgb, var(--c-accent-glow) 20%, transparent)" />
    <circle cx="-52.1" cy="108.1" r="4.8" fill="var(--c-accent-glow)" />
    <text x="-62.5" y="135.7" text-anchor="end" font-size="20" fill="var(--c-text-dim)">热力学温度</text>

    <!-- ⑥ 物质的量 n (mol) -->
    <circle cx="-117" cy="26.7" r="7.5" fill="color-mix(in srgb, var(--c-velocity) 20%, transparent)" />
    <circle cx="-117" cy="26.7" r="4.8" fill="var(--c-velocity)" />
    <text x="-140.4" y="38" text-anchor="end" font-size="20" fill="var(--c-text-dim)">物质的量</text>

    <!-- ⑦ 发光强度 I_v (cd) -->
    <circle cx="-93.8" cy="-74.8" r="7.5" fill="rgba(167,139,250,0.2)" />
    <circle cx="-93.8" cy="-74.8" r="4.8" fill="#a78bfa" />
    <text x="-112.6" y="-83.8" text-anchor="end" font-size="20" fill="var(--c-text-dim)">发光强度</text>
  </svg>
</template>
