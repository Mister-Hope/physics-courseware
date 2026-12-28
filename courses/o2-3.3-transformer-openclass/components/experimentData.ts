import { ref } from "vue";

export interface ExperimentRow {
  id: number;
  n1: number;
  n2: number;
  u1: number | "" | null;
  u2: number | "" | null;
}

/** 六组匝数组合覆盖可拆变压器原线圈 1400/800/200 与副线圈 100/400 的抽头。 */
export const experimentRows = ref<ExperimentRow[]>([
  { id: 1, n1: 1400, n2: 100, u1: 12, u2: null },
  { id: 2, n1: 1400, n2: 400, u1: 12, u2: null },
  { id: 3, n1: 800, n2: 100, u1: 12, u2: null },
  { id: 4, n1: 800, n2: 400, u1: 12, u2: null },
  { id: 5, n1: 200, n2: 100, u1: 12, u2: null },
  { id: 6, n1: 200, n2: 400, u1: 12, u2: null },
]);

/** 预设读数：U1 = 12 V，U2 均略低于理想值（内阻分压与漏磁）。 */
export const presetReadings: Record<number, { u1: number; u2: number }> = {
  1: { u1: 12, u2: 0.77 },
  2: { u1: 12, u2: 3.17 },
  3: { u1: 12, u2: 1.36 },
  4: { u1: 12, u2: 5.55 },
  5: { u1: 12, u2: 5.61 },
  6: { u1: 12, u2: 21.4 },
};

export const fillPresetReadings = (): void => {
  for (const row of experimentRows.value) {
    const preset = presetReadings[row.id];
    row.u1 = preset.u1;
    row.u2 = preset.u2;
  }
};
