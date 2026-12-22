/** 章号工具：把课件的 `chapter` 字段（`§10.4`、`§2.2·2.3`、`第二章习题课`）对到教材目录的章号， 首页分组与「我要上课」弹窗的章节筛选共用这一套规则。 */

import type { CourseMeta, TextbookGroup } from "./courses.config";

const chineseDigits: Record<string, number> = {
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  七: 7,
  八: 8,
  九: 9,
};

/**
 * 把「十二」这类中文数字换成阿拉伯数字（只用于教材章号，够 1–13 用）。
 *
 * @param text - 中文数字
 * @returns 数字；认不出来时返回 null
 */
const chineseNumber = (text: string): number | null => {
  if (text === "十") return 10;

  const index = text.indexOf("十");

  if (index === -1) return chineseDigits[text] ?? null;

  const tens = index === 0 ? 1 : (chineseDigits[text.slice(0, index)] ?? 0);
  const ones = index === text.length - 1 ? 0 : (chineseDigits[text.slice(index + 1)] ?? 0);

  return tens * 10 + ones;
};

/**
 * 从「§10.4」「§2.2·2.3」里取章号；「第二章习题课」按第二章归组。
 *
 * @param chapter - 课件的章号字段
 * @returns 章号数字；取不到时返回 null
 */
export const chapterNoOf = (chapter: string): number | null => {
  const arabic = /^§(?<no>\d+)/u.exec(chapter)?.groups?.no;

  if (arabic) return Number(arabic);

  const chinese = /第(?<cn>[一二三四五六七八九十]+)章/u.exec(chapter)?.groups?.cn;

  return chinese ? chineseNumber(chinese) : null;
};

/**
 * 这门课件归到哪一章：章号在该分册目录里就归该章，否则归 `other`。
 *
 * @param course - 课件
 * @param group - 所属分册
 * @returns 章号字符串（如 `"2"`）或 `other`
 */
export const chapterKeyOf = (course: CourseMeta, group: TextbookGroup): string => {
  const no = course.chapterNo ?? chapterNoOf(course.chapter);

  // 章号只有与目录对得上才归章，否则进「其他」
  return no != null && (group.chapters ?? []).some((item) => item.no === no) ? String(no) : "other";
};
