<!--
  第 6 页（P6）：J2423 可拆变压器实验装置图（参考实物照片重绘）。
  外观：黑色 U 形铁芯、可拆横轭、带梳齿的压紧夹块与两根长螺杆、红/蓝半透明线圈骨架、
  铜线绕组、正面白色匝数铭牌（原线圈 0 200 800 1400 / 副线圈 0 100 400）与接线柱；
  电路：左侧 12 V 交流电源、开关 S、测 U1 的交流电压表；右侧测 U2 的交流电压表与改接 400 匝的虚线。
-->
<template>
  <svg viewBox="-8 0 376 228" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="exp-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.16" />
        <stop offset="55%" stop-color="#3b82f6" stop-opacity="0.06" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="exp-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#020617" stop-opacity="0.65" />
        <stop offset="100%" stop-color="#020617" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="exp-core" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#475569" />
        <stop offset="30%" stop-color="#1e293b" />
        <stop offset="100%" stop-color="#0b1120" />
      </linearGradient>
      <linearGradient id="exp-yoke" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#8b97a8" />
        <stop offset="28%" stop-color="#556274" />
        <stop offset="65%" stop-color="#2f3a4a" />
        <stop offset="100%" stop-color="#1a2230" />
      </linearGradient>
      <linearGradient id="exp-clamp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3b4658" />
        <stop offset="25%" stop-color="#222b38" />
        <stop offset="100%" stop-color="#0a1019" />
      </linearGradient>
      <linearGradient id="exp-knob" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3f4a5c" />
        <stop offset="42%" stop-color="#1f2937" />
        <stop offset="100%" stop-color="#070c13" />
      </linearGradient>
      <linearGradient id="exp-rod" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="45%" stop-color="#f1f5f9" />
        <stop offset="100%" stop-color="#94a3b8" />
      </linearGradient>
      <radialGradient id="exp-bolt" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#f8fafc" />
        <stop offset="55%" stop-color="#cbd5e1" />
        <stop offset="100%" stop-color="#64748b" />
      </radialGradient>
      <linearGradient id="exp-plate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#dde4ee" />
      </linearGradient>

      <linearGradient id="exp-flange-red" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fca5a5" stop-opacity="0.9" />
        <stop offset="35%" stop-color="#ef4444" stop-opacity="0.78" />
        <stop offset="100%" stop-color="#991b1b" stop-opacity="0.85" />
      </linearGradient>
      <linearGradient id="exp-flange-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.9" />
        <stop offset="35%" stop-color="#3b82f6" stop-opacity="0.78" />
        <stop offset="100%" stop-color="#1e40af" stop-opacity="0.85" />
      </linearGradient>

      <linearGradient id="exp-copper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4a1c08" />
        <stop offset="18%" stop-color="#9a430e" />
        <stop offset="46%" stop-color="#c8741a" />
        <stop offset="62%" stop-color="#a84b0c" />
        <stop offset="100%" stop-color="#3d1706" />
      </linearGradient>
      <pattern id="exp-turns" width="12" height="5.4" patternUnits="userSpaceOnUse">
        <rect width="12" height="5.4" fill="none" />
        <path d="M0 1.1 Q6 2.8 12 1.1" fill="none" stroke="#fde68a" stroke-opacity="0.3" stroke-width="0.7" />
        <path d="M0 4.1 Q6 5.4 12 4.1" fill="none" stroke="#3b1507" stroke-opacity="0.55" stroke-width="0.8" />
      </pattern>
      <linearGradient id="exp-copper-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#1c0b04" stop-opacity="0.68" />
        <stop offset="16%" stop-color="#1c0b04" stop-opacity="0.12" />
        <stop offset="40%" stop-color="#fff7ed" stop-opacity="0.28" />
        <stop offset="58%" stop-color="#fff7ed" stop-opacity="0.06" />
        <stop offset="84%" stop-color="#1c0b04" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#1c0b04" stop-opacity="0.7" />
      </linearGradient>
      <clipPath id="exp-clip-primary">
        <rect x="106" y="94" width="60" height="66" rx="5" />
      </clipPath>
      <clipPath id="exp-clip-secondary">
        <rect x="194" y="94" width="60" height="66" rx="5" />
      </clipPath>
    </defs>

    <!-- 背景光晕与底影 -->
    <ellipse cx="184" cy="120" rx="162" ry="98" fill="url(#exp-glow)" />
    <ellipse cx="181" cy="218" rx="100" ry="6" fill="url(#exp-shadow)" />

    <!-- ================= 铁芯：横轭与立柱 ================= -->
    <rect x="108" y="45" width="144" height="30" rx="4" fill="url(#exp-yoke)" stroke="#94a3b8" stroke-width="0.8" />
    <path d="M112 54 H248 M112 70 H248" fill="none" stroke="#e2e8f0" stroke-width="0.6" opacity="0.18" />
    <path d="M112 48 H248" fill="none" stroke="#f8fafc" stroke-width="0.8" opacity="0.35" />

    <!-- 铁芯立柱（线圈后方） -->
    <rect x="125" y="75" width="22" height="111" rx="3" fill="url(#exp-core)" stroke="#475569" stroke-width="0.7" />
    <rect x="213" y="75" width="22" height="111" rx="3" fill="url(#exp-core)" stroke="#475569" stroke-width="0.7" />
    <g fill="none" stroke="#cbd5e1" stroke-width="0.5" opacity="0.18">
      <path d="M131 77 V166 M141 77 V166" />
      <path d="M219 77 V166 M229 77 V166" />
    </g>

    <!-- 底部铁芯与底座 -->
    <rect x="88" y="186" width="184" height="30" rx="4" fill="url(#exp-clamp)" stroke="#64748b" stroke-width="0.9" />
    <path d="M92 190 H268" fill="none" stroke="#cbd5e1" stroke-width="0.8" opacity="0.32" />
    <path d="M92 211 H268" fill="none" stroke="#020617" stroke-width="1" opacity="0.5" />
    <rect x="82" y="213" width="196" height="7" rx="3" fill="#0a1019" stroke="#475569" stroke-width="0.7" />
    <!-- 底座固定螺栓 -->
    <g>
      <circle cx="120" cy="200" r="4.4" fill="url(#exp-bolt)" stroke="#475569" stroke-width="0.6" />
      <circle cx="120" cy="200" r="2.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.5" />
      <circle cx="120" cy="200" r="1" fill="#475569" />
      <circle cx="180" cy="200" r="4.4" fill="url(#exp-bolt)" stroke="#475569" stroke-width="0.6" />
      <circle cx="180" cy="200" r="2.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.5" />
      <circle cx="180" cy="200" r="1" fill="#475569" />
      <circle cx="240" cy="200" r="4.4" fill="url(#exp-bolt)" stroke="#475569" stroke-width="0.6" />
      <circle cx="240" cy="200" r="2.2" fill="#e2e8f0" stroke="#64748b" stroke-width="0.5" />
      <circle cx="240" cy="200" r="1" fill="#475569" />
    </g>

    <!-- ================= 顶部压紧夹块、螺杆与旋钮 ================= -->
    <!-- 左夹块 + 梳齿 -->
    <g>
      <rect x="104" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="118" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="132" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="146" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="160" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="99" y="28" width="74" height="18" rx="4" fill="url(#exp-clamp)" stroke="#64748b" stroke-width="0.9" />
      <path d="M103 30.5 H169" fill="none" stroke="#cbd5e1" stroke-width="0.8" opacity="0.3" />
      <path d="M101 44.5 H171" fill="none" stroke="#020617" stroke-width="1" opacity="0.5" />
    </g>
    <!-- 右夹块 + 梳齿 -->
    <g>
      <rect x="192" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="206" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="220" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="234" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="248" y="23" width="8" height="6" rx="1.4" fill="#242e3c" stroke="#475569" stroke-width="0.6" />
      <rect x="187" y="28" width="74" height="18" rx="4" fill="url(#exp-clamp)" stroke="#64748b" stroke-width="0.9" />
      <path d="M192 30.5 H258" fill="none" stroke="#cbd5e1" stroke-width="0.8" opacity="0.3" />
      <path d="M190 44.5 H260" fill="none" stroke="#020617" stroke-width="1" opacity="0.5" />
    </g>
    <!-- 螺杆与黑色旋钮 -->
    <g>
      <line x1="136" y1="13" x2="136" y2="28" stroke="url(#exp-rod)" stroke-width="3.2" />
      <line x1="224" y1="13" x2="224" y2="28" stroke="url(#exp-rod)" stroke-width="3.2" />
      <g stroke="#64748b" stroke-width="0.6" opacity="0.8">
        <path d="M134.2 15.5 H137.8 M134.2 18 H137.8 M134.2 20.5 H137.8 M134.2 23 H137.8 M134.2 25.5 H137.8" />
        <path d="M222.2 15.5 H225.8 M222.2 18 H225.8 M222.2 20.5 H225.8 M222.2 23 H225.8 M222.2 25.5 H225.8" />
      </g>
      <rect x="124.5" y="4" width="23" height="9.5" rx="4.6" fill="url(#exp-knob)" stroke="#64748b" stroke-width="0.8" />
      <path d="M129 6.2 H143" fill="none" stroke="#cbd5e1" stroke-width="0.8" opacity="0.35" />
      <path d="M130 7.8 V11.5 M135 7.8 V11.5 M140 7.8 V11.5" fill="none" stroke="#020617" stroke-width="0.7" opacity="0.55" />
      <rect x="212.5" y="4" width="23" height="9.5" rx="4.6" fill="url(#exp-knob)" stroke="#64748b" stroke-width="0.8" />
      <path d="M217 6.2 H231" fill="none" stroke="#cbd5e1" stroke-width="0.8" opacity="0.35" />
      <path d="M218 7.8 V11.5 M223 7.8 V11.5 M228 7.8 V11.5" fill="none" stroke="#020617" stroke-width="0.7" opacity="0.55" />
    </g>

    <!-- ================= 原线圈（左，红色骨架，0 / 200 / 800 / 1400） ================= -->
    <g clip-path="url(#exp-clip-primary)">
      <rect x="106" y="94" width="60" height="66" fill="url(#exp-copper)" />
      <rect x="106" y="94" width="60" height="66" fill="url(#exp-turns)" />
      <rect x="106" y="94" width="60" height="66" fill="url(#exp-copper-shade)" />
    </g>
    <rect x="93" y="87" width="86" height="9" rx="3" fill="url(#exp-flange-red)" stroke="#fca5a5" stroke-width="0.7" />
    <rect x="93" y="157" width="86" height="9" rx="3" fill="url(#exp-flange-red)" stroke="#fca5a5" stroke-width="0.7" />
    <path d="M97 89 H175" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
    <path d="M97 160 H175" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.32" />
    <!-- 原线圈匝数铭牌 -->
    <rect x="94.8" y="91.8" width="84" height="16" rx="2.6" fill="#020617" opacity="0.35" />
    <rect x="94" y="90" width="84" height="16" rx="2.6" fill="url(#exp-plate)" stroke="#94a3b8" stroke-width="0.6" />
    <g font-family="KaTeX_Main" font-size="10" font-weight="600" fill="#0f172a" text-anchor="middle">
      <text x="104" y="101.7">0</text>
      <text x="121" y="101.7">200</text>
      <text x="141" y="101.7">800</text>
      <text x="163" y="101.7">1400</text>
    </g>

    <!-- ================= 副线圈（右，蓝色骨架，0 / 100 / 400） ================= -->
    <g clip-path="url(#exp-clip-secondary)">
      <rect x="194" y="94" width="60" height="66" fill="url(#exp-copper)" />
      <rect x="194" y="94" width="60" height="66" fill="url(#exp-turns)" />
      <rect x="194" y="94" width="60" height="66" fill="url(#exp-copper-shade)" />
    </g>
    <rect x="181" y="87" width="86" height="9" rx="3" fill="url(#exp-flange-blue)" stroke="#93c5fd" stroke-width="0.7" />
    <rect x="181" y="157" width="86" height="9" rx="3" fill="url(#exp-flange-blue)" stroke="#93c5fd" stroke-width="0.7" />
    <path d="M185 89 H263" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.4" />
    <path d="M185 160 H263" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.32" />
    <!-- 副线圈匝数铭牌 -->
    <rect x="182.8" y="91.8" width="84" height="16" rx="2.6" fill="#020617" opacity="0.35" />
    <rect x="182" y="90" width="84" height="16" rx="2.6" fill="url(#exp-plate)" stroke="#94a3b8" stroke-width="0.6" />
    <g font-family="KaTeX_Main" font-size="10" font-weight="600" fill="#0f172a" text-anchor="middle">
      <text x="197" y="101.7">0</text>
      <text x="220" y="101.7">100</text>
      <text x="246" y="101.7">400</text>
    </g>

    <!-- 线圈名称标签 -->
    <rect x="109" y="169" width="54" height="13" rx="6.5" fill="#7f1d1d" fill-opacity="0.55" stroke="#f87171" stroke-opacity="0.5" stroke-width="0.8" />
    <text x="136" y="178.6" text-anchor="middle" font-size="11" font-weight="700" fill="#fecaca">原线圈</text>
    <rect x="197" y="169" width="54" height="13" rx="6.5" fill="#1e3a8a" fill-opacity="0.55" stroke="#60a5fa" stroke-opacity="0.5" stroke-width="0.8" />
    <text x="224" y="178.6" text-anchor="middle" font-size="11" font-weight="700" fill="#bfdbfe">副线圈</text>

    <!-- ================= 外电路导线 ================= -->
    <!-- 原边：电源上端—开关—1400 抽头；V1 上端；0 抽头—电源下端 / V1 下端 -->
    <g fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 95 V70 H29" />
      <path d="M55 70 H163 V81.5" />
      <path d="M61 70 V95" />
      <path d="M104 81.5 V77 H82 V150 H22 V125" />
      <path d="M61 125 V150" />
    </g>
    <!-- 副边：0 外绕回路 / 100 抽头接 V2；400 为改接虚线 -->
    <g fill="none" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M197 81.5 V60 H358 V150 H320 V125" />
      <path d="M220 81.5 V70 H320 V95" />
    </g>
    <path
      d="M246 81.5 V78 H320"
      fill="none"
      stroke="#2dd4bf"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-dasharray="5 3.5"
      opacity="0.85"
    />
    <!-- 节点 -->
    <circle cx="61" cy="70" r="2.5" fill="#e2e8f0" />
    <circle cx="61" cy="150" r="2.5" fill="#e2e8f0" />

    <!-- ================= 接线柱（抽头） ================= -->
    <g>
      <line x1="104" y1="82" x2="104" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="104" cy="81.5" r="3.6" fill="#f87171" stroke="#7f1d1d" stroke-width="0.9" />
      <circle cx="102.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
      <line x1="121" y1="82" x2="121" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="121" cy="81.5" r="3.6" fill="#f87171" stroke="#7f1d1d" stroke-width="0.9" />
      <circle cx="119.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
      <line x1="141" y1="82" x2="141" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="141" cy="81.5" r="3.6" fill="#f87171" stroke="#7f1d1d" stroke-width="0.9" />
      <circle cx="139.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
      <line x1="163" y1="82" x2="163" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="163" cy="81.5" r="3.6" fill="#f87171" stroke="#7f1d1d" stroke-width="0.9" />
      <circle cx="161.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
    </g>
    <g>
      <line x1="197" y1="82" x2="197" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="197" cy="81.5" r="3.6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="0.9" />
      <circle cx="195.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
      <line x1="220" y1="82" x2="220" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="220" cy="81.5" r="3.6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="0.9" />
      <circle cx="218.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
      <line x1="246" y1="82" x2="246" y2="90.5" stroke="#cbd5e1" stroke-width="2.2" />
      <circle cx="246" cy="81.5" r="3.6" fill="#60a5fa" stroke="#1e3a8a" stroke-width="0.9" />
      <circle cx="244.9" cy="80.4" r="1.1" fill="#ffffff" opacity="0.55" />
    </g>

    <!-- ================= 电源、开关与电压表 ================= -->
    <CircuitSwitch :x="42" :y="70" :open="false" :span="26" :line-width="2" color="#e2e8f0" />
    <text x="42" y="58" text-anchor="middle" font-family="KaTeX_Main" font-size="13.5" font-weight="700" fill="#f8fafc">S</text>

    <!-- 12 V 交流电源 -->
    <circle class="exp-halo" cx="22" cy="110" r="17" fill="none" stroke="#60a5fa" stroke-width="1.2" opacity="0.16" />
    <circle cx="22" cy="110" r="15" fill="#0f172a" stroke="#60a5fa" stroke-width="2.2" />
    <path d="M13 110 q 4.5 -8.5 9 0 t 9 0" fill="none" stroke="#e2a846" stroke-width="2.4" stroke-linecap="round" />

    <!-- 交流电压表 V~（测 U1） -->
    <circle class="exp-halo exp-halo-late" cx="61" cy="110" r="17" fill="none" stroke="#60a5fa" stroke-width="1.2" opacity="0.14" />
    <CircuitMeter :x="61" :y="110" kind="v" :r="15" :line-width="2.2" color="#60a5fa" fill="#0f172a" />
    <path d="M56.5 121.2 q 2.25 -2.6 4.5 0 t 4.5 0" fill="none" stroke="#60a5fa" stroke-width="1.4" stroke-linecap="round" />

    <!-- 交流电压表 V~（测 U2） -->
    <circle class="exp-halo exp-halo-teal" cx="320" cy="110" r="17" fill="none" stroke="#2dd4bf" stroke-width="1.2" opacity="0.14" />
    <CircuitMeter :x="320" :y="110" kind="v" :r="15" :line-width="2.2" color="#2dd4bf" fill="#0f172a" />
    <path d="M315.5 121.2 q 2.25 -2.6 4.5 0 t 4.5 0" fill="none" stroke="#2dd4bf" stroke-width="1.4" stroke-linecap="round" />

    <!-- 读数与说明 -->
    <text x="22" y="164" text-anchor="middle" font-family="KaTeX_Main" font-size="13" font-weight="700" fill="#93c5fd">12 V</text>
    <text x="22" y="177" text-anchor="middle" font-size="11.2" font-weight="600" fill="#93c5fd">交流电源</text>
    <text x="61" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="#93c5fd">
      <tspan>测 </tspan>
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="3" font-size="9.5" font-family="KaTeX_Main">1</tspan>
    </text>
    <text x="320" y="164" text-anchor="middle" font-size="12.5" font-weight="600" fill="#5eead4">
      <tspan>测 </tspan>
      <tspan font-family="KaTeX_Math" font-style="italic">U</tspan>
      <tspan dy="3" font-size="9.5" font-family="KaTeX_Main">2</tspan>
    </text>
  </svg>
</template>

<style scoped>
.exp-halo {
  filter: drop-shadow(0 0 4px rgb(96 165 250 / 45%));

  animation: exp-halo-pulse 3.2s ease-in-out infinite;
}

.exp-halo-late {
  animation-delay: 1.05s;
}

.exp-halo-teal {
  filter: drop-shadow(0 0 4px rgb(45 212 191 / 45%));

  animation-delay: 2.1s;
}

@keyframes exp-halo-pulse {
  0%,
  100% {
    opacity: 0.12;
    stroke-width: 1.2;
  }

  50% {
    opacity: 0.42;
    stroke-width: 1.8;
  }
}

@media (prefers-reduced-motion: reduce) {
  .exp-halo {
    animation: none;
  }
}
</style>
