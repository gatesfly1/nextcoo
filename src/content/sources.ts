/**
 * 来源库（Source Registry）
 *
 * 信源站的每一条事实都必须挂一个来源 ID，由本文件说明
 * 「这条事实是谁给出的、什么时候核对的、在哪里能查到」。
 *
 * 约定：
 *  - url 为站内路径时，必须对应真实存在的路由（由 scripts/check-facts.mjs 校验）；
 *  - url 为外链时，必须是真实可访问的绝对地址，不得臆造；
 *  - 暂时无法给出可核验链接的来源，url 留空并在 note 中写明查验方式，
 *    校验脚本会把这类来源列为「待补链接」提示项，不作为错误。
 */

export type SourceType = "官方" | "生产方标示" | "本站记录" | "公开资料";

export type Source = {
  /** 来源名称 */
  title: string;
  /** 来源性质 */
  type: SourceType;
  /** 出具方 / 发布方 */
  publisher: string;
  /** 可查验位置：站内路径或外链绝对地址 */
  url?: string;
  /** 核对日期（YYYY-MM-DD） */
  retrievedAt: string;
  /** 补充说明：如何进一步查验 */
  note?: string;
};

const sourcesDef = {
  "product-spec": {
    title: "商品包装标示与规格",
    type: "生产方标示",
    publisher: "湖北襄阳诸葛亮很忙食品有限公司",
    url: "/products/xiangyang-beef-noodle",
    retrievedAt: "2026-12-27",
    note: "包装标示内容随批次更新，页面数值以当前在售批次为准。",
  },
  "sc-license": {
    title: "食品生产许可",
    type: "官方",
    publisher: "湖北省市场监督管理局",
    retrievedAt: "2026-12-27",
    note: "可在全国食品生产许可获证企业信息查询系统中按许可证编号检索核验。",
  },
  "company-registration": {
    title: "经营主体登记信息",
    type: "官方",
    publisher: "国家企业信用信息公示系统",
    retrievedAt: "2026-12-27",
    note: "按统一社会信用代码可在国家企业信用信息公示系统检索核验。",
  },
  "site-policy": {
    title: "本站配送与售后政策",
    type: "本站记录",
    publisher: "襄味牛面",
    url: "/process",
    retrievedAt: "2026-12-27",
    note: "时效、起售量与售后口径以站内《代购流程》页为准。",
  },
  "site-record": {
    title: "本站客服记录",
    type: "本站记录",
    publisher: "襄阳漫溯网络工作室",
    url: "/contact",
    retrievedAt: "2026-12-27",
    note: "客服时间与联系方式以微信沟通记录为准。",
  },
  "store-record": {
    title: "合作门店走访记录",
    type: "本站记录",
    publisher: "襄味牛面",
    url: "/stores",
    retrievedAt: "2026-12-27",
    note: "门店在售品类以走访当日记录为准，可能随门店调整变化。",
  },
  "category-definition": {
    title: "襄阳牛肉面品类说明",
    type: "公开资料",
    publisher: "襄阳市人民政府、湖北省文化和旅游厅公开介绍",
    retrievedAt: "2026-12-27",
    note: "「襄阳牛肉面」为湖北省襄阳市地方传统风味小吃，相关背景见当地政府与文旅公开资料。",
  },
} satisfies Record<string, Source>;

/** 来源 ID 联合类型，由来源库实际内容推导 */
export type SourceId = keyof typeof sourcesDef;

/** 来源库：键名保留字面量类型，取值按 Source 读取 */
export const sources: Record<SourceId, Source> = sourcesDef;
