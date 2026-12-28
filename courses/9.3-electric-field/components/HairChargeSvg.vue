<script setup lang="ts">
/** 第 2 页「头发为什么会张开」：静电转盘上的人，头发因带上同种电荷相互排斥而散开。 纯示意：人物的头发由 11 股向外张开的发丝构成，发梢旁的「+」表示同种电荷。 */
interface Strand {
  d: string;
  root: { x: number; y: number };
  tip: { x: number; y: number };
}

const CX = 190;
const CY = 114;
const SCALP_Y = 110;
const ANGLES = [200, 214, 228, 242, 256, 270, 284, 298, 312, 326, 340];
const LENGTHS = [108, 102, 110, 102, 108, 108, 108, 102, 110, 102, 108];
const CURLS = [-15, -12, 8, -8, 12, 0, -12, 8, -8, 12, 15];
const r = (v: number): string => v.toFixed(1);

const strands: Strand[] = ANGLES.map((deg, i) => {
  const a = (deg * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const root = { x: CX + 27 * cos, y: SCALP_Y + 26 * sin };
  const len = LENGTHS[i];
  const tip = { x: CX + len * cos, y: CY + len * sin };
  const c1 = { x: root.x + len * 0.4 * cos, y: root.y + len * 0.4 * sin };
  const curl = CURLS[i];
  const c2 = {
    x: tip.x - len * 0.24 * cos - curl * sin,
    y: tip.y - len * 0.24 * sin + curl * cos,
  };
  return {
    d: `M ${r(root.x)} ${r(root.y)} C ${r(c1.x)} ${r(c1.y)}, ${r(c2.x)} ${r(c2.y)}, ${r(tip.x)} ${r(tip.y)}`,
    root,
    tip,
  };
});

/** 隔股在发束外段标一个带正电的小徽标 */
const charges = strands
  .map((s, i) => ({ i, s }))
  .filter(({ i }) => i % 2 === 0)
  .map(({ i, s }) => ({
    i,
    x: s.root.x * 0.42 + s.tip.x * 0.58,
    y: s.root.y * 0.42 + s.tip.y * 0.58,
  }));
</script>

<template>
  <svg viewBox="0 0 380 360" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hc-hair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-danger)" />
        <stop offset="0.5" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-accent-light)" />
      </linearGradient>
      <linearGradient id="hc-cap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-danger)" stop-opacity="0.9" />
        <stop offset="0.55" stop-color="var(--c-accent)" />
        <stop offset="1" stop-color="var(--c-gold)" stop-opacity="0.85" />
      </linearGradient>
      <linearGradient id="hc-skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-50)" />
        <stop offset="0.35" stop-color="var(--c-accent-light)" />
        <stop offset="1" stop-color="var(--c-accent)" />
      </linearGradient>
      <linearGradient id="hc-coat" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stop-color="var(--c-sky)" />
        <stop offset="0.5" stop-color="var(--c-sky-soft)" />
        <stop offset="1" stop-color="var(--c-velocity)" />
      </linearGradient>
      <linearGradient id="hc-pants" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="var(--c-velocity)" />
        <stop offset="1" stop-color="var(--c-accent-2)" />
      </linearGradient>
      <linearGradient id="hc-sleeve" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-sky-soft)" />
        <stop offset="0.55" stop-color="var(--c-sky)" />
        <stop offset="1" stop-color="var(--c-velocity)" />
      </linearGradient>
      <linearGradient id="hc-plate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.35" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </linearGradient>
      <radialGradient id="hc-plate-top" cx="0.42" cy="0.3" r="0.8">
        <stop offset="0" stop-color="var(--c-neutral-200)" />
        <stop offset="0.55" stop-color="var(--c-neutral-500)" />
        <stop offset="1" stop-color="var(--c-neutral-700)" />
      </radialGradient>
      <radialGradient id="hc-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.35" stop-color="var(--c-accent)" stop-opacity="0.22" />
        <stop offset="1" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- 地面投影与静电转盘的金属托盘 -->
    <ellipse cx="190" cy="352" rx="112" ry="9" fill="var(--c-neutral-900)" opacity="0.55" />
    <rect x="176" y="342" width="28" height="14" rx="4" fill="var(--c-neutral-700)" />
    <ellipse cx="190" cy="352" rx="40" ry="7" fill="var(--c-neutral-700)" stroke="var(--c-neutral-600)" stroke-width="1" />
    <path d="M 112 326 L 122 340 A 68 18 0 0 0 258 340 L 268 326 Z" fill="var(--c-plate)" />
    <ellipse cx="190" cy="326" rx="78" ry="21" fill="url(#hc-plate-top)" stroke="var(--c-neutral-300)" stroke-width="1.2" />
    <ellipse cx="190" cy="326" rx="66" ry="16" fill="none" stroke="var(--c-neutral-50)" stroke-width="1" opacity="0.35" />
    <path d="M 142 316 A 64 15 0 0 1 230 313" fill="none" stroke="var(--c-neutral-50)" stroke-width="2.2" stroke-linecap="round" opacity="0.45" />

    <!-- 同种电荷在发丝间的柔光 -->
    <ellipse cx="190" cy="108" rx="128" ry="102" fill="url(#hc-glow)" />

    <!-- 双腿与绝缘鞋 -->
    <path d="M 174 262 L 165 308" stroke="url(#hc-pants)" stroke-width="21" stroke-linecap="round" fill="none" />
    <path d="M 206 262 L 215 308" stroke="url(#hc-pants)" stroke-width="21" stroke-linecap="round" fill="none" />
    <path d="M 168 277 L 162 303" stroke="var(--c-sky-soft)" stroke-width="2" stroke-linecap="round" opacity="0.35" />
    <path d="M 212 277 L 218 303" stroke="var(--c-sky-soft)" stroke-width="2" stroke-linecap="round" opacity="0.35" />
    <path
      d="M 152 314 Q 152 307 161 307 L 176 307 Q 182 310 180 321 L 150 321 Q 148 318 152 314 Z"
      fill="var(--c-neutral-700)"
      stroke="var(--c-neutral-500)"
      stroke-width="1.2"
    />
    <path d="M 150 321 L 180 321" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
    <path
      d="M 228 314 Q 228 307 219 307 L 204 307 Q 198 310 200 321 L 230 321 Q 232 318 228 314 Z"
      fill="var(--c-neutral-700)"
      stroke="var(--c-neutral-500)"
      stroke-width="1.2"
    />
    <path d="M 200 321 L 230 321" stroke="var(--c-accent)" stroke-width="2.4" stroke-linecap="round" />
    <path d="M 156 311 L 169 311" stroke="var(--c-neutral-300)" stroke-width="1.4" stroke-linecap="round" opacity="0.55" />
    <path d="M 211 311 L 224 311" stroke="var(--c-neutral-300)" stroke-width="1.4" stroke-linecap="round" opacity="0.55" />

    <!-- 实验服 / 上衣 -->
    <path d="M 156 156 Q 190 143 224 156 L 234 268 Q 190 278 146 268 Z" fill="var(--c-coat)" />
    <path d="M 156 156 Q 170 150 181 149 L 183 272" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.3" opacity="0.18" />
    <path d="M 174 151 Q 182 162 190 164 Q 198 162 206 151" fill="none" stroke="var(--c-neutral-50)" stroke-width="2.2" stroke-linecap="round" opacity="0.55" />
    <line x1="190" y1="165" x2="190" y2="271" stroke="var(--c-neutral-50)" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.35" />
    <path d="M 165 234 Q 190 244 215 234" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.6" stroke-linecap="round" opacity="0.35" />
    <path d="M 167 235 L 167 247 M 213 235 L 213 247" stroke="var(--c-neutral-50)" stroke-width="1.6" stroke-linecap="round" opacity="0.3" />
    <path d="M 152 264 Q 190 274 228 264" fill="none" stroke="var(--c-neutral-900)" stroke-width="2.4" stroke-linecap="round" opacity="0.3" />

    <!-- 双臂与手 -->
    <path d="M 161 158 C 146 166 137 184 134 202 C 131 218 133 232 141 243" fill="none" stroke="url(#hc-sleeve)" stroke-width="19" stroke-linecap="round" />
    <path d="M 219 158 C 234 166 243 184 246 202 C 249 218 247 232 239 243" fill="none" stroke="url(#hc-sleeve)" stroke-width="19" stroke-linecap="round" />
    <path d="M 151 174 C 142 186 138 198 137 210" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.6" stroke-linecap="round" opacity="0.28" />
    <path d="M 229 174 C 238 186 242 198 243 210" fill="none" stroke="var(--c-neutral-50)" stroke-width="1.6" stroke-linecap="round" opacity="0.28" />
    <path d="M 134 232 L 144 237 M 246 232 L 236 237" stroke="var(--c-neutral-50)" stroke-width="1.6" stroke-linecap="round" opacity="0.35" />
    <circle cx="142" cy="247" r="8.5" fill="url(#hc-skin)" stroke="var(--c-gold)" stroke-width="1" />
    <circle cx="238" cy="247" r="8.5" fill="url(#hc-skin)" stroke="var(--c-gold)" stroke-width="1" />

    <!-- 颈部、耳朵与脸 -->
    <rect x="181" y="136" width="18" height="16" rx="6" fill="var(--c-gold)" />
    <circle cx="165" cy="121" r="5.6" fill="var(--c-gold)" />
    <circle cx="215" cy="121" r="5.6" fill="var(--c-gold)" />
    <ellipse cx="190" cy="118" rx="24" ry="28.5" fill="url(#hc-skin)" />
    <ellipse cx="172" cy="128" rx="4.6" ry="3" fill="var(--c-danger)" opacity="0.3" />
    <ellipse cx="208" cy="128" rx="4.6" ry="3" fill="var(--c-danger)" opacity="0.3" />
    <path d="M 174 113 Q 180 110 186 113" fill="none" stroke="var(--c-neutral-900)" stroke-width="1.8" stroke-linecap="round" opacity="0.75" />
    <path d="M 194 113 Q 200 110 206 113" fill="none" stroke="var(--c-neutral-900)" stroke-width="1.8" stroke-linecap="round" opacity="0.75" />
    <ellipse cx="180" cy="119" rx="2.5" ry="3.2" fill="var(--c-neutral-900)" />
    <ellipse cx="200" cy="119" rx="2.5" ry="3.2" fill="var(--c-neutral-900)" />
    <circle cx="180.8" cy="117.8" r="0.8" fill="var(--c-neutral-50)" />
    <circle cx="200.8" cy="117.8" r="0.8" fill="var(--c-neutral-50)" />
    <path d="M 188 123 Q 190 125 192 123" fill="none" stroke="var(--c-accent)" stroke-width="1.5" stroke-linecap="round" />
    <path d="M 183 131 Q 190 136 197 131" fill="none" stroke="var(--c-neutral-900)" stroke-width="1.9" stroke-linecap="round" />

    <!-- 锗红色发根与向上的发丝 -->
    <path d="M 164 116 C 160 94 174 82 190 82 C 208 82 222 94 218 116 C 212 104 202 100 190 100 C 178 100 170 104 164 116 Z" fill="url(#hc-cap)" />
    <g v-for="s in strands" :key="s.d" fill="none" stroke-linecap="round">
      <path :d="s.d" stroke="var(--c-neutral-900)" stroke-width="5" opacity="0.4" />
      <path :d="s.d" stroke="url(#hc-hair)" stroke-width="3.4" />
      <path :d="s.d" stroke="var(--c-accent-light)" stroke-width="1" opacity="0.55" />
    </g>
    <!-- 同种电荷徽标 -->
    <g v-for="c in charges" :key="`${c.i}-${c.x}`">
      <circle :cx="c.x" :cy="c.y" r="7.5" fill="var(--c-danger)" fill-opacity="0.22" stroke="var(--c-danger)" stroke-width="1" />
      <text :x="c.x" :y="c.y + 4" text-anchor="middle" font-family="KaTeX_Main" font-weight="bold" font-size="12" fill="var(--c-danger)">+</text>
    </g>
  </svg>
</template>
