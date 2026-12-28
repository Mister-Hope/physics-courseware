/** 数据坐标点（物理量数值，不是屏幕像素） */
export interface Point {
  x: number;
  y: number;
}

/** `[最小值, 最大值]`：横纵两轴各自独立，不必对称 */
export type Range = [number, number];

export interface AxisOption {
  /** 物理量符号（`KaTeX_Math` 斜体），如 `"t"` */
  quantity?: string;
  /** 量的下标（`KaTeX_Main` 下沉），如 `"0"`；不要写 Unicode 下标 */
  sub?: string;
  /** 单位（`KaTeX_Main`），如 `"m/s"`；不要写 Unicode 上标 */
  unit?: string;
  /** 单位的上标（`KaTeX_Main` 小字号上抬），如 `"2"`、`"-1"` */
  sup?: string;
  /** 标签位置：横轴 `"below"`（默认）/ `"above"`；纵轴 `"left"`（默认）/ `"right"` */
  side?: "above" | "below" | "left" | "right";
  /** 标签额外横向微调（屏幕 px 口径） */
  dx?: number;
  /** 标签额外纵向微调（屏幕 px 口径） */
  dy?: number;
}

export interface Curve {
  /** 折线/直线：两点就是直线，多点就是折线 */
  points?: Point[];
  /** 函数曲线，在横轴范围内采样，例如 `(x) => 2 + 1.5 * x` */
  formula?: (x: number) => number;
  /** 采样段数，默认 96 */
  samples?: number;
  /** 线色（**正本字段**，与 `SimpleAxis` 统一）；默认 `var(--c-accent)` */
  color?: string;
  /**
   * @deprecated 线色的**旧名**，仅为兼容存量课件保留；新写的一律用 `color`。
   * （以前这里是正本、`SimpleAxis` 那边叫 `color`，写混了不报错、只是颜色被静默忽略。）
   */
  stroke?: string;
  /** 线宽（屏幕 px 口径），默认 3 */
  width?: number;
  /** `true` 用默认虚线，也可以直接写 `"8 5"` */
  dashed?: boolean | string;
  opacity?: number;
  /** 第几次点击之后才出现（配 `step`） */
  showAt?: number;
}

export interface Area {
  /** 多边形顶点（梯形就是 4 个点），按顺序给 */
  points: Point[];
  /** 填充色，默认 `var(--c-accent)` */
  fill?: string;
  /** 填充不透明度，默认 0.22 */
  fillOpacity?: number;
  /** 描边色；不传不描边 */
  stroke?: string;
  /** 描边宽（屏幕 px 口径） */
  width?: number;
  dashed?: boolean | string;
  opacity?: number;
  showAt?: number;
}

/** 刻度短线方向：`in` 伸向图内（默认）、`out` 伸向图外、`cross` 骑在轴上 */
export type TickDirection = "in" | "out" | "cross";

export interface TickOption {
  /** 横轴刻度值（数据坐标）；不传按范围自动取整步长，且不画 0 */
  x?: readonly number[];
  /** 纵轴刻度值（数据坐标）；不传自动取 */
  y?: readonly number[];
  /** 画刻度数字，默认开；`false` 只画刻度短线（原图有刻度线但不写数字时用） */
  labels?: boolean;
  /** 画网格线，默认关 */
  grid?: boolean;
  /** 网格步长；不传跟自动刻度步长 */
  gridStep?: number;
  /** 轴末端箭头，默认开 */
  arrows?: boolean;
  /** 原点 `O` 标注，默认开（0 不在范围内时不画） */
  origin?: boolean;
  direction?: TickDirection;
}

export interface ViewOption {
  /** ViewBox 宽，默认 640（只决定比例与坐标系，不改屏幕字号） */
  width?: number;
  /** ViewBox 高，默认 380（渲染高 ≈ 容器宽 × 高 ÷ 宽） */
  height?: number;
}
