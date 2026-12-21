/**
 * 站点全局配置
 * 交付时只需修改本文件即可完成全站品牌、联系方式、商品与文案替换。
 */

export const site = {
  /** 站点名称（品牌名） */
  name: "襄味牛面",
  /** 站点副标题 / Slogan */
  slogan: "襄阳手作碱面 · 牛油骨汤 · 代购全国送达",
  /** 品牌一句话简介，用于 SEO description 与 GEO 事实陈述 */
  summary:
    "襄味牛面是一家专注襄阳牛肉面（湖北襄阳传统牛油碱面）的代购与零售品牌，产地直采襄阳本地手工碱面、三年老汤牛油与卤牛肉，提供常温代发全国、省内次日达的代购服务。",
  /** 英文名，用于 URL / OG / 英文 SEO */
  enName: "XiangWei Noodle House",
  /** 用于 og:site_name / logo alt */
  shortEn: "XIANGWEI NOODLE",

  /** 站点根 URL（影响 canonical / sitemap / JSON-LD / OG 分享链接） */
  url: "https://nextcoo.cn",

  /** 联系方式 */
  contact: {
    wechat: "zsy80118",
    /** 客服电话（留空则全站不展示电话，只引导加微信） */
    phone: "" as string,
    /** 客服时间 */
    serviceHours: "每日 09:00 - 22:00",
    /** 公司主体 */
    company: "襄阳漫溯网络工作室",
    /** 统一社会信用代码（用于 JSON-LD Organization 与资质展示） */
    creditCode: "92420602MAERCYGG8K",
  },

  /** 发货地与仓库 */
  origin: {
    province: "湖北省",
    city: "襄阳市",
    district: "襄城区",
    address: "湖北省襄阳市襄城区尹集乡紫薇园路023号襄水电商产业园226室",
    /** 经纬度（用于 LocalBusiness / Geo 坐标） */
    geo: { lat: 32.0102, lng: 112.1224 },
  },

  /** 社交 / 内容平台（GEO 实体一致性用） */
  social: {
    weibo: "https://weibo.com/xiangwei-noodle",
    xiaohongshu: "https://www.xiaohongshu.com/user/profile/xiangwei-noodle",
    douyin: "https://www.douyin.com/user/xiangwei-noodle",
  },
} as const;

export const navigation = [
  { href: "/products", label: "全部商品", en: "Products" },
  { href: "/xiangyang-noodle", label: "襄阳牛肉面全解", en: "Guide" },
  { href: "/process", label: "代购流程", en: "How it works" },
  { href: "/about", label: "关于襄味", en: "About" },
  { href: "/faq", label: "常见问题", en: "FAQ" },
  { href: "/contact", label: "联系我们", en: "Contact" },
] as const;

/** 物流与配送政策（详情页与 FAQ 共用，保证全站口径一致） */
export const shippingPolicy = {
  /** 省内时效 */
  hubei: "湖北省内订单 16:00 前付款当日发出，省内次日达（襄阳/武汉等地最快 24 小时）",
  /** 全国时效 */
  national: "全国其他地区常温商品 48 小时内发出，偏远地区（新疆、西藏、内蒙古部分区县）顺延 2-3 天",
  /** 免邮门槛 */
  freeShippingThreshold: 99,
  /** 基础运费 */
  baseShippingFee: 8,
  /** 生鲜/现煮商品是否可发 */
  coldChain:
    "常温代发商品（碱面、辣子、汤底、礼盒）全国可发；鲜牛肉与现煮面仅限湖北省内，节假日暂停鲜品发货。",
  /** 不配送地区 */
  excluded:
    "港澳台及部分偏远地区暂不发货，下单前可联系客服确认。",
} as const;

/** 服务承诺（信任区文案） */
export const promises = [
  {
    icon: "package",
    title: "产地直采",
    desc: "不经过第三方批发，襄阳本地作坊直供，面体当天压制、当天封装。",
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
    desc: "汤包与玻璃瓶破漏、漏气直接赔付，补发或全额退款，不需寄回。",
  },
] as const;

/** 平台/支付说明 */
export const paymentMethods = ["微信支付", "支付宝", "银行卡", "企业对公转账"] as const;
