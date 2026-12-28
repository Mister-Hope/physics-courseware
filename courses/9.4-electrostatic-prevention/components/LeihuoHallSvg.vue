<script setup lang="ts">
// 第 14 页：科学漫步 雷火炼殿 —— 云层与金殿之间的电弧、少尖结构、避雷设施
// step：1 空气电离产生电弧（看似火球）；2 屋顶少尖、不易尖端放电；3 加装避雷设施后奇观消失
defineProps<{ step: number }>();
</script>

<template>
  <svg
    viewBox="0 0 460 300"
    class="w-full"
    xmlns="http://www.w3.org/2000/svg"
    style="display: block; width: 100%; height: auto"
    font-family="system-ui, sans-serif"
  >
    <defs>
      <linearGradient id="lh-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.16" />
        <stop offset="0.55" stop-color="var(--c-bg-soft)" stop-opacity="0.06" />
        <stop offset="1" stop-color="var(--c-bg-soft)" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="lh-cloud" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" stop-opacity="0.95" />
        <stop offset="0.55" stop-color="var(--c-neutral-600)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-neutral-700)" stop-opacity="0.98" />
      </linearGradient>
      <radialGradient id="lh-cloud-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="var(--c-velocity)" stop-opacity="0.38" />
        <stop offset="1" stop-color="var(--c-velocity)" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="lh-rock" x1="0.15" y1="0" x2="0.7" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-500)" stop-opacity="0.92" />
        <stop offset="0.35" stop-color="var(--c-neutral-600)" stop-opacity="0.95" />
        <stop offset="1" stop-color="var(--c-neutral-900)" stop-opacity="0.98" />
      </linearGradient>
      <linearGradient id="lh-rock-light" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-300)" stop-opacity="0.38" />
        <stop offset="1" stop-color="var(--c-neutral-700)" stop-opacity="0.02" />
      </linearGradient>
      <linearGradient id="lh-stone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-300)" />
        <stop offset="1" stop-color="var(--c-neutral-600)" />
      </linearGradient>
      <linearGradient id="lh-roof" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent-light)" />
        <stop offset="0.45" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-gold)" />
      </linearGradient>
      <linearGradient id="lh-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-accent)" />
        <stop offset="0.42" stop-color="var(--c-danger)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <linearGradient id="lh-rod" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="var(--c-sky-soft)" />
        <stop offset="0.5" stop-color="var(--c-accent-2)" />
        <stop offset="1" stop-color="var(--c-sky)" />
      </linearGradient>
      <filter id="lh-blur" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" />
      </filter>
      <filter id="lh-soft" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="2.2" />
      </filter>
    </defs>

    <!-- 夜空底色 -->
    <rect x="4" y="4" width="452" height="292" rx="18" fill="url(#lh-sky)" />
    <!-- 斜雨丝（很淡，只添天气感） -->
    <g stroke="var(--c-neutral-300)" stroke-width="1" stroke-linecap="round" opacity="0.16">
      <line x1="44" y1="26" x2="39" y2="38" />
      <line x1="88" y1="18" x2="83" y2="30" />
      <line x1="214" y1="22" x2="209" y2="34" />
      <line x1="246" y1="40" x2="241" y2="52" />
      <line x1="270" y1="70" x2="265" y2="82" />
      <line x1="258" y1="110" x2="253" y2="122" />
      <line x1="30" y1="160" x2="25" y2="172" />
      <line x1="72" y1="212" x2="67" y2="224" />
    </g>

    <!-- 天柱峰：层叠岩体 -->
    <path
      d="M 22 278 L 44 252 L 64 242 L 84 226 L 98 212 L 108 203 L 124 199 L 198 199 L 212 205 L 228 220 L 244 240 L 262 252 L 282 278 Z"
      fill="url(#lh-rock)"
    />
    <path d="M 110 204 L 84 226 L 64 242 L 44 252 L 22 278 L 122 278 L 138 236 Z" fill="url(#lh-rock-light)" />
    <path d="M 152 212 L 172 244 L 180 278 L 282 278 L 262 252 L 244 240 L 228 220 L 212 205 L 198 199 Z" fill="var(--c-neutral-900)" opacity="0.28" />
    <g fill="none" stroke="var(--c-neutral-300)" stroke-linecap="round" opacity="0.2">
      <path d="M 84 226 L 96 244 L 94 262" stroke-width="1.3" />
      <path d="M 98 212 L 112 228 L 104 250" stroke-width="1.2" />
      <path d="M 212 205 L 206 230 L 216 248" stroke-width="1.2" />
      <path d="M 228 220 L 230 242 L 244 258" stroke-width="1" />
      <path d="M 124 199 L 132 218 L 128 232" stroke-width="1" />
      <path d="M 198 199 L 188 220 L 192 238" stroke-width="1" />
    </g>
    <!-- 山腰雾气 -->
    <ellipse cx="150" cy="266" rx="140" ry="12" fill="var(--c-velocity)" opacity="0.14" filter="url(#lh-blur)" />
    <ellipse cx="70" cy="274" rx="62" ry="6" fill="var(--c-neutral-300)" opacity="0.1" filter="url(#lh-blur)" />
    <!-- 山脚松柏剪影 -->
    <g fill="var(--c-neutral-700)" opacity="0.85">
      <path d="M 52 274 L 57 258 L 62 274 Z M 55 266 L 61 266 L 65 276 L 50 276 Z" />
      <path d="M 236 274 L 241 260 L 246 274 Z M 239 266 L 245 266 L 249 276 L 234 276 Z" />
    </g>

    <!-- 金殿台基 -->
    <rect x="96" y="206" width="108" height="10" rx="2" fill="url(#lh-stone)" stroke="var(--c-neutral-300)" stroke-width="0.8" />
    <rect x="104" y="211" width="92" height="2" fill="var(--c-neutral-900)" opacity="0.35" />
    <rect x="108" y="199" width="84" height="8" rx="1.5" fill="url(#lh-stone)" />
    <line x1="110" y1="200.5" x2="190" y2="200.5" stroke="var(--c-neutral-50)" stroke-width="0.9" opacity="0.55" />
    <!-- 殿身朱墙与柱 -->
    <rect x="116" y="170" width="68" height="30" rx="1.5" fill="url(#lh-wall)" />
    <g fill="var(--c-accent)" opacity="0.9">
      <rect x="117" y="170" width="3.2" height="30" rx="1" />
      <rect x="129" y="170" width="3.2" height="30" rx="1" />
      <rect x="168" y="170" width="3.2" height="30" rx="1" />
      <rect x="180" y="170" width="3.2" height="30" rx="1" />
    </g>
    <g fill="var(--c-accent-light)" opacity="0.55">
      <rect x="117.6" y="170" width="0.8" height="30" />
      <rect x="129.6" y="170" width="0.8" height="30" />
      <rect x="168.6" y="170" width="0.8" height="30" />
      <rect x="180.6" y="170" width="0.8" height="30" />
    </g>
    <!-- 殿门：深色格扇门 -->
    <path d="M 142 199 L 142 182 Q 142 177 150 176 Q 158 177 158 182 L 158 199 Z" fill="var(--c-neutral-900)" opacity="0.72" />
    <g stroke="var(--c-accent)" stroke-width="0.9" opacity="0.7">
      <line x1="150" y1="177" x2="150" y2="199" />
      <line x1="143.5" y1="185" x2="156.5" y2="185" />
      <line x1="143.5" y1="191" x2="156.5" y2="191" />
      <line x1="143.5" y1="196" x2="156.5" y2="196" />
    </g>
    <!-- 窗棂 -->
    <rect x="122" y="178" width="14" height="14" rx="1" fill="var(--c-neutral-900)" opacity="0.5" stroke="var(--c-accent)" stroke-width="0.8" />
    <rect x="164" y="178" width="14" height="14" rx="1" fill="var(--c-neutral-900)" opacity="0.5" stroke="var(--c-accent)" stroke-width="0.8" />
    <!-- 重檐歇山式金顶 -->
    <path
      d="M 142 146 L 158 146 Q 166 161 190 162 Q 195 164 188 168 L 112 168 Q 105 164 110 162 Q 134 161 142 146 Z"
      fill="url(#lh-roof)"
      stroke="var(--c-accent-light)"
      stroke-width="0.8"
    />
    <path d="M 110 162 Q 102 163 99 158 Q 104 167 114 168 L 122 168 Q 131 162 142 150 Q 134 161 110 162 Z" fill="var(--c-accent-light)" opacity="0.55" />
    <path d="M 190 162 Q 198 163 201 158 Q 196 167 186 168 L 178 168 Q 169 162 158 150 Q 166 161 190 162 Z" fill="var(--c-accent-light)" opacity="0.55" />
    <path d="M 147 149 Q 154 161 178 163.5" fill="none" stroke="var(--c-accent-light)" stroke-width="1.2" stroke-linecap="round" opacity="0.8" />
    <path d="M 137 155 Q 128 162 118 164" fill="none" stroke="var(--c-accent-light)" stroke-width="1.1" stroke-linecap="round" opacity="0.55" />
    <!-- 檐下暗影与瓦垄 -->
    <path d="M 112 168 L 188 168 Q 184 172 174 172 L 126 172 Q 116 172 112 168 Z" fill="var(--c-neutral-900)" opacity="0.42" />
    <g stroke="var(--c-gold)" stroke-width="0.9" opacity="0.65">
      <line x1="146" y1="147" x2="130" y2="166" />
      <line x1="150" y1="146.5" x2="146" y2="166" />
      <line x1="154" y1="146.5" x2="162" y2="166" />
      <line x1="157" y1="147" x2="174" y2="165" />
    </g>
    <!-- 正脊与吻兽 -->
    <line x1="140" y1="146" x2="160" y2="146" stroke="var(--c-accent-light)" stroke-width="2.4" stroke-linecap="round" />
    <circle cx="139.5" cy="145" r="2.6" fill="var(--c-accent-light)" />
    <circle cx="160.5" cy="145" r="2.6" fill="var(--c-accent-light)" />
    <circle cx="150" cy="140.5" r="2.6" fill="var(--c-accent-light)" />
    <line x1="150" y1="143" x2="150" y2="146" stroke="var(--c-accent-light)" stroke-width="1.6" />
    <!-- 殿前阶梯 -->
    <g stroke="var(--c-neutral-900)" stroke-width="0.9" opacity="0.35">
      <line x1="138" y1="214" x2="162" y2="214" />
      <line x1="134" y1="211" x2="166" y2="211" />
      <line x1="130" y1="208" x2="170" y2="208" />
    </g>

    <!-- 雷雨云：多瓣积雨云 + 云底冷光 -->
    <ellipse cx="132" cy="92" rx="88" ry="10" fill="var(--c-velocity)" opacity="0.3" filter="url(#lh-blur)" />
    <g fill="url(#lh-cloud)">
      <rect x="38" y="62" width="188" height="32" rx="16" />
      <circle cx="72" cy="70" r="23" />
      <circle cx="104" cy="56" r="31" />
      <circle cx="140" cy="48" r="29" />
      <circle cx="174" cy="58" r="27" />
      <circle cx="202" cy="74" r="18" />
    </g>
    <!-- 云顶与云底的亮部 -->
    <g fill="none" stroke="var(--c-neutral-200)" stroke-linecap="round" opacity="0.32">
      <path d="M 78 64 Q 80 48 96 38" stroke-width="2.4" />
      <path d="M 114 42 Q 123 25 141 24" stroke-width="2.8" />
      <path d="M 155 32 Q 174 37 182 48" stroke-width="1.8" />
    </g>
    <path d="M 52 88 Q 128 96 218 86" fill="none" stroke="var(--c-velocity)" stroke-width="1.2" opacity="0.32" />
    <!-- 云层带的负电 -->
    <g font-family="KaTeX_Main" font-size="16" font-weight="bold" fill="var(--c-velocity)" text-anchor="middle">
      <circle cx="74" cy="78" r="9" fill="var(--c-bg-soft)" opacity="0.5" />
      <text x="74" y="83">−</text>
      <circle cx="122" cy="77" r="9" fill="var(--c-bg-soft)" opacity="0.5" />
      <text x="122" y="82">−</text>
      <circle cx="166" cy="79" r="9" fill="var(--c-bg-soft)" opacity="0.5" />
      <text x="166" y="84">−</text>
      <circle cx="201" cy="82" r="8" fill="var(--c-bg-soft)" opacity="0.5" />
      <text x="201" y="87">−</text>
    </g>

    <!-- 第 1 步起：金殿顶部感应出的正电 -->
    <g v-if="step >= 1" font-family="KaTeX_Main" font-size="17" font-weight="bold" fill="var(--c-danger)" text-anchor="middle">
      <circle cx="115" cy="137" r="9" fill="var(--c-danger)" opacity="0.18" filter="url(#lh-soft)" />
      <text x="115" y="142">+</text>
      <circle cx="183" cy="136" r="9" fill="var(--c-danger)" opacity="0.18" filter="url(#lh-soft)" />
      <text x="183" y="141">+</text>
      <circle cx="168" cy="124" r="8" fill="var(--c-danger)" opacity="0.18" filter="url(#lh-soft)" />
      <text x="168" y="129">+</text>
    </g>

    <!-- 第 1 步：云层与金殿间空气电离 —— 电弧直击屋脊（装避雷设施后不再击殿） -->
    <g v-if="step >= 1 && step < 3">
      <circle cx="150" cy="147" r="16" fill="var(--c-accent-light)" opacity="0.28" filter="url(#lh-blur)" />
      <path
        d="M 126 95 L 114 110 L 124 114 L 136 130 L 148 128 L 143 138 L 150 146"
        fill="none"
        stroke="var(--c-accent)"
        stroke-width="7"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.55"
        filter="url(#lh-blur)"
      />
      <path
        d="M 126 95 L 114 110 L 124 114 L 136 130 L 148 128 L 143 138 L 150 146"
        fill="none"
        stroke="var(--c-accent-light)"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M 126 95 L 114 110 L 124 114 L 136 130 L 148 128 L 143 138 L 150 146"
        fill="none"
        stroke="var(--c-neutral-50)"
        stroke-width="1.1"
        stroke-linecap="round"
        stroke-linejoin="round"
        opacity="0.9"
      />
      <path d="M 124 114 L 138 110 L 146 118" fill="none" stroke="var(--c-accent-light)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 136 130 L 126 136" fill="none" stroke="var(--c-accent-light)" stroke-width="1.4" stroke-linecap="round" />
      <g stroke="var(--c-accent-light)" stroke-width="1.4" stroke-linecap="round" opacity="0.85">
        <line x1="150" y1="146" x2="146" y2="136" />
        <line x1="150" y1="146" x2="156" y2="137" />
        <line x1="150" y1="146" x2="162" y2="150" />
        <line x1="150" y1="146" x2="139" y2="151" />
      </g>
    </g>

    <!-- 第 2 步：屋顶少尖的提示框 -->
    <g v-if="step >= 2">
      <rect x="93" y="131" width="114" height="42" rx="10" fill="var(--c-accent)" opacity="0.06" />
      <rect x="93" y="131" width="114" height="42" rx="10" fill="none" stroke="var(--c-accent)" stroke-width="1.8" stroke-dasharray="6 4" opacity="0.95" />
    </g>

    <!-- 第 3 步：避雷设施 —— 接闪杆 + 引下线 + 接地体 -->
    <g v-if="step >= 3">
      <line x1="150" y1="146" x2="150" y2="48" stroke="var(--c-accent-2)" stroke-width="6" stroke-linecap="round" opacity="0.35" filter="url(#lh-soft)" />
      <line x1="150" y1="146" x2="150" y2="48" stroke="url(#lh-rod)" stroke-width="2.8" stroke-linecap="round" />
      <circle cx="150" cy="48" r="4" fill="var(--c-accent-2)" stroke="var(--c-sky-soft)" stroke-width="1.2" />
      <circle cx="150" cy="48" r="11" fill="var(--c-accent-2)" opacity="0.22" filter="url(#lh-soft)" />
      <!-- 接闪杆尖端的小放电 -->
      <g stroke="var(--c-accent-light)" stroke-width="1.4" stroke-linecap="round" opacity="0.9">
        <line x1="150" y1="48" x2="136" y2="40" />
        <line x1="150" y1="48" x2="164" y2="39" />
        <line x1="150" y1="48" x2="141" y2="34" />
        <line x1="150" y1="48" x2="160" y2="33" />
      </g>
      <!-- 引下线穿殿身入地 -->
      <path d="M 150 146 L 150 278" fill="none" stroke="var(--c-accent-2)" stroke-width="6" stroke-linecap="round" opacity="0.32" filter="url(#lh-soft)" />
      <path d="M 150 146 L 150 278" fill="none" stroke="var(--c-accent-2)" stroke-width="2.6" stroke-linecap="round" />
      <path d="M 150 146 L 150 278" fill="none" stroke="var(--c-sky-soft)" stroke-width="1" stroke-linecap="round" opacity="0.7" />
      <circle cx="150" cy="187" r="2.6" fill="var(--c-sky-soft)" />
      <circle cx="150" cy="228" r="2.6" fill="var(--c-sky-soft)" />
      <circle cx="150" cy="264" r="2.6" fill="var(--c-sky-soft)" />
      <!-- 接地符号 -->
      <g stroke="var(--c-accent-2)" stroke-linecap="round">
        <line x1="130" y1="278" x2="170" y2="278" stroke-width="2.6" />
        <line x1="138" y1="284" x2="162" y2="284" stroke-width="2.2" />
        <line x1="145" y1="290" x2="155" y2="290" stroke-width="2" />
      </g>
    </g>

    <!-- 右侧三步标注：颜色区分 ①电弧 ②少尖 ③避雷 -->
    <g v-if="step >= 1" font-size="14" fill="var(--c-field)">
      <circle cx="298" cy="101" r="3" fill="var(--c-field)" />
      <text x="308" y="106">空气电离 → 电弧</text>
      <circle cx="298" cy="123" r="3" fill="var(--c-field)" opacity="0.7" />
      <text x="308" y="128">空气膨胀 → 看似火球</text>
    </g>
    <g v-if="step >= 2" font-size="14" fill="var(--c-accent)">
      <path d="M 207 152 L 280 152" fill="none" stroke="var(--c-accent)" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.6" />
      <circle cx="286" cy="152" r="2.6" fill="var(--c-accent)" />
      <text x="308" y="157">屋顶少尖 → 不易放电</text>
      <text x="308" y="179">电压升得更高</text>
    </g>
    <g v-if="step >= 3" font-size="14">
      <path d="M 159 48 L 276 48 L 276 211 L 296 211" fill="none" stroke="var(--c-accent-2)" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.6" />
      <circle cx="298" cy="211" r="3" fill="var(--c-accent-2)" />
      <text x="308" y="216" fill="var(--c-accent-2)">加装避雷设施</text>
      <circle cx="298" cy="233" r="3" fill="var(--c-text-mute)" />
      <text x="308" y="238" fill="var(--c-text-mute)">此后奇观消失</text>
    </g>
  </svg>
</template>
