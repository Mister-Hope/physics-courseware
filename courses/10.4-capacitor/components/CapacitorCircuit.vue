<script setup lang="ts">
import { ref, computed, onUnmounted, onMounted } from "vue";

// State rules
// plateCharge goes from 0 (uncharged) to 1 (fully charged)
const plateCharge = ref<number>(0);
const current = ref<number>(0);
const state = ref<"idle" | "charging" | "discharging">("idle");
const switchPos = ref<"charge" | "discharge" | "open">("open");
const electronOffset = ref<number>(0);

// We keep a history of points for the real-time I-t graph
const currentPoints = ref<{ x: number; y: number }[]>([]);

let intervalId: ReturnType<typeof setInterval> | null = null;
let stepCounter = 0;

const parseHex = (hex: string): { r: number; g: number; b: number } => {
  const match = hex.replace("#", "");
  const r = Number.parseInt(match.slice(0, 2), 16);
  const g = Number.parseInt(match.slice(2, 4), 16);
  const b = Number.parseInt(match.slice(4, 6), 16);
  return { r, g, b };
};

const interpolateColor = (color1: string, color2: string, factor: number): string => {
  const hex1 = parseHex(color1);
  const hex2 = parseHex(color2);
  const r = Math.round(hex1.r + factor * (hex2.r - hex1.r));
  const g = Math.round(hex1.g + factor * (hex2.g - hex1.g));
  const b = Math.round(hex1.b + factor * (hex2.b - hex1.b));
  return `rgb(${r}, ${g}, ${b})`;
};

// ── Electron animation shared constants ──
const ELECTRON_STYLE = {
  circleR: 2.5,
  circleFill: "#3b82f6",
  font: "Georgia, 'Times New Roman', serif",
  fontStyle: "italic",
  fontSize: 9,
  superSize: 6,
  textFill: "#60a5fa",
  textAbove: -5, // text offset above wire
  textBelow: 13, // text offset below wire
  textBeside: 3, // text vertical align beside wire (vertical segments)
};
const WIRE_LAYOUT = {
  upperH: 168, // upper horizontal wire length (battery↔switch)
  upperCap: 100, // capacitor upper wire length
  lowerH: 234, // lower horizontal wire length (battery↔ammeter)
  lowerShunt: 66, // lower wire ammeter↔shunt length
  lowerCap: 66, // capacitor lower wire length
  vert: 66, // vertical wire segments length
  shunt: 70, // shunt vertical wire length
  // electron spacing — 统一密度 ~33px/e⁻（与电容器侧一致）
  spacing: 34, // 通用间距
  S_capUpper: 35, // 电容器上导线间距 (3 e⁻ / 100px)
  S_capLower: 30, // 电容器下导线间距 (2 e⁻ / 66px)
};

// 电荷符号：随电压递增 1→5 个，始终居中（极板宽 80px，中点 380）
const chargeXs = computed(() => {
  const amount =
    plateCharge.value <= 0.02 ? 0 : Math.min(5, Math.max(1, Math.ceil(plateCharge.value * 5)));
  const sets = [
    [380],
    [368, 392],
    [356, 380, 404],
    [350, 370, 390, 410],
    [348, 364, 380, 396, 412],
  ];
  return amount === 0 ? [] : sets[amount - 1];
});

// Compute Horizontal Plate Colors
const upperPlateColor = computed(
  () => interpolateColor("#475569", "#ef4444", plateCharge.value), // Positive (Red)
);

const lowerPlateColor = computed(
  () => interpolateColor("#475569", "#3b82f6", plateCharge.value), // Negative (Blue)
);

// Switch handle target coordinate (using constant length radius ~70px to prevent stretching)
const switchTarget = computed(() => {
  if (switchPos.value === "charge") return { x: 220, y: 20 };
  if (switchPos.value === "discharge") return { x: 220, y: 90 };
  return { x: 210, y: 55 }; // Hanging open / disconnected (aligns with terminal 2)
});

// Computed SVG path for the live I-t graph
const graphPath = computed(() => {
  // Return empty or zero line
  if (currentPoints.value.length === 0) return "M 440 105 L 700 105";

  return currentPoints.value
    .map(({ x, y }, i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
});

// Select terminal action
const resetGraphToFlat = (): void => {
  currentPoints.value = [];
  for (let i = 0; i <= 40; i++) currentPoints.value.push({ x: 440 + (i / 40) * 260, y: 105 });
};

const handleSelectTerminal = (pos: "charge" | "discharge" | "open"): void => {
  if (switchPos.value === pos) return;

  switchPos.value = pos;

  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }

  if (pos === "charge") {
    if (plateCharge.value >= 0.99) {
      state.value = "idle";
      current.value = 0;
      resetGraphToFlat();
      return;
    }

    state.value = "charging";
    currentPoints.value = [];
    stepCounter = 0;
    const chargeStart = plateCharge.value;

    intervalId = setInterval(() => {
      electronOffset.value += 4;
      stepCounter += 1;
      plateCharge.value = Math.min(1, chargeStart + (stepCounter / 40) * (1 - chargeStart));
      const progress = stepCounter / 40;
      current.value = 0.5 * (1 - chargeStart) * Math.exp(-4 * progress);
      const x = 440 + progress * 260;
      const y = 105 - (current.value / 0.5) * 70;
      currentPoints.value.push({ x, y });

      if (stepCounter >= 40) {
        if (intervalId) clearInterval(intervalId);
        intervalId = null;
        current.value = 0;
        state.value = "idle";
      }
    }, 40);
  } else if (pos === "discharge") {
    if (plateCharge.value <= 0.01) {
      state.value = "idle";
      current.value = 0;
      resetGraphToFlat();
      return;
    }

    state.value = "discharging";
    currentPoints.value = [];
    stepCounter = 0;
    const dischargeStart = plateCharge.value;

    intervalId = setInterval(() => {
      electronOffset.value += 4;
      stepCounter += 1;
      plateCharge.value = Math.max(0, dischargeStart - (stepCounter / 40) * dischargeStart);
      const progress = stepCounter / 40;
      current.value = -0.5 * dischargeStart * Math.exp(-4 * progress);
      const x = 440 + progress * 260;
      const y = 105 - (current.value / 0.5) * 70;
      currentPoints.value.push({ x, y });

      if (stepCounter >= 40) {
        if (intervalId) clearInterval(intervalId);
        intervalId = null;
        current.value = 0;
        state.value = "idle";
      }
    }, 40);
  } else {
    state.value = "idle";
    current.value = 0;
    resetGraphToFlat();
  }
};

onMounted(() => {
  // Initialize grid line on mount
  currentPoints.value = [];
  for (let i = 0; i <= 40; i++) {
    currentPoints.value.push({
      x: 440 + (i / 40) * 260,
      y: 105,
    });
  }
});

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId);
});
</script>

<template>
  <div class="w-full mx-auto">
    <div class="circ-shell border rounded-xl shadow-xl flex flex-col items-center select-none">
      <!-- SVG Drawing -->
      <div
        id="capacitor-circuit-svg-container"
        class="circ-svg-bg w-full relative rounded-xl p-2 overflow-hidden"
      >
        <svg viewBox="0 0 720 220" class="block w-full h-auto">
          <defs>
            <linearGradient id="cc-field-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.16" />
              <stop offset="100%" stop-color="var(--c-accent-2)" stop-opacity="0.07" />
            </linearGradient>
            <linearGradient id="cc-graph-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="var(--c-neutral-900)" />
              <stop offset="100%" stop-color="var(--c-bg)" />
            </linearGradient>
            <linearGradient id="cc-resistor" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--c-accent)" stop-opacity="0.16" />
              <stop offset="100%" stop-color="var(--c-neutral-600)" stop-opacity="0.08" />
            </linearGradient>
          </defs>
          <!-- LEFT VERTICAL WIRE SECTION WITH EMBEDDED VERTICAL BATTERY -->
          <line x1="45" y1="20" x2="45" y2="86" stroke="var(--c-neutral-600)" stroke-width="2" />
          <line x1="45" y1="94" x2="45" y2="160" stroke="var(--c-neutral-600)" stroke-width="2" />

          <!-- VERTICAL BATTERY SYMBOL (centered around y=90, circuit midpoint) -->
          <!-- Long positive plate (thin red line) -->
          <line x1="27" y1="86" x2="63" y2="86" stroke="#ef4444" stroke-width="2.5" />
          <!-- Short negative plate (thick blue line) -->
          <line x1="34" y1="94" x2="56" y2="94" stroke="var(--c-accent-2)" stroke-width="4.5" />

          <!-- UPPER WIRE BUS: y=20 -->
          <line x1="45" y1="20" x2="220" y2="20" stroke="var(--c-neutral-600)" stroke-width="2" />

          <!-- LOWER WIRE BUS: y=160 -->
          <line x1="45" y1="160" x2="286" y2="160" stroke="var(--c-neutral-600)" stroke-width="2" />
          <line
            x1="314"
            y1="160"
            x2="380"
            y2="160"
            stroke="var(--c-neutral-600)"
            stroke-width="2"
          />

          <!-- VERTICAL SHUNT WIRE (DISCHARGE BRANCH) with resistor -->
          <!-- Wire from terminal 3 to top of resistor -->
          <line x1="220" y1="90" x2="220" y2="108" stroke="var(--c-neutral-600)" stroke-width="2" />

          <!-- Resistor symbol (rectangular box, China standard) -->
          <rect
            x="214"
            y="108"
            width="12"
            height="28"
            rx="2"
            fill="url(#cc-resistor)"
            stroke="var(--c-neutral-600)"
            stroke-width="2"
          />
          <line
            x1="216"
            y1="111"
            x2="216"
            y2="133"
            stroke="var(--c-neutral-50)"
            stroke-width="1.2"
            opacity="0.2"
          />

          <!-- Label R -->
          <text
            x="236"
            y="126"
            font-size="11"
            font-family="sans-serif"
            font-weight="bold"
            font-style="italic"
            fill="var(--c-text-dim)"
            text-anchor="start"
          >
            R
          </text>

          <!-- Wire from bottom of resistor to bottom bus -->
          <line
            x1="220"
            y1="136"
            x2="220"
            y2="160"
            stroke="var(--c-neutral-600)"
            stroke-width="2"
          />

          <!-- AMMETER (A) - ON THE BOTTOM WIRE -->
          <g id="ammeter">
            <circle
              cx="300"
              cy="160"
              r="20"
              fill="none"
              stroke="var(--c-neutral-500)"
              stroke-width="6"
              opacity="0.12"
            />
            <circle
              cx="300"
              cy="160"
              r="14"
              fill="var(--c-surface-solid)"
              stroke="var(--c-neutral-600)"
              stroke-width="2"
            />
            <circle
              cx="300"
              cy="160"
              r="10"
              fill="none"
              stroke="var(--c-neutral-50)"
              stroke-width="1"
              opacity="0.15"
            />
            <text
              x="300"
              y="164"
              font-size="11"
              font-family="sans-serif"
              font-weight="900"
              fill="var(--c-text-dim)"
              text-anchor="middle"
            >
              A
            </text>
          </g>

          <!-- Knife Pivot Point -->
          <circle
            cx="280"
            cy="55"
            r="4.5"
            fill="var(--c-accent)"
            stroke="var(--c-surface-solid)"
            stroke-width="1.5"
          />

          <!-- Switch Knife blade (Line) -->
          <line
            x1="280"
            y1="55"
            :x2="switchTarget.x"
            :y2="switchTarget.y"
            stroke="var(--c-accent)"
            stroke-width="3"
            stroke-linecap="round"
            class="transition-all duration-300 ease-out"
          />

          <!-- THREE CLICKABLE CHASSIS TERMINALS (接线柱 CONTROLLERS) -->
          <!-- 1 (Charge Terminal) @ (220, 20) -->
          <g class="cursor-pointer group" @click="handleSelectTerminal('charge')">
            <circle cx="220" cy="20" r="16" fill="transparent" />
            <circle
              cx="220"
              cy="20"
              r="7.5"
              :fill="switchPos === 'charge' ? '#ef4444' : '#1e293b'"
              :stroke="switchPos === 'charge' ? '#f87171' : '#475569'"
              stroke-width="1.5"
              class="circ-dot-charge transition-all duration-200"
            />
            <circle cx="220" cy="20" r="2.5" fill="#fff" />
            <text
              x="195"
              y="24"
              text-anchor="end"
              font-size="11"
              font-family="sans-serif"
              :fill="switchPos === 'charge' ? '#f87171' : '#64748b'"
              class="circ-label-charge transition-all font-semibold"
            >
              1
            </text>
          </g>

          <!-- 2 (Open/Disconnect Terminal) @ (210, 55) -->
          <g class="cursor-pointer group" @click="handleSelectTerminal('open')">
            <circle cx="210" cy="55" r="16" fill="transparent" />
            <!-- We draw a tiny disconnected wire segment to show it is a contact -->
            <circle
              cx="210"
              cy="55"
              r="7.5"
              :fill="switchPos === 'open' ? '#94a3b8' : '#1e293b'"
              :stroke="switchPos === 'open' ? '#cbd5e1' : '#475569'"
              stroke-width="1.5"
              class="circ-dot-open transition-all duration-200"
            />
            <circle cx="210" cy="55" r="2.5" fill="#fff" />
            <text
              x="185"
              y="59"
              text-anchor="end"
              font-size="11"
              font-family="sans-serif"
              :fill="switchPos === 'open' ? '#cbd5e1' : '#64748b'"
              class="circ-label-open transition-all font-semibold"
            >
              2
            </text>
          </g>

          <!-- 3 (Discharge Terminal) @ (220, 90) -->
          <g class="cursor-pointer group" @click="handleSelectTerminal('discharge')">
            <circle cx="220" cy="90" r="16" fill="transparent" />
            <circle
              cx="220"
              cy="90"
              r="7.5"
              :fill="switchPos === 'discharge' ? '#3b82f6' : '#1e293b'"
              :stroke="switchPos === 'discharge' ? '#60a5fa' : '#475569'"
              stroke-width="1.5"
              class="circ-dot-discharge transition-all duration-200"
            />
            <circle cx="220" cy="90" r="2.5" fill="#fff" />
            <text
              x="195"
              y="94"
              text-anchor="end"
              font-size="11"
              font-family="sans-serif"
              :fill="switchPos === 'discharge' ? '#60a5fa' : '#64748b'"
              class="circ-label-discharge transition-all font-semibold"
            >
              3
            </text>
          </g>

          <!-- CAPACITOR PARALLEL PLATES WIRES -->
          <!-- Wire from switch pivot to upper plate -->
          <line x1="280" y1="55" x2="380" y2="55" stroke="var(--c-neutral-600)" stroke-width="2" />
          <line x1="380" y1="55" x2="380" y2="75" stroke="var(--c-neutral-600)" stroke-width="2" />

          <!-- Wire from lower plate to bottom wire -->
          <line
            x1="380"
            y1="105"
            x2="380"
            y2="160"
            stroke="var(--c-neutral-600)"
            stroke-width="2"
          />

          <!-- CAPACITOR PARALLEL PLATES (HORIZONTAL AS PER REF PICTURE) -->
          <g id="capacitor">
            <rect x="340" y="77" width="80" height="26" rx="6" fill="url(#cc-field-wash)" />
            <!-- Upper plate -->
            <line
              x1="340"
              y1="75"
              x2="420"
              y2="75"
              :stroke="upperPlateColor"
              stroke-width="14"
              stroke-linecap="round"
              opacity="0.13"
            />
            <line
              x1="340"
              y1="75"
              x2="420"
              y2="75"
              :stroke="upperPlateColor"
              stroke-width="4.5"
              stroke-linecap="round"
            />
            <!-- Lower plate -->
            <line
              x1="340"
              y1="105"
              x2="420"
              y2="105"
              :stroke="lowerPlateColor"
              stroke-width="14"
              stroke-linecap="round"
              opacity="0.13"
            />
            <line
              x1="340"
              y1="105"
              x2="420"
              y2="105"
              :stroke="lowerPlateColor"
              stroke-width="4.5"
              stroke-linecap="round"
            />
            <line
              x1="347"
              y1="73.2"
              x2="413"
              y2="73.2"
              stroke="var(--c-neutral-50)"
              stroke-width="1.4"
              opacity="0.25"
              stroke-linecap="round"
            />
            <line
              x1="347"
              y1="103.2"
              x2="413"
              y2="103.2"
              stroke="var(--c-neutral-50)"
              stroke-width="1.4"
              opacity="0.25"
              stroke-linecap="round"
            />

            <!-- Label C -->
            <text
              x="332"
              y="94"
              font-size="11"
              font-family="sans-serif"
              font-weight="bold"
              fill="var(--c-text-dim)"
              text-anchor="end"
            >
              电容器
            </text>

            <!-- Charge signs inside plates (+, upper; −, lower), symmetric around gap center y=90 -->
            <g>
              <!-- Upper plate positive charges (inside, just below plate) -->
              <text
                v-for="x in chargeXs"
                :key="'+' + x"
                :x="x"
                y="83"
                style="font-size: 11px"
                font-weight="950"
                fill="var(--c-force)"
                text-anchor="middle"
                dominant-baseline="central"
              >
                +
              </text>
              <text
                v-for="x in chargeXs"
                :key="'-' + x"
                :x="x"
                y="97"
                style="font-size: 11px"
                font-weight="950"
                fill="var(--c-velocity)"
                text-anchor="middle"
                dominant-baseline="central"
              >
                −
              </text>
            </g>
          </g>

          <!-- ANIMATED ELECTRON FLOW (e⁻) — 充电/放电完整回路 -->

          <!-- ═══ 充电回路（电源供电） ═══ -->

          <!-- 左上方竖线 (x=45, y=20→86)：2 e⁻ 向下进入电池+ -->
          <g v-if="state === 'charging'">
            <g
              v-for="i in 2"
              :key="'lu-c-' + i"
              :transform="`translate(45, ${20 + ((electronOffset + i * WIRE_LAYOUT.spacing) % WIRE_LAYOUT.vert)})`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="11"
                :y="ELECTRON_STYLE.textBeside"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="start"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 上方水平导线 (y=20, x=218→50)：5 e⁻ 右→左流回电池+ -->
          <g v-if="state === 'charging'">
            <g
              v-for="i in 5"
              :key="'uh-c-' + i"
              :transform="`translate(${218 - ((electronOffset + i * WIRE_LAYOUT.spacing) % WIRE_LAYOUT.upperH)}, 20)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 左下方竖线 (x=45, y=94→160)：2 e⁻ 向下流出电池− -->
          <g v-if="state === 'charging'">
            <g
              v-for="i in 2"
              :key="'ll-c-' + i"
              :transform="`translate(45, ${94 + ((electronOffset + i * WIRE_LAYOUT.spacing) % WIRE_LAYOUT.vert)})`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="11"
                :y="ELECTRON_STYLE.textBeside"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="start"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 下方水平导线 (y=160, x=50→284)：7 e⁻ 左→右远离电池− -->
          <g v-if="state === 'charging'">
            <g
              v-for="i in 7"
              :key="'lh-c-' + i"
              :transform="`translate(${50 + ((electronOffset + i * WIRE_LAYOUT.spacing) % WIRE_LAYOUT.lowerH)}, 160)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 电容器下导线 (y=160, x=314→380)：2 e⁻ 左→右进入下极板 -->
          <g v-if="state === 'charging'">
            <g
              v-for="i in 2"
              :key="'le-c-' + i"
              :transform="`translate(${314 + ((electronOffset + i * WIRE_LAYOUT.S_capLower) % WIRE_LAYOUT.lowerCap)}, 160)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 电容器上导线 (y=55, x=380→280)：3 e⁻ 右→左离开上极板 -->
          <g v-if="state === 'charging'">
            <g
              v-for="i in 3"
              :key="'ue-c-' + i"
              :transform="`translate(${380 - ((electronOffset + i * WIRE_LAYOUT.S_capUpper) % WIRE_LAYOUT.upperCap)}, 55)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- ═══ 放电回路（电容器→旁路，电源断开） ═══ -->

          <!-- 电容器下导线 (y=160, x=380→314)：2 e⁻ 右→左离开下极板 -->
          <g v-if="state === 'discharging'">
            <g
              v-for="i in 2"
              :key="'le-d-' + i"
              :transform="`translate(${380 - ((electronOffset + i * WIRE_LAYOUT.S_capLower) % WIRE_LAYOUT.lowerCap)}, 160)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 下方水平导线 (y=160, x=286→220)：2 e⁻ 右→左流向旁路线 -->
          <g v-if="state === 'discharging'">
            <g
              v-for="i in 2"
              :key="'ls-d-' + i"
              :transform="`translate(${286 - ((electronOffset + i * WIRE_LAYOUT.spacing) % WIRE_LAYOUT.lowerShunt)}, 160)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 旁路竖线 (x=220, y=160→90)：2 e⁻ 向上 -->
          <g v-if="state === 'discharging'">
            <g
              v-for="i in 2"
              :key="'sh-d-' + i"
              :transform="`translate(220, ${160 - ((electronOffset + i * WIRE_LAYOUT.spacing) % WIRE_LAYOUT.shunt)})`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="-9"
                :y="ELECTRON_STYLE.textBeside"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="end"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- 电容器上导线 (y=55, x=280→380)：3 e⁻ 左→右进入上极板 -->
          <g v-if="state === 'discharging'">
            <g
              v-for="i in 3"
              :key="'ue-d-' + i"
              :transform="`translate(${280 + ((electronOffset + i * WIRE_LAYOUT.S_capUpper) % WIRE_LAYOUT.upperCap)}, 55)`"
            >
              <circle cx="0" cy="0" :r="ELECTRON_STYLE.circleR" :fill="ELECTRON_STYLE.circleFill" />
              <text
                x="0"
                :y="ELECTRON_STYLE.textAbove"
                :font-size="ELECTRON_STYLE.fontSize"
                :font-family="ELECTRON_STYLE.font"
                :font-style="ELECTRON_STYLE.fontStyle"
                :fill="ELECTRON_STYLE.textFill"
                text-anchor="middle"
              >
                e
                <tspan baseline-shift="super" :font-size="ELECTRON_STYLE.superSize">−</tspan>
              </text>
            </g>
          </g>

          <!-- OSCILLOSCOPE I-t GRAPH PANEL (REPLACES DIAGNOSTIC PANEL) -->
          <g id="i-t-chart-panel">
            <!-- Grid container -->
            <rect
              x="440"
              y="25"
              width="260"
              height="160"
              rx="4"
              fill="url(#cc-graph-bg)"
              stroke="var(--c-neutral-700)"
              stroke-width="1.2"
            />

            <!-- Grid lines -->
            <!-- I=0 midline -->
            <line
              x1="440"
              y1="105"
              x2="700"
              y2="105"
              stroke="var(--c-neutral-700)"
              stroke-dasharray="2,2"
            />
            <!-- Upper 0.25A grid line -->
            <line
              x1="440"
              y1="65"
              x2="700"
              y2="65"
              stroke="var(--c-surface-solid)"
              stroke-dasharray="1,2"
            />
            <!-- Lower -0.25A grid line -->
            <line
              x1="440"
              y1="145"
              x2="700"
              y2="145"
              stroke="var(--c-surface-solid)"
              stroke-dasharray="1,2"
            />

            <!-- Axis Labels（I-t 图中电流有正负：只留一个 I 轴标签，避免出现两个 "I" 的歧义） -->
            <text
              x="428"
              y="40"
              font-size="11"
              font-family="Georgia, 'Times New Roman', serif"
              font-style="italic"
              fill="var(--c-text-dim)"
              font-weight="bold"
              text-anchor="end"
            >
              I
            </text>
            <text
              x="710"
              y="109"
              font-size="11"
              font-family="Georgia, 'Times New Roman', serif"
              font-style="italic"
              fill="var(--c-neutral-500)"
              font-weight="bold"
              text-anchor="end"
            >
              t
            </text>
            <text
              x="570"
              y="17"
              font-size="10"
              font-family="sans-serif"
              fill="var(--c-text-dim)"
              text-anchor="middle"
              font-weight="bold"
            >
              <tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic">I</tspan>
              —
              <tspan font-family="Georgia, 'Times New Roman', serif" font-style="italic">t</tspan>
            </text>

            <!-- Dynamic trace path -->
            <path
              :d="graphPath"
              stroke="var(--c-ok)"
              stroke-width="8"
              fill="none"
              stroke-linecap="round"
              opacity="0.12"
            />
            <path
              :d="graphPath"
              stroke="var(--c-ok)"
              stroke-width="2"
              fill="none"
              stroke-linecap="round"
            />

            <!-- Real-time blinking plot dot at the current tip -->
            <circle
              v-if="state !== 'idle' && currentPoints.length > 0"
              :cx="currentPoints[currentPoints.length - 1].x"
              :cy="currentPoints[currentPoints.length - 1].y"
              r="2.5"
              fill="var(--c-ok)"
              style="opacity: 0.8"
            />
          </g>
        </svg>

        <!-- 极性图例（SVG下方，不被图表遮挡） -->
        <PolarityLegend class="mt-3 mb-1" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ── 原 UnoCSS 调色板类的 token 版（取值相同，视觉零变化）──
   背景/文字用的 slate 档位没有现成工具类，接线柱的 `group-hover:` stroke/fill 是 SVG 上的 hover 状态，
   统一在本组件内写成 token 表达；深红/深蓝两个 hover 底色无对应 token（见迁移报告），故保留原写法。 */
.circ-shell {
  border-color: var(--c-surface-solid);
  background: var(--c-neutral-900);
  color: var(--c-text);
}

/* 原 `bg-slate-950/40`：比外壳更深一层的图板底 */
.circ-svg-bg {
  background:
    radial-gradient(
      90% 100% at 22% 8%,
      color-mix(in srgb, var(--c-accent) 7%, transparent),
      transparent 60%
    ),
    color-mix(in srgb, var(--c-bg) 55%, transparent);
}

/* 接线柱 hover 高亮（原 `group-hover:` 版的 stroke/fill 调色板类） */
.group:hover .circ-dot-charge {
  fill: color-mix(in srgb, var(--c-danger) 22%, var(--c-neutral-900));
  stroke: var(--c-danger);
}

.group:hover .circ-label-charge {
  fill: var(--c-danger);
}

.group:hover .circ-dot-open {
  fill: var(--c-surface-solid);
  stroke: var(--c-neutral-300);
}

.group:hover .circ-label-open {
  fill: var(--c-neutral-300);
}

.group:hover .circ-dot-discharge {
  fill: color-mix(in srgb, var(--c-velocity) 22%, var(--c-neutral-900));
  stroke: var(--c-velocity);
}

.group:hover .circ-label-discharge {
  fill: var(--c-velocity);
}
</style>
