<!-- 第 5 页：扩散现象——酱油滴入鸡蛋清，两种物质彼此进入对方，颜色逐渐分布均匀 -->
<template>
  <svg viewBox="0 0 520 252" width="520" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="df-clear" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-neutral-200)" stop-opacity="0.2" />
        <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.12" />
      </linearGradient>
      <linearGradient id="df-even" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.36" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0.22" />
      </linearGradient>
      <radialGradient id="df-cloud" cx="50%" cy="46%" r="52%">
        <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.95" />
        <stop offset="55%" stop-color="var(--c-accent)" stop-opacity="0.5" />
        <stop offset="100%" stop-color="var(--c-accent)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="df-rim" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="var(--c-neutral-50)" stop-opacity="0.26" />
        <stop offset="100%" stop-color="var(--c-neutral-50)" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="df-drop" cx="36%" cy="30%" r="72%">
        <stop offset="0%" stop-color="var(--c-accent-light)" />
        <stop offset="100%" stop-color="var(--c-accent)" />
      </radialGradient>
    </defs>
    <text x="128" y="28" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">酱油滴入鸡蛋清</text>
    <text x="392" y="28" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">颜色分布逐渐均匀</text>
    <!-- 左侧：刚滴入，酱油集中在一处 -->
    <g>
      <rect x="42" y="96" width="172" height="92" rx="22" fill="url(#df-clear)" stroke="var(--c-neutral-300)" stroke-opacity="0.42" stroke-width="1.6" />
      <ellipse
        cx="128"
        cy="96"
        rx="86"
        ry="16"
        fill="var(--c-neutral-50)"
        fill-opacity="0.05"
        stroke="var(--c-neutral-200)"
        stroke-opacity="0.4"
        stroke-width="1.3"
      />
      <ellipse cx="128" cy="110" rx="70" ry="11" fill="url(#df-rim)" />
      <ellipse cx="128" cy="140" rx="56" ry="38" fill="url(#df-cloud)" />
      <g fill="url(#df-drop)">
        <circle cx="110" cy="128" r="5" />
        <circle cx="128" cy="120" r="7.4" />
        <circle cx="146" cy="132" r="5.4" />
        <circle cx="120" cy="148" r="6" />
        <circle cx="136" cy="156" r="5.2" />
        <circle cx="152" cy="148" r="4" />
        <circle cx="98" cy="144" r="3.4" />
        <circle cx="160" cy="124" r="3.2" />
      </g>
      <path d="M54 112 C 76 100 104 92 128 92" fill="none" stroke="var(--c-neutral-50)" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" />
    </g>
    <!-- 中间：过程箭头 -->
    <CourseArrow :from="{ x: 232, y: 142 }" :to="{ x: 288, y: 142 }" stroke="var(--c-accent)" :stroke-width="2.4" />
    <!-- 右侧：一段时间后，整体均匀 -->
    <g>
      <rect x="306" y="96" width="172" height="92" rx="22" fill="url(#df-even)" stroke="var(--c-neutral-300)" stroke-opacity="0.42" stroke-width="1.6" />
      <ellipse
        cx="392"
        cy="96"
        rx="86"
        ry="16"
        fill="var(--c-accent)"
        fill-opacity="0.16"
        stroke="var(--c-neutral-200)"
        stroke-opacity="0.4"
        stroke-width="1.3"
      />
      <ellipse cx="392" cy="110" rx="70" ry="11" fill="url(#df-rim)" />
      <g fill="var(--c-accent-light)" opacity="0.75">
        <circle cx="330" cy="122" r="3.2" />
        <circle cx="352" cy="138" r="2.8" />
        <circle cx="374" cy="118" r="3" />
        <circle cx="396" cy="132" r="3.2" />
        <circle cx="418" cy="120" r="2.8" />
        <circle cx="440" cy="136" r="3" />
        <circle cx="452" cy="158" r="2.8" />
        <circle cx="428" cy="166" r="3.2" />
        <circle cx="404" cy="152" r="2.8" />
        <circle cx="382" cy="168" r="3" />
        <circle cx="358" cy="156" r="3.2" />
        <circle cx="336" cy="174" r="2.8" />
        <circle cx="344" cy="150" r="2.4" />
        <circle cx="374" cy="146" r="2.4" />
        <circle cx="412" cy="148" r="2.6" />
        <circle cx="446" cy="126" r="2.4" />
        <circle cx="318" cy="160" r="2.4" />
      </g>
      <path d="M318 112 C 340 100 368 92 392 92" fill="none" stroke="var(--c-neutral-50)" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round" />
    </g>
    <text x="128" y="232" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">刚滴入</text>
    <text x="392" y="232" fill="var(--c-text-dim)" font-size="18" font-family="sans-serif" text-anchor="middle">一段时间后</text>
  </svg>
</template>
