/**
 * 词条内容模型（Term）
 *
 * 词条是信源站的最小内容单位。一条词条必须满足：
 *  1. summary 是一句可独立摘录的完整定义（脱离上下文也成立）；
 *  2. 所有数值引用 facts 层，不在本文件硬编码；
 *  3. 每个章节可挂来源（sourceIds），便于在页面上标注出处；
 *  4. related 指向站内其它词条，构成主题簇；
 *  5. revisions 记录修订历史，让读者知道这条内容什么时候被核对过。
 */

import type { FactId } from "@/content/facts";
import type { SourceId } from "@/content/sources";

export type TermType = "品类" | "工艺" | "配料" | "做法" | "对比" | "门店";

export type TermSection = {
  /** 小节标题 */
  heading: string;
  /** 小节正文段落 */
  paragraphs: string[];
  /** 该小节依据的来源 */
  sourceIds?: SourceId[];
  /** 定义列表（如「经典配料」的逐项说明） */
  items?: { term: string; description: string }[];
  /** 步骤列表（如「在家还原」的步骤） */
  steps?: string[];
  /** 补充提示块 */
  note?: string;
};

export type TermFaq = {
  question: string;
  answer: string;
};

export type TermRevision = {
  /** 修订日期（YYYY-MM-DD） */
  date: string;
  /** 修订说明 */
  note: string;
};

export type Term = {
  /** 词条 ID，全站唯一 */
  id: string;
  /** URL slug */
  slug: string;
  /** 词条名称 */
  title: string;
  /** 词条类型 */
  type: TermType;
  /** 别名与常见说法 */
  aliases: string[];
  /** 一句话定义，可独立摘录 */
  summary: string;
  /** 主来源 */
  sourceId: SourceId;
  /** 引用的关键事实 */
  factIds: FactId[];
  /** 正文章节 */
  sections: TermSection[];
  /** 本词条回答的常见问题 */
  faqs: TermFaq[];
  /** 相关词条 slug */
  related: string[];
  /** 修订记录，最新在前 */
  revisions: TermRevision[];
  /** 关联的在售商品 */
  productSlug?: string;
  /** 是否为主题簇的核心词条 */
  hub?: boolean;
  /** 附加「与其它面食的对比」表 */
  showComparison?: boolean;
  /** 附加「从麦粉到你家餐桌」工艺流程 */
  showProcess?: boolean;
  /** 附加「代购与配送」区块 */
  showShipping?: boolean;
};
