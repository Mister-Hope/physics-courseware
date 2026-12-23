export interface InterferenceBuffers {
  width: number;
  height: number;
  /** Cos(π(r1-r2)/λ)，即归一化后的振幅包络（带符号） */
  envelope: Float32Array;
  /** Cos(π(r1+r2)/λ)、sin(π(r1+r2)/λ)：固定空间相位，叠加成随时间推进的波场 */
  cosMean: Float32Array;
  sinMean: Float32Array;
}

/**
 * 两列同振幅、同频、同相位的波： y = cos(k r1 - ωt) + cos(k r2 - ωt) = 2 cos(π(r1-r2)/λ) · cos(π(r1+r2)/λ - ωt)
 * 把与时间无关的两项预先算好，每帧只需乘加与一次 cos 合并。
 *
 * @param width - 波场宽度（像素）
 * @param height - 波场高度（像素）
 * @param lambda - 波长（像素）
 * @param source1X - 第一波源横坐标
 * @param source2X - 第二波源横坐标
 * @param sourceY - 波源纵坐标
 * @returns 预计算好的干涉波场缓冲区
 */
/* oxlint-disable-next-line max-params -- 6 个几何参数与两处调用点一一对应，改成对象会扩大改动面 */
export const buildInterferenceBuffers = (
  width: number,
  height: number,
  lambda: number,
  source1X: number,
  source2X: number,
  sourceY: number,
): InterferenceBuffers => {
  const count = width * height;
  const envelope = new Float32Array(count);
  const cosMean = new Float32Array(count);
  const sinMean = new Float32Array(count);
  let i = 0;
  for (let y = 0; y < height; y += 1) {
    const dy = y - sourceY;
    for (let x = 0; x < width; x += 1) {
      const r1 = Math.hypot(x - source1X, dy);
      const r2 = Math.hypot(x - source2X, dy);
      envelope[i] = Math.cos((Math.PI * (r1 - r2)) / lambda);
      const mean = (Math.PI * (r1 + r2)) / lambda;
      cosMean[i] = Math.cos(mean);
      sinMean[i] = Math.sin(mean);
      i += 1;
    }
  }
  return { width, height, envelope, cosMean, sinMean };
};

/**
 * 颜色约定：亮度表示振幅包络，冷暖表示此刻位移方向。 e=0 的节线永远暗；腹线即使瞬时位移过零，也保留较亮的底色。
 *
 * @param buffers - 预计算好的干涉波场缓冲区
 * @param image - 目标图像数据
 * @param phase - 当前时间相位
 */
export const paintInterferenceField = (
  buffers: InterferenceBuffers,
  image: ImageData,
  phase: number,
): void => {
  const { envelope, cosMean, sinMean } = buffers;
  const { data } = image;
  const cosPhase = Math.cos(phase);
  const sinPhase = Math.sin(phase);
  for (let i = 0; i < envelope.length; i += 1) {
    const e = envelope[i];
    const oscillation = e * (cosMean[i] * cosPhase + sinMean[i] * sinPhase);
    const amplitude = Math.abs(e);

    const baseR = 8 + amplitude * 26;
    const baseG = 13 + amplitude * 46;
    const baseB = 28 + amplitude * 64;

    const blend = Math.min(1, Math.abs(oscillation) * 1.18) * 0.94;
    const targetR = oscillation >= 0 ? 247 : 54;
    const targetG = oscillation >= 0 ? 188 : 118;
    const targetB = oscillation >= 0 ? 86 : 184;
    // 只在位移峰值处叠一层白芯高光，节线（e=0）仍保持全暗，不改变亮度表示振幅的关系。
    const sheen = Math.abs(oscillation) ** 6 * 58;

    const p = i * 4;
    data[p] = Math.min(255, baseR + (targetR - baseR) * blend + sheen);
    data[p + 1] = Math.min(255, baseG + (targetG - baseG) * blend + sheen);
    data[p + 2] = Math.min(255, baseB + (targetB - baseB) * blend + sheen);
    data[p + 3] = 255;
  }
};
