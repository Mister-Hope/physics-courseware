/** 3.3 衍射演示的惠更斯—菲涅耳求和：把缝宽上的每一点看作子波源， 计算缝后每一点的合成波（预先存好余弦 / 正弦基，逐帧只需乘以时间相位）。 */
export interface DiffractionBuffers {
  width: number;
  height: number;
  slitX: number;
  lambda: number;
  k: number;
  ratio: number;
  gap: number;
  halfGap: number;
  /** 右半区（x ≥ slitX）像素的 cos 基与 sin 基，已按总权归一化 */
  cosBasis: Float32Array;
  sinBasis: Float32Array;
}

/**
 * 预计算缝后每一点的合成波相位基。
 *
 * @param width - 波场宽度（像素）
 * @param height - 波场高度（像素）
 * @param slitX - 缝所在横坐标
 * @param lambda - 波长（像素）
 * @param ratio - 缝宽与波长之比
 * @returns 预计算好的衍射波场缓冲区
 */
// oxlint-disable-next-line max-params -- 5 个几何参数与两处调用点一一对应，改成对象会扩大改动面
export const buildDiffractionBuffers = (
  width: number,
  height: number,
  slitX: number,
  lambda: number,
  ratio: number,
): DiffractionBuffers => {
  const k = (2 * Math.PI) / lambda;
  const halfGap = (ratio * lambda) / 2;
  const gap = ratio * lambda;
  const cy = height / 2;

  // 子波源间距取 λ/4：既保证干涉图样正确，又不至于把滑块拖慢
  const count = Math.max(3, Math.round(gap / (lambda / 4)) + 1);
  const sources: number[] = [];
  for (let i = 0; i < count; i += 1) sources.push(cy - halfGap + (gap * i) / (count - 1));

  const rightWidth = width - slitX;
  const cosBasis = new Float32Array(rightWidth * height);
  const sinBasis = new Float32Array(rightWidth * height);

  for (let py = 0; py < height; py += 1) {
    for (let px = slitX; px < width; px += 1) {
      const dx = px - slitX;
      let sumCos = 0;
      let sumSin = 0;
      let sumWeight = 0;

      for (const source of sources) {
        const dy = py - source;
        const r = Math.hypot(dx, dy) + 0.001;
        const weight = 1 / Math.sqrt(r + lambda * 0.25);
        const phase = k * r;
        sumCos += weight * Math.cos(phase);
        sumSin += weight * Math.sin(phase);
        sumWeight += weight;
      }

      const index = py * rightWidth + (px - slitX);
      cosBasis[index] = sumCos / sumWeight;
      sinBasis[index] = sumSin / sumWeight;
    }
  }

  return { width, height, slitX, lambda, k, ratio, gap, halfGap, cosBasis, sinBasis };
};

/**
 * 把 [-1, 1] 的波场值写成暖金（波峰）/ 冷蓝（波谷）的 RGB 像素。
 *
 * @param data - 像素数据
 * @param index - 像素在 data 中的起始下标
 * @param field - 归一化波场值
 * @param palette - 颜色配置
 */
export const writeWaveColor = (
  data: Uint8ClampedArray,
  index: number,
  field: number,
  palette: {
    base: readonly [number, number, number];
    crest: readonly [number, number, number];
    trough: readonly [number, number, number];
  },
): void => {
  const f = Math.min(1, Math.max(-1, field));
  const target = f >= 0 ? palette.crest : palette.trough;
  const mix = Math.abs(f);
  // 峰顶叠一层偏白的热核高光：越靠近峰顶越亮，不改变波场相位与冷暖方向
  const glow = f >= 0 ? f ** 4 * 46 : mix ** 4 * 14;
  data[index] = Math.min(255, palette.base[0] + (target[0] - palette.base[0]) * mix + glow);
  data[index + 1] = Math.min(
    255,
    palette.base[1] + (target[1] - palette.base[1]) * mix + glow,
  );
  data[index + 2] = Math.min(
    255,
    palette.base[2] + (target[2] - palette.base[2]) * mix + glow,
  );
  data[index + 3] = 255;
};

/** 3.3 衍射波场配色（与 3.2 / 3.1 同一深蓝底 + 暖金波峰） */
export const DIFFRACTION_PALETTE = {
  base: [11, 18, 36] as const,
  crest: [246, 184, 82] as const,
  trough: [30, 62, 108] as const,
};
