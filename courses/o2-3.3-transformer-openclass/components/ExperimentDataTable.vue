<script setup lang="ts">
import { experimentRows, fillPresetReadings } from "./experimentData";
import type { ExperimentRow } from "./experimentData";

const { mode = "input" } = defineProps<{ mode?: "input" | "result" }>();

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);

const voltageRatio = (row: ExperimentRow): number | null => {
  if (!isFiniteNumber(row.u1) || !isFiniteNumber(row.u2) || row.u2 === 0) return null;
  return row.u1 / row.u2;
};

const turnsRatio = (row: ExperimentRow): number => row.n1 / row.n2;

const relativeError = (row: ExperimentRow): number | null => {
  const measured = voltageRatio(row);
  if (measured == null) return null;
  const expected = turnsRatio(row);
  return Math.abs((measured - expected) / expected) * 100;
};

const formatNumber = (value: number | null, digits = 2): string =>
  value == null ? "—" : value.toFixed(digits);
</script>

<template>
  <div class="exp-table-wrap">
    <table class="data-table p8-table">
      <thead>
        <tr v-if="mode === 'input'">
          <th style="width: 9%"><Latex tex="n_1" /></th>
          <th style="width: 9%"><Latex tex="n_2" /></th>
          <th style="width: 17%"><Latex tex="U_1" />（交流，<Latex tex="\text{V}" />）</th>
          <th style="width: 17%"><Latex tex="U_2" />（交流，<Latex tex="\text{V}" />）</th>
          <th style="width: 14%"><Latex tex="\dfrac{U_1}{U_2}" /></th>
          <th style="width: 14%"><Latex tex="\dfrac{n_1}{n_2}" /></th>
          <th style="width: 20%">相对误差</th>
        </tr>
        <tr v-else>
          <th style="width: 12%">组</th>
          <th style="width: 18%"><Latex tex="n_1" /></th>
          <th style="width: 18%"><Latex tex="n_2" /></th>
          <th style="width: 24%"><Latex tex="\dfrac{n_1}{n_2}" /></th>
          <th style="width: 28%"><Latex tex="\dfrac{U_1}{U_2}" /></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in experimentRows" :key="row.id">
          <template v-if="mode === 'input'">
            <td><Latex :tex="String(row.n1)" /></td>
            <td><Latex :tex="String(row.n2)" /></td>
            <td>
              <input
                v-model.number="row.u1"
                class="p8-input"
                type="number"
                min="0"
                step="0.1"
                inputmode="decimal"
              />
            </td>
            <td>
              <input
                v-model.number="row.u2"
                class="p8-input"
                type="number"
                min="0"
                step="0.1"
                inputmode="decimal"
                placeholder="实测"
              />
            </td>
            <td :class="{ 'text-dim': voltageRatio(row) === null }">
              {{ formatNumber(voltageRatio(row)) }}
            </td>
            <td>{{ formatNumber(turnsRatio(row)) }}</td>
            <td :class="{ 'text-dim': relativeError(row) === null }">
              {{ relativeError(row) === null ? "—" : `${relativeError(row)?.toFixed(2)}%` }}
            </td>
          </template>
          <template v-else>
            <td>{{ row.id }}</td>
            <td><Latex :tex="String(row.n1)" /></td>
            <td><Latex :tex="String(row.n2)" /></td>
            <td>{{ formatNumber(turnsRatio(row)) }}</td>
            <td :class="{ 'text-dim': voltageRatio(row) === null }">
              {{ formatNumber(voltageRatio(row)) }}
            </td>
          </template>
        </tr>
      </tbody>
    </table>
    <div v-if="mode === 'input'" class="p8-preset-row">
      <button type="button" class="p8-preset-btn" @click="fillPresetReadings">
        一键填入预设数据
      </button>
    </div>
  </div>
</template>
