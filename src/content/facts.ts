/**
 * 事实唯一真源（Single Source of Truth）
 *
 * 全站出现的「可核验数值与口径」只在这里定义一次，
 * 页面、JSON-LD、llms.txt / llms-full.txt 全部从这里读取，
 * 任何一处改口径只需改本文件，由 scripts/check-facts.mjs 守住一致性。
 *
 * 每条事实都带：
 *  - sourceId：指向 src/content/sources.ts 中的来源
 *  - checkedAt：核验日期
 *
 * 新增事实的步骤：
 *  1. 先在 sources.ts 登记来源（外链必须是真实地址）
 *  2. 在 facts 中新增条目
 *  3. 需要在页面展示出处时，用 factEntries() 取带来源的条目
 */

import { sources, type SourceId } from "./sources";

export type Fact = {
  /** 展示用标签 */
  label: string;
  /** 事实值：全站唯一表示 */
  value: string;
  /** 证据来源 */
  sourceId: SourceId;
  /** 核验日期（YYYY-MM-DD） */
  checkedAt: string;
  /** 补充说明 */
  note?: string;
};

/** 起售量（件）。购物车与文案都从这里取，避免出现两套数字 */
export const minOrderQuantity = 3;

/** 最近一次集中核验日期 */
export const lastCheckedAt = "2026-12-27";

const factsDef = {
  // —— 商品规格（来源：生产方包装标示）——
  netContent: {
    label: "净含量",
    value: "面条 + 配料 192 克（面条 120 克）",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  noodleWeight: {
    label: "面条净重",
    value: "120 克",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  toppingWeight: {
    label: "配料净重",
    value: "72 克",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  boxNetWeight: {
    label: "单盒净重",
    value: "192 克",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  packCount: {
    label: "包装内含",
    value: "5 包独立分装：干碱面、牛油包、调味粉包、蔬菜包，加一款配料包（牛肉 / 牛杂 / 海带）",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  shelfLife: {
    label: "保质期",
    value: "12 个月",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  storage: {
    label: "储存方式",
    value: "阴凉干燥处避光常温存放，开封后请尽快食用",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  origin: {
    label: "产地",
    value: "湖北 襄阳",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  manufacturer: {
    label: "生产厂商",
    value: "湖北襄阳诸葛亮很忙食品有限公司",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  cookWater: {
    label: "冲煮用水量",
    value: "450ml",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },
  cookMinutes: {
    label: "煮面时长",
    value: "6-8 分钟",
    sourceId: "product-spec",
    checkedAt: "2026-12-27",
  },

  // —— 资质（来源：官方许可）——
  scLicense: {
    label: "食品生产许可证编号",
    value: "SC10742060760411",
    sourceId: "sc-license",
    checkedAt: "2026-12-27",
  },
  traceability: {
    label: "批次追溯",
    value: "每批次留样可追溯，出厂前提供第三方检测报告",
    sourceId: "sc-license",
    checkedAt: "2026-12-27",
  },

  // —— 配送与售后政策（来源：本站政策）——
  minOrderQuantityFact: {
    label: "起售量",
    value: `${minOrderQuantity} 盒`,
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  hubeiShipping: {
    label: "湖北省内时效",
    value: "湖北省内订单 16:00 前付款当日发出，省内次日达（襄阳/武汉等地最快 24 小时）",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  nationalShipping: {
    label: "全国时效",
    value: "全国其他地区常温商品 48 小时内发出，偏远地区（新疆、西藏、内蒙古部分区县）顺延 2-3 天",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  coldChain: {
    label: "配送范围",
    value: "三款面品均为常温代发，常温全国可发；湖北省内 16:00 前付款当日发出。",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  excludedRegions: {
    label: "不可达地区",
    value: "港澳台及部分偏远地区暂不发货，下单前可联系客服确认。",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  damagePolicy: {
    label: "破损处理",
    value: "签收后 24 小时内拍照反馈，直接补发或全额退款，无需寄回",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  invoicePolicy: {
    label: "开票",
    value: "电子普通发票 3 个工作日内通过客服微信发送；专用发票需提前提供开票资料",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },
  serviceHours: {
    label: "客服时间",
    value: "每日 09:00 - 22:00",
    sourceId: "site-policy",
    checkedAt: "2026-12-27",
  },

  // —— 主体资质（来源：登记信息）——
  company: {
    label: "运营主体",
    value: "襄阳漫溯网络工作室",
    sourceId: "company-registration",
    checkedAt: "2026-12-27",
  },
  creditCode: {
    label: "统一社会信用代码",
    value: "92420602MAERCYGG8K",
    sourceId: "company-registration",
    checkedAt: "2026-12-27",
  },
  originAddress: {
    label: "发货地",
    value: "湖北省襄阳市襄城区尹集乡紫薇园路023号襄水电商产业园226室",
    sourceId: "company-registration",
    checkedAt: "2026-12-27",
  },

  // —— 客服（来源：本站记录）——
  wechatId: {
    label: "客服微信号",
    value: "zsy80118",
    sourceId: "site-record",
    checkedAt: "2026-12-27",
  },
  wechatNickname: {
    label: "客服微信昵称",
    value: "盖茨飞",
    sourceId: "site-record",
    checkedAt: "2026-12-27",
  },

  // —— 品类（来源：公开资料）——
  categoryClassification: {
    label: "品类归属",
    value: "湖北省襄阳市传统地方风味小吃",
    sourceId: "category-definition",
    checkedAt: "2026-12-27",
  },

  // —— 品类规模（来源：官方公开报道）——
  xiangyangLocalShops: {
    label: "襄阳市牛肉面馆数量",
    value: "7600 余家",
    sourceId: "category-definition",
    checkedAt: "2026-12-31",
  },
  nationalStoreCount: {
    label: "全国实体门店数量",
    value: "超过 2.8 万家，带动就业超 15 万人",
    sourceId: "brand-scale-report",
    checkedAt: "2026-12-31",
  },
  brandValue: {
    label: "品牌价值评估",
    value: "2025 至 2026 年度评估为 269.58 亿元（武汉大学质量发展战略研究院）",
    sourceId: "brand-scale-report",
    checkedAt: "2026-12-31",
  },
} satisfies Record<string, Fact>;

/** 事实 ID 联合类型，由事实库实际内容推导 */
export type FactId = keyof typeof factsDef;

/** 事实唯一真源：键名保留字面量类型，取值按 Fact 读取 */
export const facts: Record<FactId, Fact> = factsDef;

/** 取事实值 */
export function fact(id: FactId): string {
  return facts[id].value;
}

/** 取事实条目（含来源），用于页面展示出处 */
export function factEntry(id: FactId) {
  const f = facts[id];
  return { id, ...f, source: sources[f.sourceId] };
}

/** 按顺序取出事实条目列表 */
export function factEntries(ids: readonly FactId[]) {
  return ids.map(factEntry);
}

/** 事实清单的机器可读形式，供 JSON 接口与校验脚本使用 */
export function factManifest() {
  return Object.entries(facts).map(([id, f]) => ({
    id,
    label: f.label,
    value: f.value,
    sourceId: f.sourceId,
    source: sources[f.sourceId],
    checkedAt: f.checkedAt,
    note: f.note,
  }));
}
