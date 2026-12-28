<script setup lang="ts">
/**
 * 第 16 页示意图：弹性势能的三类实例（教材图 8.2-6 口径）——压缩的弹簧、拉开的弓、弯曲的撑竿。
 *
 * 定性示意图，不标任何数值。viewBox 580×250，页面里按 460px 宽渲染（≈198px 高）。
 */

/** 弹簧折线：从 (x0, y) 到 (x1, y)，圈距固定、圈数随长度变化 */
const spring = (x0: number, x1: number, y: number, amp = 12): string => {
  const lead = 14;
  const xs = x0 + lead;
  const xe = x1 - lead;
  const coils = Math.max(4, Math.round((xe - xs) / 24));
  const step = (xe - xs) / (coils * 2);
  let d = `M ${x0} ${y} L ${xs} ${y}`;
  for (let i = 1; i <= coils * 2; i++) d += ` L ${(xs + i * step).toFixed(1)} ${(i % 2 ? y - amp : y + amp).toFixed(1)}`;
  return `${d} L ${x1} ${y}`;
};
const SPRING_D = spring(66, 174, 124, 14);
</script>

<template>
  <svg
    viewBox="0 0 580 250"
    width="100%"
    style="display: block; max-width: 460px; margin: 0 auto"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="压缩的弹簧、拉开的弓、弯曲的撑竿"
  >
    <defs>
      <linearGradient id="ee-spring" x1="66" y1="110" x2="174" y2="138" gradientUnits="userSpaceOnUse">
        <stop stop-color="#5eead4" />
        <stop offset="0.5" stop-color="#2dd4bf" />
        <stop offset="1" stop-color="#0f766e" />
      </linearGradient>
      <linearGradient id="ee-plate" x1="178" y1="70" x2="194" y2="180" gradientUnits="userSpaceOnUse">
        <stop stop-color="#cbd5e1" />
        <stop offset="0.5" stop-color="#64748b" />
        <stop offset="1" stop-color="#334155" />
      </linearGradient>
      <linearGradient id="ee-bow" x1="300" y1="60" x2="352" y2="190" gradientUnits="userSpaceOnUse">
        <stop stop-color="#f6c65b" />
        <stop offset="0.45" stop-color="#e2a846" />
        <stop offset="1" stop-color="#b45309" />
      </linearGradient>
      <linearGradient id="ee-pole" x1="486" y1="212" x2="420" y2="60" gradientUnits="userSpaceOnUse">
        <stop stop-color="#0f766e" />
        <stop offset="0.45" stop-color="#2dd4bf" />
        <stop offset="1" stop-color="#99f6e4" />
      </linearGradient>
      <radialGradient id="ee-aura-teal" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#2dd4bf" stop-opacity="0.28" />
        <stop offset="1" stop-color="#2dd4bf" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="ee-aura-gold" cx="0.5" cy="0.5" r="0.5">
        <stop stop-color="#e2a846" stop-opacity="0.27" />
        <stop offset="1" stop-color="#e2a846" stop-opacity="0" />
      </radialGradient>
      <filter id="ee-glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <ellipse cx="122" cy="124" rx="104" ry="86" fill="url(#ee-aura-teal)" opacity="0.48" />
    <ellipse cx="322" cy="130" rx="100" ry="104" fill="url(#ee-aura-gold)" opacity="0.48" />
    <ellipse cx="456" cy="180" rx="88" ry="76" fill="url(#ee-aura-teal)" opacity="0.38" />
    <SurfaceHatch :from="{ x: 58, y: 56 }" :to="{ x: 58, y: 190 }" side="left" :thickness="11" :gap="17" color="#94a3b8" />
    <path :d="SPRING_D" fill="none" stroke="#2dd4bf" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity="0.3" filter="url(#ee-glow)" />
    <path :d="SPRING_D" fill="none" stroke="url(#ee-spring)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" />
    <rect x="174" y="70" width="15" height="112" rx="5" fill="url(#ee-plate)" stroke="#cbd5e1" stroke-width="1.4" />
    <rect x="177.5" y="76" width="3" height="92" rx="1.5" fill="#f8fafc" opacity="0.4" />
    <path
      d="M 88 112 l -7 -6 l 7 -6 M 152 112 l 7 -6 l -7 -6 M 88 140 l -7 6 l 7 6 M 152 140 l 7 6 l -7 6"
      fill="none"
      stroke="#99f6e4"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      opacity="0.78"
    />
    <circle cx="66" cy="124" r="4" fill="#5eead4" />
    <circle cx="173" cy="124" r="4.2" fill="#99f6e4" />
    <path d="M 304 58 Q 365 130 304 202" fill="none" stroke="#e2a846" stroke-width="10" stroke-linecap="round" opacity="0.34" filter="url(#ee-glow)" />
    <path d="M 304 58 Q 365 130 304 202" fill="none" stroke="url(#ee-bow)" stroke-width="8.5" stroke-linecap="round" />
    <path d="M 306 61 Q 361 130 306 199" fill="none" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round" opacity="0.55" />
    <path d="M 304 58 L 262 130 L 304 202" fill="none" stroke="#cbd5e1" stroke-width="2.2" stroke-linejoin="round" />
    <path d="M 258 130 l 8 0" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round" />
    <rect x="324" y="101" width="14" height="58" rx="6" transform="rotate(-17 331 130)" fill="#7c2d12" stroke="#fdba74" stroke-width="1.3" />
    <path d="M 330 108 L 330 152 M 335 107 L 335 154" transform="rotate(-17 331 130)" stroke="#451a03" stroke-width="1.2" opacity="0.8" />
    <circle cx="304" cy="58" r="4.4" fill="#fde68a" />
    <circle cx="304" cy="202" r="4.4" fill="#fde68a" />
    <circle cx="262" cy="130" r="4" fill="#e2e8f0" />
    <SurfaceHatch :from="{ x: 396, y: 202 }" :to="{ x: 556, y: 202 }" side="below" :thickness="10" :gap="18" color="#94a3b8" />
    <path d="M 486 202 C 486 150 442 108 406 54" fill="none" stroke="#2dd4bf" stroke-width="15" stroke-linecap="round" opacity="0.22" filter="url(#ee-glow)" />
    <path d="M 486 202 C 486 150 442 108 406 54" fill="none" stroke="url(#ee-pole)" stroke-width="9" stroke-linecap="round" />
    <path d="M 485 208 C 484 155 443 111 410 60" fill="none" stroke="#ccfbf1" stroke-width="1.8" stroke-linecap="round" opacity="0.62" />
    <ellipse cx="486" cy="202" rx="16" ry="4" fill="#0f172a" opacity="0.7" />
    <path
      d="M 438 130 q -17 -4 -23 13 M 456 152 q -19 -2 -23 18 M 429 100 q -11 -8 -19 3"
      fill="none"
      stroke="#99f6e4"
      stroke-width="1.5"
      stroke-linecap="round"
      opacity="0.5"
    />
    <circle cx="406" cy="54" r="5" fill="#ccfbf1" />
    <g font-family="system-ui" font-size="18" font-weight="500" text-anchor="middle">
      <text x="118" y="237" fill="#99f6e4">压缩的弹簧</text>
      <text x="316" y="237" fill="#fde68a">拉开的弓</text>
      <text x="468" y="237" fill="#99f6e4">弯曲的撑竿</text>
    </g>
  </svg>
</template>
