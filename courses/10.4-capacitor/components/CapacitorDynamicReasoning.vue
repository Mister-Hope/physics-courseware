<script setup lang="ts">
/*
 * 10.4 电容器：用“不变量 → 公式 → 结论”判断平行板电容器的动态变化。
 * mode="U"：始终接电源（U 不变）；mode="q"：充电后断开（Q 不变）。
 */
const { step = 0 } = defineProps<{ mode: "U" | "q"; step?: number }>();
</script>

<template>
  <div class="cdr-page">
    <div class="cdr-figure">
      <svg viewBox="0 0 440 320" role="img" aria-label="平行板电容器正对面积、板距和板间电场示意图">
        <defs>
          <linearGradient id="cdr-plate-pos" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--c-danger)" stop-opacity="0.42" />
            <stop offset="0.46" stop-color="var(--c-danger)" stop-opacity="0.12" />
            <stop offset="1" stop-color="var(--c-danger)" stop-opacity="0.34" />
          </linearGradient>
          <linearGradient id="cdr-plate-neg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--c-accent-2)" stop-opacity="0.38" />
            <stop offset="0.46" stop-color="var(--c-accent-2)" stop-opacity="0.12" />
            <stop offset="1" stop-color="var(--c-accent-2)" stop-opacity="0.34" />
          </linearGradient>
          <linearGradient id="cdr-wash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--c-field)" stop-opacity="0.13" />
            <stop offset="0.5" stop-color="var(--c-field)" stop-opacity="0.04" />
            <stop offset="1" stop-color="var(--c-field)" stop-opacity="0.1" />
          </linearGradient>
        </defs>
        <rect x="90" y="110" width="242" height="108" rx="14" fill="url(#cdr-wash)" />
        <text
          x="82"
          y="64"
          fill="var(--c-danger)"
          font-size="25"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          +Q
        </text>
        <text
          x="82"
          y="286"
          fill="var(--c-accent-2)"
          font-size="25"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          -Q
        </text>
        <rect
          x="78"
          y="82"
          width="264"
          height="22"
          rx="6"
          fill="url(#cdr-plate-pos)"
          stroke="var(--c-danger)"
          stroke-width="3.2"
        />
        <rect
          x="86"
          y="85"
          width="248"
          height="4"
          rx="2"
          fill="var(--c-neutral-50)"
          opacity="0.12"
        />
        <rect
          x="78"
          y="222"
          width="264"
          height="22"
          rx="6"
          fill="url(#cdr-plate-neg)"
          stroke="var(--c-accent-2)"
          stroke-width="3.2"
        />
        <rect
          x="86"
          y="225"
          width="248"
          height="4"
          rx="2"
          fill="var(--c-neutral-50)"
          opacity="0.12"
        />
        <g fill="var(--c-danger)" font-family="KaTeX_Main" font-size="20" text-anchor="middle">
          <text x="120" y="99">+</text>
          <text x="180" y="99">+</text>
          <text x="240" y="99">+</text>
          <text x="300" y="99">+</text>
        </g>
        <g fill="var(--c-accent-2)" font-family="KaTeX_Main" font-size="22" text-anchor="middle">
          <text x="120" y="240">−</text>
          <text x="180" y="240">−</text>
          <text x="240" y="240">−</text>
          <text x="300" y="240">−</text>
        </g>
        <CourseArrow
          v-for="x in [132, 210, 288]"
          :key="`field-glow-${x}`"
          :from="{ x, y: 124 }"
          :to="{ x, y: 202 }"
          :head-size="11"
          stroke="var(--c-accent)"
          stroke-width="8"
          opacity="0.1"
          pointer-events="none"
        />
        <CourseArrow
          v-for="x in [132, 210, 288]"
          :key="`field-${x}`"
          :from="{ x, y: 124 }"
          :to="{ x, y: 202 }"
          :head-size="11"
          stroke="var(--c-accent)"
          stroke-width="3"
          pointer-events="none"
        />
        <line
          x1="386"
          y1="93"
          x2="386"
          y2="233"
          stroke="var(--c-text-dim)"
          stroke-width="1.8"
          stroke-dasharray="6 5"
        />
        <path
          d="M 380 104 L 386 92 L 392 104 M 380 222 L 386 234 L 392 222"
          fill="none"
          stroke="var(--c-text-dim)"
          stroke-width="1.8"
        />
        <text
          x="404"
          y="173"
          fill="var(--c-text)"
          font-size="25"
          font-family="KaTeX_Math"
          font-style="italic"
        >
          d
        </text>
        <text
          x="212"
          y="318"
          fill="var(--c-accent)"
          font-size="21"
          font-family="KaTeX_Math"
          font-style="italic"
          text-anchor="middle"
        >
          E
        </text>
      </svg>
      <div class="cdr-condition">
        <span v-if="mode === 'U'">始终接在电源两端，将 <Latex tex="d" /> 增大</span>
        <span v-else>充电后断开电源，将 <Latex tex="d" /> 增大</span>
      </div>
    </div>

    <div class="cdr-reasoning">
      <div class="cdr-step" v-if="step >= 1">
        <b class="cdr-key"
          ><template v-if="mode === 'U'"><Latex tex="U" /> 不变</template
          ><template v-else><Latex tex="Q" /> 不变</template>。</b
        >
        由 <Latex tex="C=\frac{\varepsilon_r S}{4\pi kd}" />，<Latex tex="d\uparrow" /> 得
        <b class="cdr-result cdr-down"><Latex tex="C\downarrow" /></b>。
      </div>

      <div class="cdr-step" v-if="mode === 'U' && step >= 2">
        <b class="cdr-key">求电荷量：</b>
        <Latex tex="Q=CU" />，<Latex tex="U" /> 不变、<Latex tex="C\downarrow" />，得
        <b class="cdr-result cdr-down"><Latex tex="Q\downarrow" /></b>。
      </div>
      <div class="cdr-step" v-else-if="mode === 'q' && step >= 2">
        <b class="cdr-key">求电势差：</b>
        <Latex tex="U=\frac{Q}{C}" />，<Latex tex="Q" /> 不变、<Latex tex="C\downarrow" />，得
        <b class="cdr-result cdr-up"><Latex tex="U\uparrow" /></b>。
      </div>

      <div class="cdr-step" v-if="mode === 'U' && step >= 3">
        <b class="cdr-key">求电场强度：</b>
        <Latex tex="E=\frac{U}{d}" />；<Latex tex="U" /> 不变、<Latex tex="d\uparrow" />，得
        <b class="cdr-result cdr-down"><Latex tex="E\downarrow" /></b>。
      </div>
      <div class="cdr-step" v-else-if="mode === 'q' && step >= 3">
        <b class="cdr-key">求电场强度：</b>
        <Latex tex="E=\frac{U}{d}=\frac{4\pi kQ}{\varepsilon_r S}" />；
        <Latex tex="Q、S、\varepsilon_r" /> 都未变，所以
        <b class="cdr-result cdr-same"><Latex tex="E" /> 不变</b>。
      </div>

      <div class="cdr-step" v-if="mode === 'U' && step >= 4">
        <b class="cdr-key">求电场能：</b>
        <Latex tex="E_{\text{电}}=\frac12 QU" />；<Latex tex="Q\downarrow" />、<Latex tex="U" />
        不变，得 <b class="cdr-result cdr-down"><Latex tex="E_{\text{电}}\downarrow" /></b>。
      </div>
      <div class="cdr-step" v-else-if="mode === 'q' && step >= 4">
        <b class="cdr-key">求电场能：</b>
        <Latex tex="E_{\text{电}}=\frac12 QU" />；<Latex tex="Q" /> 不变、<Latex
          tex="U\uparrow"
        />，得 <b class="cdr-result cdr-up"><Latex tex="E_{\text{电}}\uparrow" /></b>。
      </div>

      <div class="cdr-result-summary" v-if="step >= 4">
        <template v-if="mode === 'U'">
          <Latex tex="C\downarrow" />　<Latex tex="Q\downarrow" />　<Latex
            tex="E\downarrow"
          />　<Latex tex="E_{\text{电}}\downarrow" />
        </template>
        <template v-else>
          <Latex tex="C\downarrow" />　<Latex tex="U\uparrow" />　<Latex tex="E" /> 不变　<Latex
            tex="E_{\text{电}}\uparrow"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cdr-page {
  display: grid;
  flex: 1;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.38fr);
  gap: 1.5rem;
  align-items: start;

  min-height: 0;
  margin-top: 0.45rem;
}

.cdr-figure {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
}

.cdr-figure svg {
  display: block;
  width: 100%;
  max-height: 19.5rem;
}

.cdr-condition {
  margin-top: -0.12rem;
  padding: 0.26rem 0.8rem;
  border: 1px solid color-mix(in srgb, var(--c-accent) 40%, transparent);
  border-radius: 999px;

  background: color-mix(in srgb, var(--c-accent) 10%, transparent);
  color: var(--c-accent);

  font-size: 0.8rem;
  text-align: center;
}

.cdr-reasoning {
  display: flex;
  flex-direction: column;
  gap: 0.48rem;

  min-width: 0;
  margin-top: 0.6rem;

  font-size: 0.86rem;
  line-height: 1.48;
}

.cdr-step {
  padding: 0.3rem 0.65rem 0.3rem 0.75rem;
  border-left: 3px solid color-mix(in srgb, var(--c-accent-2) 70%, transparent);
  border-radius: 0.25rem 0.78rem 0.78rem 0.25rem;
  background: color-mix(in srgb, var(--c-neutral-900) 28%, transparent);
}

.cdr-key {
  color: var(--c-accent);
  font-weight: 700;
}

.cdr-result {
  margin: 0 0.12rem;
  font-weight: 700;
  white-space: nowrap;
}

.cdr-up {
  color: var(--c-danger);
}

.cdr-down {
  color: var(--c-accent-2);
}

.cdr-same {
  color: var(--c-accent);
}

.cdr-result-summary {
  align-self: flex-start;

  padding: 0.26rem 0.8rem;
  border-radius: 0.75rem;

  background: color-mix(in srgb, var(--c-accent) 14%, transparent);
  color: var(--c-accent);

  font-weight: 750;
  font-size: 0.88rem;
  font-family: "KaTeX_Main", system-ui, sans-serif;
}
</style>
