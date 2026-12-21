/**
 * 商品数据（占位，可直接替换为 CMS / 接口返回）
 * 结构对齐 schema.org Product，便于生成 JSON-LD。
 */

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
  category: "碱面主食" | "调味底料" | "肉食卤味" | "礼盒伴手礼";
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
  /** 评分与评价数（GEO / 搜索结果富摘要） */
  rating: { value: number; count: number };
  /** 视觉主题（用于 SVG 商品图降级方案） */
  visual: { base: string; broth: string; accent: string };
  /** 商品实拍图路径（由 scripts/generate-images.mjs 生成） */
  image?: string;
};

export const products: Product[] = [
  {
    slug: "xiangyang-alkaline-noodle-1kg",
    image: "/img/products/xiangyang-alkaline-noodle-1kg.webp",
    name: "襄阳手工碱面 1kg（家庭装）",
    short: "非油炸常温碱面，家庭装 1kg，沸水 3 分钟即食，附襄阳冲煮说明。",
    description:
      "襄阳牛肉面的灵魂在于这碗碱面。选用湖北襄阳本地小麦粉，加食用碱水手工压制，面条呈自然淡金黄色，久煮不烂、入口有嚼劲。常温真空包装，不含防腐剂，沸水煮 3 分钟即可，搭配襄味牛油辣子与浓缩骨汤，可还原一碗地道襄阳牛肉面。",
    category: "碱面主食",
    price: 29.9,
    originalPrice: 35.9,
    unit: "袋",
    netContent: "1000g（500g × 2 袋）",
    shelfLife: "常温 12 个月",
    storage: "阴凉干燥避光处保存，开封后建议 30 天内食用",
    origin: "湖北省襄阳市襄城区",
    specs: [
      { label: "面体类型", value: "手工压制碱面（非油炸、非挂面）" },
      { label: "面粉产地", value: "湖北襄阳本地小麦粉" },
      { label: "面条直径", value: "约 2mm（襄阳标准细面）" },
      { label: "配料", value: "高筋小麦粉、食用碱、水" },
      { label: "包装方式", value: "真空铝箔袋，常温运输" },
    ],
    highlights: [
      "纯手工压制，不掺添加剂",
      "自然淡金色，久煮不糊不烂",
      "沸水 3 分钟即食，附冲煮比例卡",
    ],
    howTo: [
      "锅中加足量水，水开后下碱面，边煮边用筷子挑散。",
      "煮至 3 分钟、面条浮起且无硬芯，捞出装碗。",
      "加入 1 勺牛油辣子 + 半勺浓缩骨汤（可选），冲入 150ml 滚烫面汤即可。",
    ],
    variants: [
      { id: "1kg", label: "1kg 家庭装（2 袋）", price: 29.9, originalPrice: 35.9, netContent: "1000g（500g × 2 袋）" },
      { id: "2kg", label: "2kg 囤货装（4 袋）", price: 52.0, originalPrice: 67.8, note: "省 13.6 元", netContent: "2000g（500g × 4 袋）" },
      { id: "5kg", label: "5kg 商用装（10 袋）", price: 118.0, originalPrice: 149.5, note: "适合面馆商用", netContent: "5000g（500g × 10 袋）" },
    ],
    nationwide: true,
    featured: true,
    stock: 328,
    rating: { value: 4.9, count: 1268 },
    visual: { base: "#E8C88A", broth: "#C9822F", accent: "#C23A1C" },
  },
  {
    slug: "beef-tallow-chili-sauce-200g",
    image: "/img/products/beef-tallow-chili-sauce-200g.webp",
    name: "牛油辣子 200g（襄阳风味油辣子）",
    short: "襄阳牛油辣子，辣而不燥、色红油亮，一勺出襄阳味。",
    description:
      "襄阳牛肉面的味道有七成在这勺油辣子里。采用本地红辣椒与本地黄牛板油按古法熬制，辣椒与牛油一同慢火熬足 4 小时，色泽红亮、入口先是牛油香随后回辣。零添加防腐剂，冷藏保存可食用 60 天，可拌面、拌粉、蘸饺子、炒菜。",
    category: "调味底料",
    price: 26.0,
    unit: "瓶",
    netContent: "200g",
    shelfLife: "冷藏 60 天 / 常温 30 天",
    storage: "开封后请冷藏保存，食用前用干净干燥餐具取用",
    origin: "湖北省襄阳市襄城区",
    specs: [
      { label: "主要原料", value: "本地黄牛板油、本地红辣椒、食用盐、芝麻" },
      { label: "辣度", value: "中辣（可做微辣 / 重辣分装）" },
      { label: "加工工艺", value: "文火慢熬 4 小时" },
      { label: "包装", value: "玻璃瓶 + 密封圈 + 防漏塑封" },
    ],
    highlights: ["本地黄牛板油 + 本地红辣椒", "熬足 4 小时，辣而不燥", "玻璃瓶避光密封，锁住香气"],
    howTo: [
      "开盖后先闻香：应有明显的牛油香与焙辣椒香，无哈喇味。",
      "拌面：每人 1 小勺（15g）铺面，拌匀即可。",
      "佐餐：蘸饺子、拌凉皮、炒青菜均可。",
    ],
    variants: [
      { id: "200g", label: "200g 单瓶", price: 26.0, netContent: "200g（玻璃瓶）" },
      { id: "200g-2", label: "200g × 2 瓶", price: 48.0, note: "省 4 元", netContent: "400g（200g × 2 瓶）" },
      { id: "200g-4", label: "200g × 4 瓶（礼盒装）", price: 92.0, note: "送精美手提袋", netContent: "800g（200g × 4 瓶）" },
    ],
    nationwide: true,
    featured: true,
    stock: 512,
    rating: { value: 4.9, count: 942 },
    visual: { base: "#C23A1C", broth: "#8E1F0D", accent: "#E6C452" },
  },
  {
    slug: "beef-brine-sauce-300g",
    image: "/img/products/beef-brine-sauce-300g.webp",
    name: "襄阳卤牛肉 300g（真空即食）",
    short: "湖北黄牛腱子卤制 6 小时，真空即食，酱香微辣带回甘。",
    description:
      "选用湖北黄牛前腱（俗称「带筋腱子」），先焯后卤，全程只用八角、桂皮、香叶、白芷等传统香料，零添加防腐剂，低温慢卤 6 小时再收汁。切面纹理紧实、酱香微辣、回味带甜。可直接切盘佐酒，也可切丝盖面。",
    category: "肉食卤味",
    price: 68.0,
    originalPrice: 78.0,
    unit: "盒",
    netContent: "300g（真空）",
    shelfLife: "冷藏 30 天 / 冷冻 90 天",
    storage: "收到后请尽快冷藏，0-4℃ 冷藏保存，开袋后 3 天内食用完毕",
    origin: "湖北省襄阳市",
    specs: [
      { label: "原料", value: "湖北黄牛前腱（带筋腱子）" },
      { label: "卤制方式", value: "低温和味卤制 6 小时，无亚硝酸盐添加" },
      { label: "香料", value: "八角、桂皮、香叶、白芷、草果" },
      { label: "包装", value: "真空脱氧袋，附漏气检测贴" },
    ],
    highlights: ["黄牛腱子整块卤制，不拼肉", "真空即食，免处理", "可单吃 / 盖面 / 夹烧饼"],
    howTo: [
      "开袋后切片装盘，淋少许原卤或香醋即可。",
      "拌面：切丝铺在煮好的碱面上，浇一勺热牛油汤。",
      "如需热食，隔水复热 8 分钟即可。",
    ],
    variants: [
      { id: "300g", label: "300g 真空装", price: 68.0, originalPrice: 78.0, netContent: "300g（真空）" },
      { id: "500g", label: "500g 真空装", price: 108.0, originalPrice: 128.0, note: "省 20 元", netContent: "500g（真空）" },
    ],
    nationwide: true,
    featured: true,
    stock: 196,
    rating: { value: 4.8, count: 674 },
    visual: { base: "#8C3B22", broth: "#4E2013", accent: "#E8C88A" },
  },
  {
    slug: "beef-bone-broth-concentrate-2bags",
    image: "/img/products/beef-bone-broth-concentrate-2bags.webp",
    name: "襄阳浓缩骨汤 2 袋（免熬高汤）",
    short: "牛骨与黄牛油熬制浓缩，冷水兑汤 3 分钟出奶白骨汤底。",
    description:
      "真正决定襄阳牛肉面档次的是那锅汤。本品以牛筒骨、牛骨与黄牛油按比例熬制 12 小时后浓缩成膏，冷水兑开即为浓白骨汤，汤色奶白、味道醇厚不齁。1 袋兑 600ml 热水刚好是一人一碗的量。建议与牛油辣子、卤牛肉搭配还原完整襄阳牛肉面。",
    category: "调味底料",
    price: 45.0,
    unit: "盒",
    netContent: "2 袋 × 300g",
    shelfLife: "冷藏 45 天 / 冷冻 180 天",
    storage: "冷藏保存，冷冻可存更久；开封后请尽快使用",
    origin: "湖北省襄阳市",
    specs: [
      { label: "原料", value: "牛筒骨、牛骨、黄牛油" },
      { label: "熬制时间", value: "12 小时浓缩" },
      { label: "兑汤比例", value: "1 袋 : 600ml 热水（3 分钟）" },
      { label: "包装", value: "复合软袋，可冷藏 45 天" },
    ],
    highlights: ["不用熬，3 分钟出骨汤", "汤色奶白、厚重不齁", "2 袋约 6 碗量"],
    howTo: [
      "剪开一角倒入 600ml 热水，搅匀后静置 3 分钟。",
      "汤温保持 85℃ 以上风味最佳。",
      "加入 1 勺牛油辣子与 1 勺卤牛肉，即成一碗襄阳牛肉面。",
    ],
    variants: [
      { id: "2bags", label: "2 袋装（约 6 碗）", price: 45.0, netContent: "600g（300g × 2 袋）" },
      { id: "4bags", label: "4 袋装（约 12 碗）", price: 82.0, note: "省 8 元", netContent: "1200g（300g × 4 袋）" },
    ],
    nationwide: true,
    featured: true,
    stock: 241,
    rating: { value: 4.8, count: 811 },
    visual: { base: "#F0E6D2", broth: "#D8BE8E", accent: "#9A2C12" },
  },
  {
    slug: "xiangyang-breakfast-combo",
    image: "/img/products/xiangyang-breakfast-combo.webp",
    name: "襄阳早餐组合装（面 + 辣子 + 汤底 + 牛肉）",
    short: "一次配齐 4 件，一家人的襄阳早餐，8 分钟上桌。",
    description:
      "为第一次在家做襄阳牛肉面的人准备：1kg 手工碱面 + 200g 牛油辣子 + 浓缩骨汤 2 袋 + 卤牛肉 300g。开箱即可复刻襄阳小面馆的完整组合，官方推荐配方为「碱面 250g / 辣子 15g / 骨汤 300ml / 牛肉 80g」。",
    category: "碱面主食",
    price: 159.0,
    originalPrice: 168.9,
    unit: "套",
    netContent: "1kg 面 + 200g 辣子 + 600g 汤底 + 300g 牛肉",
    shelfLife: "按各商品独立标注",
    storage: "面、辣子常温；汤底冷藏；牛肉冷藏",
    origin: "湖北省襄阳市",
    specs: [
      { label: "组合内容", value: "手工碱面 1kg、牛油辣子 200g、浓缩骨汤 2 袋、卤牛肉 300g" },
      { label: "推荐配方", value: "面 250g / 辣子 15g / 骨汤 300ml / 牛肉 80g" },
      { label: "适合人数", value: "3-4 人份（约 4 碗）" },
      { label: "包装", value: "五层瓦楞礼盒 + 手提袋，可作送礼" },
    ],
    highlights: ["一次配齐，不用再凑单", "官方推荐配方比例", "礼盒包装可直接送人"],
    howTo: [
      "按包装上的「官方推荐配方」比例取用，首次建议从少到多加辣子。",
      "骨汤用 600ml 热水兑开，面另锅煮 3 分钟。",
      "碗底：骨汤 → 面 → 牛油辣子 → 牛肉片 → 葱花，冲入热汤拌匀。",
    ],
    variants: [
      { id: "combo-4", label: "4 件套（约 4 碗）", price: 159.0, originalPrice: 168.9, netContent: "2100g" },
      { id: "combo-8", label: "双人装 8 件套（约 8 碗）", price: 298.0, originalPrice: 337.8, note: "省 39.8 元", netContent: "4200g" },
    ],
    nationwide: true,
    featured: true,
    stock: 88,
    rating: { value: 5.0, count: 356 },
    visual: { base: "#E8C88A", broth: "#C9822F", accent: "#9A2C12" },
  },
  {
    slug: "xiangyang-city-gift-box",
    image: "/img/products/xiangyang-city-gift-box.webp",
    name: "襄阳城市伴手礼盒（面 + 黄酒 + 大头菜）",
    short: "襄阳三宝组合：碱面、石花黄酒、酱大头菜，送礼体面。",
    description:
      "把襄阳的滋味打包带回家。礼盒内含手工碱面 500g、荆楚黄酒（石花黄酒 375ml×2）、酱制大头菜 200g，附赠《襄阳面经》小册子介绍牛油面的历史与冲煮法。适合商务送礼、节日走动或给外地朋友尝鲜。",
    category: "礼盒伴手礼",
    price: 128.0,
    originalPrice: 158.0,
    unit: "盒",
    netContent: "500g 面 + 750ml 黄酒 + 200g 酱菜",
    shelfLife: "面 12 个月 / 黄酒 3 年 / 酱菜 6 个月",
    storage: "面常温避光；黄酒阴凉处密封；酱菜开封后冷藏",
    origin: "湖北省襄阳市",
    specs: [
      { label: "礼盒内容", value: "手工碱面 500g、石花黄酒 375ml×2、酱大头菜 200g、冲煮小册子" },
      { label: "黄酒品牌", value: "襄阳石花酒业，糯米酿造" },
      { label: "酱菜产地", value: "襄州区本地手工酱园" },
      { label: "礼盒尺寸", value: "34cm × 24cm × 11cm" },
      { label: "包装", value: "烫金硬质礼盒 + 提袋 + 贺卡" },
    ],
    highlights: ["襄阳三宝一次集齐", "烫金硬盒，可直接送人", "附赠面经小册子"],
    howTo: ["收到后核对清单，缺件拍照联系客服补发。", "面按包装说明冲煮；黄酒建议温饮；酱菜开袋即食。"],
    variants: [
      { id: "gift-1", label: "标准礼盒", price: 128.0, originalPrice: 158.0, netContent: "500g 面 + 750ml 黄酒 + 200g 酱菜" },
      { id: "gift-2", label: "双份黄酒加强版", price: 156.0, note: "黄酒 375ml×4", netContent: "500g 面 + 1500ml 黄酒 + 200g 酱菜" },
    ],
    nationwide: true,
    stock: 64,
    rating: { value: 4.7, count: 189 },
    visual: { base: "#E6C452", broth: "#C9822F", accent: "#2F574A" },
  },
  {
    slug: "xiangyang-fresh-cooked-noodle",
    image: "/img/products/xiangyang-fresh-cooked-noodle.webp",
    name: "襄阳现煮牛肉面（省内现煮代发）",
    short: "襄阳小面馆现做现煮，汤面分离打包，湖北省内次日达。",
    description:
      "襄阳本地合作小面馆出品：当锅下面、现煮现捞，汤与面分装防止坨化，配一碗现熬牛油辣子。仅限湖北省内配送，下单后由面馆现做，最快次日中午送达，适合在襄阳以外想吃「刚出锅」那一口的人群。",
    category: "碱面主食",
    price: 32.0,
    unit: "份",
    netContent: "面 350g + 汤 400ml + 辣子 15g",
    shelfLife: "当日食用最佳，建议 4 小时内吃完",
    storage: "收到后请在 4 小时内食用完毕，汤面分离状态下可存放 6 小时",
    origin: "湖北省襄阳市合作门店",
    specs: [
      { label: "默认配置", value: "细碱面 + 牛骨清汤 + 卤牛肉 40g + 油辣子 + 葱花 + 豆腐泡" },
      { label: "可选辣度", value: "微辣 / 中辣 / 重辣 / 不辣" },
      { label: "配送范围", value: "仅湖北省内（不含部分偏远区县）" },
      { label: "包装", value: "双层保温桶 + 汤面分离" },
      { label: "出餐时效", value: "每日 09:00 - 14:00 排单" },
    ],
    highlights: ["汤面分离，不坨不泡", "当日现做，牛肉给到 40g", "省内次日达"],
    howTo: [
      "收到后先拆汤碗封膜，3 分钟内食用最佳。",
      "面碗倒入汤，拌入辣子与牛肉即可。",
      "如需更热，可连碗隔水加热 3 分钟。",
    ],
    variants: [
      { id: "mild", label: "微辣", price: 32.0, netContent: "面 350g + 汤 400ml + 辣子 15g" },
      { id: "medium", label: "中辣（推荐）", price: 32.0, netContent: "面 350g + 汤 400ml + 辣子 15g" },
      { id: "hot", label: "重辣", price: 32.0, netContent: "面 350g + 汤 400ml + 辣子 15g" },
      { id: "no-spicy", label: "不辣（加牛肉）", price: 36.0, note: "加量牛肉", netContent: "面 350g + 汤 400ml + 辣子 15g + 牛肉 80g" },
    ],
    nationwide: false,
    stock: 45,
    rating: { value: 4.9, count: 528 },
    visual: { base: "#E8C88A", broth: "#B96A22", accent: "#C23A1C" },
  },
  {
    slug: "xiangyang-beef-offal-soup-pack",
    image: "/img/products/xiangyang-beef-offal-soup-pack.webp",
    name: "牛杂浓汤包 3 袋（襄阳牛杂面底料）",
    short: "牛肠牛肚牛筋熬制，襄阳牛杂面同款汤底，兑水即成。",
    description:
      "襄阳人早餐的第二选择是牛杂面。本品用牛肠、牛肚、牛筋与牛骨熬足 10 小时，浓缩成高汤包，兑开水即成浓厚牛杂汤。配 1kg 碱面与辣子，可做 4-5 碗牛杂面。真空软袋包装，冷藏保存 40 天。",
    category: "调味底料",
    price: 58.0,
    unit: "箱",
    netContent: "3 袋 × 300g",
    shelfLife: "冷藏 40 天 / 冷冻 180 天",
    storage: "冷藏保存，-18℃ 冷冻可存 6 个月",
    origin: "湖北省襄阳市",
    specs: [
      { label: "原料", value: "牛肠、牛肚、牛筋、牛骨" },
      { label: "熬制时间", value: "10 小时" },
      { label: "兑汤比例", value: "1 袋 : 500ml 热水" },
      { label: "包装", value: "复合软袋" },
    ],
    highlights: ["真牛杂，不是调味粉", "兑水即成浓厚牛杂汤", "约可做 4-5 碗"],
    howTo: ["1 袋兑 500ml 热水，搅匀煮沸 3 分钟。", "配 250g 碱面即可一碗牛杂面。"],
    variants: [
      { id: "3bags", label: "3 袋装", price: 58.0, netContent: "900g（300g × 3 袋）" },
      { id: "6bags", label: "6 袋装", price: 104.0, note: "省 12 元", netContent: "1800g（300g × 6 袋）" },
    ],
    nationwide: true,
    stock: 132,
    rating: { value: 4.7, count: 267 },
    visual: { base: "#C9822F", broth: "#7A4415", accent: "#E6C452" },
  },
];

export const categories = ["全部商品", "碱面主食", "调味底料", "肉食卤味", "礼盒伴手礼"] as const;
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
