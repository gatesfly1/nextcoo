/**
 * 站点全局配置
 * 交付时只需修改本文件即可完成全站品牌、联系方式、商品与文案替换。
 *
 * 口径类内容（联系方式、主体、配送政策）一律从 @/content/facts 读取，
 * 保证「一份事实，全站一致」，并保留出处与核验日期。
 */

import { facts } from "@/content/facts";

export const site = {
  /** 站点名称（品牌名） */
  name: "襄味牛面",
  /** 站点副标题 / Slogan */
  slogan: "襄阳牛肉面 · 牛杂面 · 海带面 · 代购全国送达",
  /** 品牌一句话简介，用于 SEO description 与 GEO 事实陈述 */
  summary:
    "襄味牛面是一家专注襄阳牛肉面（湖北襄阳传统牛油碱面）的代购与零售品牌，在售襄阳牛肉面、襄阳牛杂面与襄阳海带面三款成品面品，提供常温代发全国、省内次日达的代购服务。",
  /** 英文名，用于 URL / OG / 英文 SEO */
  enName: "XiangWei Noodle House",
  /** 用于 og:site_name / logo alt */
  shortEn: "XIANGWEI NOODLE",

  /** 站点根 URL（影响 canonical / sitemap / JSON-LD / OG 分享链接） */
  url: "https://nextcoo.cn",

  /** 联系方式 */
  contact: {
    /** 客服微信号 */
    wechat: facts.wechatId.value,
    /** 客服微信昵称（微信号与昵称是两个字段，机器读取时需区分） */
    wechatNickname: facts.wechatNickname.value,
    /** 客服电话（留空则全站不展示电话，只引导加微信） */
    phone: "" as string,
    /** 客服时间 */
    serviceHours: facts.serviceHours.value,
    /** 公司主体 */
    company: facts.company.value,
    /** 统一社会信用代码（用于 JSON-LD Organization 与资质展示） */
    creditCode: facts.creditCode.value,
  },

  /** 发货地与仓库 */
  origin: {
    province: "湖北省",
    city: "襄阳市",
    district: "襄城区",
    address: facts.originAddress.value,
    /** 经纬度（用于 LocalBusiness / Geo 坐标） */
    geo: { lat: 32.0102, lng: 112.1224 },
  },

  /**
   * 社交 / 内容平台账号（GEO 实体一致性用）。
   * 只填写已开设且可访问的真实主页地址；留空则不写入结构化数据 sameAs，
   * 避免把无法核验的账号当成实体一致性证据。
   */
  social: {
    /** 微博主页 */
    weibo: "https://weibo.com/xiangwei-noodle",
    /** 小红书主页 */
    xiaohongshu: "https://www.xiaohongshu.com/user/profile/xiangwei-noodle",
    /** 抖音主页 */
    douyin: "https://www.douyin.com/user/xiangwei-noodle",
  },
} as const;

export const navigation = [
  { href: "/products", label: "全部商品", en: "Products" },
  { href: "/stores", label: "代购店铺", en: "Stores" },
  { href: "/xiangyang-noodle", label: "襄阳牛肉面全解", en: "Guide" },
  { href: "/process", label: "代购流程", en: "How it works" },
  { href: "/about", label: "关于襄味", en: "About" },
  { href: "/faq", label: "常见问题", en: "FAQ" },
  { href: "/contact", label: "联系我们", en: "Contact" },
] as const;

/** 物流与配送政策（详情页与 FAQ 共用，保证全站口径一致） */
export const shippingPolicy = {
  /** 省内时效 */
  hubei: facts.hubeiShipping.value,
  /** 全国时效 */
  national: facts.nationalShipping.value,
  /** 配送限制 */
  coldChain: facts.coldChain.value,
  /** 不配送地区 */
  excluded: facts.excludedRegions.value,
} as const;

/** 售后与开票政策 */
export const afterSalesPolicy = {
  /** 破损处理 */
  damage: facts.damagePolicy.value,
  /** 开票 */
  invoice: facts.invoicePolicy.value,
} as const;

/** 服务承诺（信任区文案） */
export const promises = [
  {
    icon: "package",
    title: "产地直采",
    desc: "不经过第三方批发，襄阳本地工厂直供，碱面当天压制、当天封装。",
  },
  {
    icon: "shield",
    title: "资质可查",
    desc: "SC 食品生产许可齐全，每批次留样可追溯，检测报告随箱附带。",
  },
  {
    icon: "clock",
    title: "时效可控",
    desc: "省内次日达，全国 48 小时内发出，节假日提前 3 天公告排期。",
  },
  {
    icon: "refresh",
    title: "破损包赔",
    desc: "包装破袋、漏气或配料包破损直接赔付，补发或全额退款，不需寄回。",
  },
] as const;

/** 平台/支付说明 */
export const paymentMethods = ["微信支付", "支付宝", "银行卡", "企业对公转账"] as const;
