<script setup lang="ts">
/** 第 9 页（碰撞结果可能吗）：A 球 m 以 v 撞静止的 3m B 球。 设碰后 B 球速度为 v2'=uv，用动量守恒得 v1'=(1-3u)v，再实时检查动能不增、两球不穿越。 */
import { computed, ref } from "vue";

const u = ref(0.3);
const v1 = computed(() => 1 - 3 * u.value);
const energy = computed(() => v1.value ** 2 + 3 * u.value ** 2);

const uTex = computed(() => `u=\\frac{v_2'}{v}=${u.value.toFixed(2)}`);
const v1Tex = computed(() => `\\frac{v_1'}{v}=1-3u=${v1.value.toFixed(2)}`);
const eTex = computed(() => `\\frac{E_{\\text{k}}'}{E_{\\text{k}}}=${energy.value.toFixed(2)}`);
const passTex = computed(
  () => `v_1'\\le v_2'\\quad(${v1.value.toFixed(2)}v\\le ${u.value.toFixed(2)}v)`,
);

const energyOk = computed(() => energy.value <= 1 + 1e-9);
const passOk = computed(() => v1.value <= u.value + 1e-9);
const feasible = computed(() => energyOk.value && passOk.value);
</script>

<template>
  <div class="o15-check">
    <div class="o15-check-control">
      <div class="o15-check-ut"><Latex :tex="uTex" /></div>
      <CourseSlider
        v-model="u"
        :min="0.1"
        :max="0.8"
        :step="0.05"
        layout="bare"
        aria-label="碰后 B 球的速度与初速度之比"
      />
    </div>

    <div class="o15-check-cards">
      <div class="o15-check-card">
        <div class="o15-check-title">动量守恒</div>
        <div class="o15-check-eq"><Latex :tex="v1Tex" /></div>
        <div class="o15-check-note">A 的末速度由它确定</div>
      </div>
      <div class="o15-check-card" :class="energyOk ? 'o15-ok' : 'o15-bad'">
        <div class="o15-check-title">动能不增</div>
        <div class="o15-check-eq"><Latex :tex="eTex" /></div>
        <div class="o15-check-note">{{ energyOk ? "≤ 1，通过" : "> 1，不通过" }}</div>
      </div>
      <div class="o15-check-card" :class="passOk ? 'o15-ok' : 'o15-bad'">
        <div class="o15-check-title">不能穿越</div>
        <div class="o15-check-eq"><Latex :tex="passTex" /></div>
        <div class="o15-check-note">{{ passOk ? "通过" : "碰后 A 会追上 B，不通过" }}</div>
      </div>
    </div>

    <div class="o15-verdict" :class="feasible ? 'o15-verdict-ok' : 'o15-verdict-bad'">
      <span class="o15-verdict-label">这个碰后速度</span>
      <span class="o15-verdict-word">{{ feasible ? "可行" : "不可行" }}</span>
    </div>
  </div>
</template>
