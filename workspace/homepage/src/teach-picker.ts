/**
 * 「我要上课」弹窗里的课件选择器：分册 chips + 章节下拉 + 关键词 + 可滚动列表。
 *
 * 目录已经有 120+ 门课，一长条下拉列表选不过来；这里先用分册和章节把范围缩小， 再允许按标题 / 标签搜。选中项写回隐藏的 `#teach-course`，由调用方据此生成授课链接。
 */

import { chapterKeyOf, chapterNoOf } from "./course-groups";
import { textbooks } from "./courses.config";
import type { CourseMeta, TextbookGroup } from "./courses.config";
import { escapeHtml } from "./search";

export interface PickerElements {
  /** 分册 chips 容器 */
  books: HTMLElement;
  /** 章节下拉 */
  chapter: HTMLSelectElement;
  /** 关键词输入框 */
  search: HTMLInputElement;
  /** 课件列表 */
  list: HTMLElement;
  /** 隐藏的当前课件 slug */
  course: HTMLInputElement;
}

interface PickerState {
  /** 当前分册 slug；空串表示全部 */
  book: string;
  /** `all` / 章号 / `other` */
  chapter: string;
  /** 关键词 */
  query: string;
}

/**
 * 有课件的分册。
 *
 * @returns 分册列表（保持教材顺序）
 */
const pickableGroups = (): TextbookGroup[] => textbooks.filter((group) => group.courses.length > 0);

/**
 * 当前筛选下的课件（保持教材顺序）。
 *
 * @param state - 筛选状态
 * @returns 命中的课件及其分册
 */
const filterCourses = (state: PickerState): { group: TextbookGroup; course: CourseMeta }[] =>
  pickableGroups()
    .filter((group) => !state.book || group.slug === state.book)
    .flatMap((group) =>
      group.courses
        .filter(
          (course) => state.chapter === "all" || chapterKeyOf(course, group) === state.chapter,
        )
        .map((course) => ({ group, course })),
    )
    .filter(({ course }) => {
      const keyword = state.query.trim().toLowerCase();
      if (!keyword) return true;

      return (
        course.title.toLowerCase().includes(keyword) ||
        course.tags.some((tag) => tag.toLowerCase().includes(keyword))
      );
    });

/**
 * 渲染分册 chips。
 *
 * @param ui - 选择器 DOM
 * @param state - 筛选状态
 */
const renderBooks = (ui: PickerElements, state: PickerState): void => {
  ui.books.innerHTML = [
    `<button type="button" class="teach-chip${state.book === "" ? " is-active" : ""}" data-book="">全部</button>`,
    ...pickableGroups().map(
      (group) =>
        `<button type="button" class="teach-chip${state.book === group.slug ? " is-active" : ""}" data-book="${group.slug}">${escapeHtml(group.shortName)}</button>`,
    ),
  ].join("");
};

/**
 * 渲染章节下拉：只有选定分册时可用（全部分册时章号会重）。
 *
 * @param ui - 选择器 DOM
 * @param state - 筛选状态（全部章节时会被拉回 `all`）
 */
const renderChapters = (ui: PickerElements, state: PickerState): void => {
  const group = pickableGroups().find((item) => item.slug === state.book);

  if (!group) {
    ui.chapter.disabled = true;
    ui.chapter.innerHTML = `<option value="all">全部章节</option>`;
    state.chapter = "all";

    return;
  }

  // 专题分组（如公开课）没有章目录：只保留「全部章节」，别再给一个「其他」筛选项
  if ((group.chapters ?? []).length === 0) {
    ui.chapter.disabled = true;
    ui.chapter.innerHTML = `<option value="all">全部章节</option>`;
    state.chapter = "all";

    return;
  }

  ui.chapter.disabled = false;

  const chapters = (group.chapters ?? []).map((item) => {
    const count = group.courses.filter((course) => chapterNoOf(course.chapter) === item.no).length;

    return `<option value="${item.no}"${state.chapter === String(item.no) ? " selected" : ""}>第 ${item.no} 章 ${escapeHtml(item.title)}${count > 0 ? ` · ${count} 门` : " · 暂无"}</option>`;
  });
  const rest = group.courses.filter((course) => chapterKeyOf(course, group) === "other").length;

  ui.chapter.innerHTML = [
    `<option value="all"${state.chapter === "all" ? " selected" : ""}>全部章节</option>`,
    ...chapters,
    ...(rest > 0
      ? [
          `<option value="other"${state.chapter === "other" ? " selected" : ""}>其他 · ${rest} 门</option>`,
        ]
      : []),
  ].join("");
};

/**
 * 渲染课件列表（带当前选中态）。
 *
 * @param ui - 选择器 DOM
 * @param state - 筛选状态
 */
const renderList = (ui: PickerElements, state: PickerState): void => {
  const items = filterCourses(state);
  const selected = ui.course.value;

  ui.list.innerHTML =
    items.length === 0
      ? `<p class="teach-empty">没有匹配的课件</p>`
      : items
          .map(
            ({ course }) =>
              `<button type="button" class="teach-item${course.slug === selected ? " is-active" : ""}" data-slug="${course.slug}" role="option" aria-selected="${course.slug === selected}">
                <span class="teach-item-chapter">${escapeHtml(course.chapter)}</span>
                <span class="teach-item-title">${escapeHtml(course.title)}</span>
              </button>`,
          )
          .join("");
};

/**
 * 初始化选择器并绑定交互。
 *
 * @param ui - 选择器涉及的 DOM
 * @param onChange - 选中项变化后的回调（同步页数提示与授课链接）
 * @returns `render()`：外部在弹窗打开时重排一次
 */
export const createCoursePicker = (
  ui: PickerElements,
  onChange: () => void,
): { render: () => void } => {
  const state: PickerState = {
    book: pickableGroups()[0]?.slug ?? "",
    chapter: "all",
    query: "",
  };

  /** 选中项不在当前筛选里时落到第一门，保证「去上课」总有目标 */
  const ensureSelection = (): void => {
    const items = filterCourses(state);

    if (items.some(({ course }) => course.slug === ui.course.value)) return;

    ui.course.value = items[0]?.course.slug ?? "";
  };

  const render = (): void => {
    renderBooks(ui, state);
    renderChapters(ui, state);
    ensureSelection();
    renderList(ui, state);
    onChange();
  };

  ui.books.addEventListener("click", (event) => {
    const chip = (event.target as Element | null)?.closest<HTMLElement>(".teach-chip");
    if (!chip) return;

    state.book = chip.dataset.book ?? "";
    state.chapter = "all";
    render();
  });

  ui.chapter.addEventListener("change", () => {
    state.chapter = ui.chapter.value;
    render();
  });

  ui.search.addEventListener("input", () => {
    state.query = ui.search.value;
    ensureSelection();
    renderList(ui, state);
  });

  ui.list.addEventListener("click", (event) => {
    const item = (event.target as Element | null)?.closest<HTMLElement>(".teach-item");
    if (!item) return;

    ui.course.value = item.dataset.slug ?? "";
    renderList(ui, state);
    onChange();
  });

  return { render };
};
