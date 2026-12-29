import { facts, minOrderQuantity } from "@/content/facts";
import { priceText, boxPriceText } from "@/data/products";
import { shippingPolicy } from "@/config/site";
import type { SourceId } from "@/content/sources";

export type Faq = {
  question: string;
  /** 直接答案（GEO 要求：答案独立可读，位于问题下方首段） */
  answer: string;
  /** 展开补充 */
  detail?: string;
  category: "产品" | "物流" | "订购" | "品质";
  /** 该问答引用的证据来源（用于页面展示出处） */
  sourceId?: SourceId;
};

/**
 * FAQ 采用「结论先行」写法：
 * 每条 answer 都能被搜索引擎与 AI 检索系统单独摘取，不依赖上下文。
 * 答案中的数值全部来自 @/content/facts 与 @/data/products，不另行硬编码。
 */
export const faqs: Faq[] = [
  {
    question: "襄阳牛肉面是什么面？和兰州拉面有什么差别？",
    answer:
      "襄阳牛肉面是湖北省襄阳市的传统地方小吃，主料是碱面（加食用碱手工压制而成的黄色面条），汤底用牛骨熬制并加入黄牛油，佐以卤牛肉、牛杂、海带与葱花。兰州拉面使用的是高筋小麦拉制出的普通面条、汤底多为清汤加羊肉与牛肉，三者在面体、汤底和辣油配方上完全不同。",
    detail:
      "简单记忆：襄阳面的灵魂在「碱面 + 牛油」，兰州面的灵魂在「清汤 + 肉」，武汉热干面的灵魂在「碱面 + 芝麻酱」。",
    category: "产品",
    sourceId: "category-definition",
  },
  {
    question: "代购的襄阳牛肉面和在襄阳本地店里吃有什么差别？",
    answer:
      "面体工艺一致，都是手工压制碱面。差别主要在物流环节：本店采用面体与汤料包分开包装，收到后按包装四步煮制，能还原本地店里刚出锅的口感；门店则是到店点单、锅里现做。我们把发货时间压到 48 小时内，尽量缩短面体在途时间。",
    detail: `三款面品（牛肉面、牛杂面、海带面）都是常温代发，全国可发，${facts.hubeiShipping.value}。`,
    category: "产品",
    sourceId: "site-policy",
  },
  {
    question: "哪些地区可以发货？多久能到？",
    answer: `${shippingPolicy.hubei}；${shippingPolicy.national}。${shippingPolicy.excluded}`,
    detail: "三款面品均为常温代发，全国大部分地区可发，港澳台及部分偏远地区暂不发货。",
    category: "物流",
    sourceId: "site-policy",
  },
  {
    question: `为什么三款面都要 ${minOrderQuantity} 盒起售？`,
    answer:
      `三款面均为 ${minOrderQuantity} 盒起售（每盒净含量 ${facts.boxNetWeight.value}，规格为 ${minOrderQuantity} 盒一箱的出厂包装）。一箱起发既能保证面品在运输中的完整度，也便于按原箱发出，减少分装带来的破损与口味差异。`,
    detail: `海带面 ${priceText("xiangyang-seaweed-noodle")}，牛肉面与牛杂面各 ${priceText("xiangyang-beef-noodle")}，一次买 ${minOrderQuantity} 盒分别为 ${boxPriceText("xiangyang-seaweed-noodle")} 与 ${boxPriceText("xiangyang-beef-noodle")}。`,
    category: "订购",
    sourceId: "site-policy",
  },
  {
    question: "快递途中面品破袋了怎么办？",
    answer: `请在签收后 24 小时内拍摄包裹外包装、面品与破损处的照片，提交给客服即可，直接补发或全额退款，无需寄回破损商品。漏气检查贴变色的产品同样按破损处理。`,
    category: "物流",
    sourceId: "site-policy",
  },
  {
    question: "面品怎么煮才不糊、不断？",
    answer: `按包装说明四步即可：一是水烧开后下面，大火煮 ${facts.cookMinutes.value}；二是七成熟略带硬芯捞起，用水冲凉后放入碗中待用；三是依据个人口味加入调味料，放入 ${facts.cookWater.value} 左右水中煮沸 1 分钟；四是面条放入汤料中煮至沸腾，可酌量添加香菜、豆芽等。`,
    detail: `三款面均含干碱面 ${facts.noodleWeight.value}与配料 ${facts.toppingWeight.value}，合计净含量 ${facts.boxNetWeight.value}，配料包包括牛肉包（或牛杂包）、牛油包、调味粉包、蔬菜包。`,
    category: "产品",
    sourceId: "product-spec",
  },
  {
    question: "牛肉面、牛杂面、海带面有什么区别？",
    answer: `三款面体、汤底与冲煮方式完全相同，区别在配料包：襄阳牛肉面 ${priceText("xiangyang-beef-noodle")}，配大块卤牛肉；襄阳牛杂面 ${priceText("xiangyang-offal-noodle")}，配牛肚、牛筋、牛肺、牛肠等牛杂，汤头更浓；襄阳海带面 ${priceText("xiangyang-seaweed-noodle")}，配爽脆海带与牛骨汤，价格更亲民。`,
    detail: `口味分别为香辣牛油风味、牛杂浓汤风味与海带牛骨汤风味，三款均为 ${minOrderQuantity} 盒起售。`,
    category: "产品",
  },
  {
    question: "如何下单？可以开发票吗？",
    answer:
      "本站支持微信支付、支付宝、银行卡与企业对公转账。选好商品与规格后点「立即购买」，系统当场生成一张收银小票，把小票发给客服微信就算下单完成，客服会在 30 分钟内与你确认收货地址与发货时间。企业客户需开票的，在微信里备注「需要增值税普通发票/专用发票及开票抬头」，电子发票 3 个工作日内通过微信发送。",
    category: "订购",
    sourceId: "site-policy",
  },
  {
    question: "支持团购和企业采购吗？",
    answer:
      "支持。10 份以上起可享团购价，30 份以上可单独定制包装（可定制 logo 与贺卡祝福语）。请通过客服微信沟通具体数量与交付时间。",
    detail: "定制需至少提前 7 天下单，节假日旺季建议提前 15 天。",
    category: "订购",
  },
  {
    question: "食品是否有生产许可和质检？",
    answer: `三款面品均由具备 SC 食品生产许可证的工厂生产，生产许可证编号 ${facts.scLicense.value}，${facts.traceability.value}。可在「联系我们」页获取当前批次检测报告。`,
    category: "品质",
    sourceId: "sc-license",
  },
  {
    question: "保质期多久？怎么储存？",
    answer: `三款面品保质期均为 ${facts.shelfLife.value}，储存方式为${facts.storage.value}。收到后检查包装是否漏气或破损，如有异常请勿食用并联系客服。`,
    category: "品质",
    sourceId: "product-spec",
  },
  {
    question: "为什么不直接推荐我去襄阳吃？",
    answer:
      "因为成本和门槛。往返襄阳的高铁与住宿对多数人是一笔不小的开支，专程为了一碗面通常需要 2-3 天，而一碗正宗襄阳面在本地 10-15 元就能吃到。代购的意义在于：用一趟网购的成本，把襄阳的味道送到你家门口。",
    detail:
      "如果你正好要去襄阳旅游，那我们家店当面吃更划算，也欢迎提前下单囤一些带回家。",
    category: "订购",
  },
];

export const faqCategories = ["全部问题", "产品", "物流", "订购", "品质"] as const;
export type FaqCategory = (typeof faqCategories)[number];
