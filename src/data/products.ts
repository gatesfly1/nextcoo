/**
 * 商品数据（占位，可直接替换为 CMS / 接口返回）
 * 结构对齐 schema.org Product，便于生成 JSON-LD。
 *
 * 规格类信息（净含量、保质期、储存、产地、许可证、冲煮参数）统一从
 * @/content/facts 读取，价格与口味差异留在本文件。
 */

import { facts, minOrderQuantity } from "@/content/facts";

export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  /** 划线价（可选） */
  originalPrice?: number;
  /** 该规格下的差异描述 */
  note?: string;
  /** 该规格对应的净含量（缺省时用商品级 netContent） */
  netContent?: string;
};

export type Product = {
  slug: string;
  name: string;
  /** 短描述，用于卡片与 meta description */
  short: string;
  /** 完整描述 */
  description: string;
  /** 商品分类 */
  category: "碱面主食";
  price: number;
  originalPrice?: number;
  /** 计价单位，如 份 / 盒 */
  unit: string;
  /** 净含量 */
  netContent: string;
  /** 保质期 */
  shelfLife: string;
  /** 储存方式 */
  storage: string;
  /** 产地 */
  origin: string;
  /** 配料 / 规格表条目 */
  specs: { label: string; value: string }[];
  /** 卖点列表 */
  highlights: string[];
  /** 食用 / 冲煮方法 */
  howTo: string[];
  variants: ProductVariant[];
  /** 是否可全国发货 */
  nationwide: boolean;
  /** 是否为推荐商品 */
  featured?: boolean;
  /** 库存（占位） */
  stock: number;
  /** 视觉主题（用于 SVG 商品图降级方案） */
  visual: { base: string; broth: string; accent: string };
  /** 商品实拍图路径（public/img/products/ 下的文件） */
  image?: string;
  /** 详情长图（商品实拍原图）路径 */
  detailImages?: string[];
  /** 最小起订量（件）。0 或缺省表示不限 */
  minOrderQuantity?: number;
};

/**
 * 品牌通用包装详情长图（751×6998）：冲煮步骤 + 三款产品参数 + 生产许可证 + 工厂实拍。
 * 三款商品共用，牛杂面与海带面只引用这一份。
 */
const DETAIL_IMAGE = "/img/products/xiangyang-noodle-detail.jpg";

/** 牛肉面专属详情长图（751×8657）：额外含大块牛肉、醇厚牛油等牛肉面专属卖点，只在牛肉面页展示 */
const BEEF_DETAIL_IMAGE = "/img/products/xiangyang-beef-noodle-detail.jpg";

export const products: Product[] = [
  {
    slug: "xiangyang-beef-noodle",
    image: "/img/products/xiangyang-beef-noodle.jpg",
    detailImages: [BEEF_DETAIL_IMAGE, DETAIL_IMAGE],
    name: "襄阳牛肉面",
    short: `香辣牛油风味，大块真牛肉 + 劲爽碱面，${minOrderQuantity} 盒起售。`,
    description:
      `襄阳牛肉面，取 ${facts.noodleWeight.value}干碱水面条，配大块五小时慢火卤制牛肉、醇厚香辣牛油、调味粉包与蔬菜包。汤浓不见底，麻辣鲜香，是襄阳人一天的开场。`,
    category: "碱面主食",
    price: 12,
    unit: "盒",
    netContent: facts.netContent.value,
    shelfLife: facts.shelfLife.value,
    storage: facts.storage.value,
    origin: facts.origin.value,
    specs: [
      { label: "产品名称", value: "襄阳牛肉面" },
      { label: "口味", value: "香辣牛油风味" },
      { label: "包装内含", value: "牛肉包、牛油包、调味粉包、蔬菜包、干碱面" },
      { label: "面体类型", value: "干碱面（非油炸）" },
      { label: "生产许可证编号", value: facts.scLicense.value },
      { label: "产地", value: facts.origin.value },
      { label: "生产厂商", value: facts.manufacturer.value },
      {
        label: "营养成分（每 100 克）",
        value: "能量 1603 千焦（19%）、蛋白质 8.4 克（14%）、脂肪 15.7 克（26%）、碳水化合物 51.7 克（17%）、钠 1741 毫克（87%）",
      },
    ],
    highlights: [
      "大块真牛肉，南阳黄牛五小时慢火卤制",
      "劲爽碱面，久煮不烂、场面不糊",
      "醇厚香辣牛油，十余种香辛料，汤浓不见底",
      "面、牛肉、牛油、调味粉、蔬菜独立分装",
    ],
    howTo: [
      `第一步：将水烧开，加入面条大火煮 ${facts.cookMinutes.value}。`,
      "第二步：七成熟略带硬芯捞起，用水冲凉后放入碗中待用。",
      `第三步：依据个人口味加入调味料，放入 ${facts.cookWater.value} 左右水中煮沸 1 分钟。`,
      "第四步：将待用的面条放入汤料中煮至沸腾，也可依据个人口味酌量添加香菜、豆芽等，口味更佳。",
    ],
    variants: [
      {
        id: "3box",
        label: `${minOrderQuantity} 盒起售（${facts.boxNetWeight.value} × ${minOrderQuantity} 盒）`,
        price: 12,
        netContent: facts.netContent.value,
      },
    ],
    nationwide: true,
    featured: true,
    stock: 328,
    visual: { base: "#E8C88A", broth: "#C23A1C", accent: "#E6C452" },
    minOrderQuantity,
  },
  {
    slug: "xiangyang-offal-noodle",
    image: "/img/products/xiangyang-offal-noodle.jpg",
    detailImages: [DETAIL_IMAGE],
    name: "襄阳牛杂面",
    short: `牛杂浓汤风味，大块牛杂 + 劲爽碱面，${minOrderQuantity} 盒起售。`,
    description:
      `襄阳牛杂面，${facts.noodleWeight.value}干碱面配牛杂包、牛油包、调味粉包与蔬菜包。牛肚、牛筋、牛肺、牛肠多种部位入汤，汤头更浓，襄阳街边牛杂面的正统还原。`,
    category: "碱面主食",
    price: 12,
    unit: "盒",
    netContent: facts.netContent.value,
    shelfLife: facts.shelfLife.value,
    storage: facts.storage.value,
    origin: facts.origin.value,
    specs: [
      { label: "产品名称", value: "襄阳牛杂面" },
      { label: "口味", value: "牛杂浓汤风味" },
      { label: "包装内含", value: "牛杂包、牛油包、调味粉包、蔬菜包、干碱面" },
      { label: "面体类型", value: "干碱面（非油炸）" },
      { label: "生产许可证编号", value: facts.scLicense.value },
      { label: "产地", value: facts.origin.value },
      { label: "生产厂商", value: facts.manufacturer.value },
      {
        label: "营养成分（每 100 克）",
        value: "能量 1549 千焦（18%）、蛋白质 8.5 克（22%）、脂肪 14.4 克（10%）、碳水化合物 51.3 克（20%）、钠 1907 毫克（52%）",
      },
    ],
    highlights: [
      "大块牛杂，牛肚牛筋牛肺牛肠多种部位",
      "劲爽碱面，久煮不烂、劲道挂汁",
      "醇香牛油，牛杂自带胶质感，汤更浓",
      "面、牛杂、牛油、调味粉、蔬菜独立分装",
    ],
    howTo: [
      `第一步：将水烧开，加入面条大火煮 ${facts.cookMinutes.value}。`,
      "第二步：七成熟略带硬芯捞起，用水冲凉后放入碗中待用。",
      `第三步：依据个人口味加入调味料，放入 ${facts.cookWater.value} 左右水中煮沸 1 分钟。`,
      "第四步：将待用的面条放入汤料中煮至沸腾，也可依据个人口味酌量添加香菜、豆芽等，口味更佳。",
    ],
    variants: [
      {
        id: "3box",
        label: `${minOrderQuantity} 盒起售（${facts.boxNetWeight.value} × ${minOrderQuantity} 盒）`,
        price: 12,
        netContent: facts.netContent.value,
      },
    ],
    nationwide: true,
    featured: true,
    stock: 268,
    visual: { base: "#E8C88A", broth: "#C9822F", accent: "#E6C452" },
    minOrderQuantity,
  },
  {
    slug: "xiangyang-seaweed-noodle",
    image: "/img/products/xiangyang-seaweed-noodle.jpg",
    detailImages: [DETAIL_IMAGE],
    name: "襄阳海带面",
    short: `爽脆海带 + 劲爽碱面，牛骨浓汤暖胃，${minOrderQuantity} 盒起售。`,
    description:
      `襄阳海带面，${facts.noodleWeight.value}干碱面配爽脆海带与浓稠牛骨汤，咸鲜爽口、汤浓暖胃，是襄阳人冬天里的第一碗热汤。`,
    category: "碱面主食",
    price: 9,
    unit: "盒",
    netContent: facts.netContent.value,
    shelfLife: facts.shelfLife.value,
    storage: facts.storage.value,
    origin: facts.origin.value,
    specs: [
      { label: "产品名称", value: "襄阳海带面" },
      { label: "口味", value: "海带牛骨汤风味" },
      { label: "包装内含", value: "海带包、牛油包、调味粉包、蔬菜包、干碱面" },
      { label: "面体类型", value: "干碱面（非油炸）" },
      { label: "生产许可证编号", value: facts.scLicense.value },
      { label: "产地", value: facts.origin.value },
      { label: "生产厂商", value: facts.manufacturer.value },
    ],
    highlights: [
      "爽脆海带配浓稠牛骨汤，冬日暖身首选",
      "劲爽碱面，久煮不烂、劲道挂汁",
      "面、海带、牛油、调味粉、蔬菜独立分装",
      "9 元一盒，日常囤货压力更小",
    ],
    howTo: [
      `第一步：将水烧开，加入面条大火煮 ${facts.cookMinutes.value}。`,
      "第二步：七成熟略带硬芯捞起，用水冲凉后放入碗中待用。",
      `第三步：依据个人口味加入调味料，放入 ${facts.cookWater.value} 左右水中煮沸 1 分钟。`,
      "第四步：将待用的面条放入汤料中煮至沸腾，也可依据个人口味酌量添加香菜、豆芽等，口味更佳。",
    ],
    variants: [
      {
        id: "3box",
        label: `${minOrderQuantity} 盒起售（${facts.boxNetWeight.value} × ${minOrderQuantity} 盒）`,
        price: 9,
        netContent: facts.netContent.value,
      },
    ],
    nationwide: true,
    featured: true,
    stock: 412,
    visual: { base: "#E8C88A", broth: "#3F7A4E", accent: "#E6C452" },
    minOrderQuantity,
  },
];

export const categories = ["全部商品", "碱面主食"] as const;
export type Category = (typeof categories)[number];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeatured(limit = 4) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelated(slug: string, limit = 3) {
  const current = getProduct(slug);
  if (!current) return products.slice(0, limit);
  const sameCategory = products.filter((p) => p.slug !== slug && p.category === current.category);
  const others = products.filter((p) => p.slug !== slug && p.category !== current.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export const formatPrice = (n: number) => `¥${n.toFixed(2).replace(/\.00$/, "")}`;

/** 单盒价格文案，如 "12 元/盒"。文案引用价格时一律走这里，避免出现第二套数字 */
export function priceText(slug: string): string {
  const p = getProduct(slug);
  return p ? `${p.price} 元/${p.unit}` : "";
}

/** 整箱（起售量）价格文案，如 "36 元" */
export function boxPriceText(slug: string): string {
  const p = getProduct(slug);
  return p ? `${p.price * minOrderQuantity} 元` : "";
}
