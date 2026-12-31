/**
 * 词条库
 *
 * 每个词条是一段可被检索系统与 AI 独立引用的知识单元。
 * 数值一律引用 @/content/facts，来源一律引用 @/content/sources，
 * 新增词条时按本文件末尾的顺序加入 terms 数组即可。
 */

import { facts, minOrderQuantity } from "@/content/facts";
import type { Term, TermFaq } from "./types";

const CHECKED = "2026-12-27";

export const terms: Term[] = [
  {
    id: "term-xiangyang-beef-noodle",
    slug: "xiangyang-beef-noodle",
    title: "襄阳牛肉面",
    type: "品类",
    aliases: ["襄阳面", "襄阳牛油面", "襄阳小面", "襄面", "牛油面"],
    summary:
      "襄阳牛肉面是湖北省襄阳市的传统地方风味小吃。它以手工压制的碱面为主料，用牛骨熬制的高汤并调入黄牛油作汤底，配以卤牛肉、牛杂、海带、油辣子与葱花；特点是面体筋道、汤色浓白、牛油香醇而辣味温和。",
    sourceId: "category-definition",
    factIds: [
      "netContent",
      "packCount",
      "minOrderQuantityFact",
      "scLicense",
      "traceability",
      "hubeiShipping",
      "nationalShipping",
      "damagePolicy",
      "categoryClassification",
      "xiangyangLocalShops",
      "nationalStoreCount",
      "brandValue",
    ],
    sections: [
      {
        heading: "面、汤、辣：三样东西决定一碗面",
        paragraphs: [
          "襄阳牛肉面的复杂度不在配料，而在三样基础件：面、汤、辣。面是加了食用碱水手工压制的淡金黄色碱面，比普通挂面更筋道也更吸汤；汤是牛骨熬底、再化入黄牛油的浓白汤；辣是本地红辣椒与黄牛板油一同文火慢熬出来的油辣子，不是干辣椒面那种直接呛人的辣。",
          "把这三样分开看，就能解释它为什么既不像热干面那样靠酱料拌、也不像拉面那样靠清汤与肉浇头。一碗襄阳面的顺序是：先煮面，再煮汤料，最后把面放进汤里烫开拌匀。",
          "三样东西各自的工艺细节，拆成了三个独立词条：「襄阳碱面」讲面体，「牛油汤底与油辣子」讲汤与辣，「在家煮一碗襄阳牛肉面」讲吃法。",
        ],
        sourceIds: ["category-definition", "product-spec"],
      },
      {
        heading: "经典配料",
        paragraphs: [
          "一碗襄阳面上桌时，码在碗里的东西通常只有四样。",
        ],
        items: [
          {
            term: "卤牛肉",
            description: "黄牛腱子整块卤制，切片码在面上，酱香微辣带回甘。",
          },
          {
            term: "牛杂",
            description: "牛肠、牛肚、牛筋，襄阳人早餐的第二选择，可做牛杂面。",
          },
          {
            term: "海带",
            description: "爽脆海带吸足牛油汤，是襄阳人冬天里的第一碗热汤。",
          },
          {
            term: "葱花与油辣子",
            description: "最后撒一把葱花，一勺油辣子，趁热拌开。",
          },
        ],
        sourceIds: ["category-definition"],
      },
      {
        heading: "在家还原一碗襄阳牛肉面",
        paragraphs: [
          "收到面品后按四步还原，全程不需要额外配菜也能成碗。",
        ],
        steps: [
          "锅中加足量水烧至完全沸腾，碱面下锅后用筷子沿一个方向挑散，防止粘连。",
          `大火煮 ${facts.cookMinutes.value}，至七成熟略带硬芯，捞出用凉开水冲凉后放入碗中待用。`,
          `另取约 ${facts.cookWater.value} 水烧开，加入调味粉包煮沸 1 分钟，依次倒入牛油包与肉包。`,
          "把煮好的面条放入汤料中煮至沸腾，可按口味加香菜、豆芽，趁热拌开。",
        ],
        note: `包装推荐配方：干碱面 ${facts.noodleWeight.value} + 调味粉包、牛油包、蔬菜包各一份 + 牛肉包（或牛杂包、海带包）一份，汤水约 ${facts.cookWater.value}。这一份就是一碗完整的襄阳牛肉面。`,
        sourceIds: ["product-spec"],
      },
      {
        heading: "堂食的一碗，和到家的一碗",
        paragraphs: [
          "襄阳人把吃面叫「过早」，一碗堂食襄阳牛肉面的价格结构大致是：面 1.5 元、牛肉 3-5 元、牛油与辣子 1 元，汤底与配菜平摊 1-2 元，合计 10-15 元。这个价格决定了它很难成为全国性连锁快餐，却非常适合以产地代购的形式向外走——用一趟网购的成本，把襄阳的味道送到家门口。",
          "本站做的是成品面：把面体与汤料、牛油、调味粉、蔬菜、牛肉包分装，常温运输，到家按四步煮开。做的是「还原」而不是「复刻」，面体在途时间越短，还原度越高。",
        ],
        sourceIds: ["site-policy", "product-spec"],
      },
      {
        heading: "这碗面已经从街头小吃走到全国",
        paragraphs: [
          `襄阳牛肉面历经 300 余年传承，风味特征是「麻、辣、鲜、香」，现为湖北省襄阳市的地方风味小吃，获评湖北「十大楚菜名点」与「中国消费名品」。`,
          `规模上，襄阳市有牛肉面馆 ${facts.xiangyangLocalShops.value}，全国实体门店${facts.nationalStoreCount.value}；${facts.brandValue.value}。`,
          "从街头小店到中央厨房、从现煮堂食到预包装速食产品，襄阳牛肉面已经走出一条完整的产业链。本站做的正是这条链路最末端的一环：把预包装成品面送到外地人的厨房里。",
        ],
        sourceIds: ["category-definition", "brand-scale-report"],
      },
      {
        heading: "三个常被搞混的说法",
        paragraphs: [
          "第一，襄阳面不是「辣油面」。它的辣来自油辣子里的辣椒和牛油的融合，香先于辣到达口腔，辣度是可以靠调味包增减的。",
          "第二，襄阳面不是「牛肉汤面」。牛肉是码在面上的配料包，汤底是牛骨加牛油，襄阳人吃面时经常一碗面只要海带不要牛肉。",
          "第三，襄阳面和武汉热干面、兰州拉面用的都是面加调味，但不是同一种面。碱面加牛油汤是襄阳面的识别标志，详见「襄阳牛肉面与热干面、拉面的区别」。",
        ],
        sourceIds: ["category-definition"],
      },
    ],
    faqs: [
      {
        question: "襄阳牛肉面是什么面？和兰州拉面有什么差别？",
        answer:
          "襄阳牛肉面是湖北省襄阳市的传统地方小吃，主料是碱面（加食用碱手工压制而成的黄色面条），汤底用牛骨熬制并加入黄牛油，佐以卤牛肉、牛杂、海带与葱花。兰州拉面使用的是高筋小麦拉制出的普通面条、汤底多为清汤加羊肉与牛肉，三者在面体、汤底和辣油配方上完全不同。",
      },
      {
        question: "襄阳牛肉面在襄阳本地卖多少钱一碗？",
        answer:
          "襄阳牛肉面在本地属于低价早餐，堂食 10-15 元一碗，面 1.5 元、牛肉 3-5 元、牛油与辣子 1 元，汤底与配菜平摊 1-2 元。这也是它适合以产地代购形式走向全国的原因。",
      },
      {
        question: "襄阳牛肉面和武汉热干面、兰州拉面比，哪个更辣？",
        answer:
          "襄阳面的辣是牛油和辣椒融合出来的香辣，辣度靠调味包调节，不辣也能吃；热干面的辣来自辣椒油与芝麻酱，兰州拉面的辣来自油泼辣椒，属于纯粹香辣。不辣首选襄阳面，习惯重口辣油选热干面或拉面。",
      },
      {
        question: "襄阳牛肉面的保质期多久？",
        answer:
          `本站襄阳牛肉面保质期为 ${facts.shelfLife.value}，储存方式为${facts.storage.value}。收到后请检查包装是否漏气或破损。`,
      },
      {
        question: "代购和在襄阳本地店里吃有什么差别？",
        answer:
          "面体工艺一致，都是手工压制碱面。差别主要在物流环节：本店采用面体与汤料包分开包装，收到后按包装四步煮制，能还原本地店里刚出锅的口感；门店则是到店点单、锅里现做。",
      },
      {
        question: "为什么要 3 盒起售？",
        answer: `三款面均为 ${minOrderQuantity} 盒起售（每盒净含量 ${facts.boxNetWeight.value}，规格为 ${minOrderQuantity} 盒一箱的出厂包装）。一箱起发能保证面品在运输中的完整度，也便于按原箱发出，减少分装带来的破损与口味差异。`,
      },
    ],
    related: [
      "xiangyang-alkaline-noodle",
      "beef-tallow-broth",
      "cook-at-home",
      "xiangyang-offal-noodle",
      "xiangyang-seaweed-noodle",
      "xiangyang-vs-others",
      "xiangyang-noodle-shops",
    ],
    revisions: [
      { date: "2026-12-31", note: "补充官方公开报道的品牌规模数据，新增产业规模章节" },
      { date: "2026-12-28", note: "并入原「襄阳牛肉面全解」页正文：经典配料、在家还原步骤、对比表与工艺流程" },
      { date: CHECKED, note: "建立词条，定义、事实与来源全部接入事实层" },
    ],
    productSlug: "xiangyang-beef-noodle",
    hub: true,
    showComparison: true,
    showProcess: true,
    showShipping: true,
  },

  {
    id: "term-xiangyang-alkaline-noodle",
    slug: "xiangyang-alkaline-noodle",
    title: "襄阳碱面",
    type: "工艺",
    aliases: ["碱水面", "襄阳黄面", "黄面"],
    summary:
      "襄阳碱面是在小麦粉面团中兑入食用碱水压制而成的面条，呈自然淡金黄色。相比普通挂面，碱面更筋道、吸汤，且久煮不易糊化，是襄阳牛肉面有别于其他面食的关键。",
    sourceId: "product-spec",
    factIds: ["noodleWeight", "cookMinutes", "cookWater", "netContent"],
    sections: [
      {
        heading: "碱水到底改变了什么",
        paragraphs: [
          "食用碱（碳酸钠）会破坏面粉中的蛋白质结构，让面团更劲道、面条更黄。这带来两个直接结果：面条挂汤能力更强，入口有「牙签感」；煮面时的汤更浑厚。",
          "襄阳碱面通常切到约 2 毫米，比武汉热干面的面更粗一点，比兰州拉面细一点。这个粗细不是为了好看，而是为了在牛油汤里挂住汤又不至于夹生。",
        ],
        sourceIds: ["product-spec", "category-definition"],
      },
      {
        heading: "从麦粉到一把面",
        paragraphs: [
          "第一步是本地高筋小麦粉按古法比例兑入食用碱水，脚踩或机器压制成面坯；第二步面坯经压面机反复压制，切成约 2 毫米细面并抖散避免粘连；第三步低温晾干至含水量达标后真空封装。",
          "本站在售的成品面，每盒含干碱面 120 克与配料 72 克，合计净含量 192 克，均为非油炸干碱面。",
        ],
        sourceIds: ["product-spec"],
      },
      {
        heading: "煮碱面的两个要点",
        paragraphs: [
          `一是必须水完全沸腾后再下锅，并且沿一个方向挑散，否则面条会互相粘连、汤会发糊。煮面时长 ${facts.cookMinutes.value}，捞出时留一点硬芯。`,
          "二是捞出后用凉开水冲一次再入碗，这样面不会在等待汤底的过程中继续吸水变烂。这是襄阳面馆和家里煮面最大的差别之一。",
        ],
        sourceIds: ["product-spec"],
      },
    ],
    faqs: [
      {
        question: "襄阳碱面和普通挂面有什么区别？",
        answer:
          "碱面是在面团中兑入食用碱水压制而成的，面条呈淡金黄色，比普通挂面更筋道、吸汤，久煮也不易糊化。普通挂面颜色偏白、蛋白质结构未被碱改变，煮久容易烂且挂汤能力弱。",
      },
      {
        question: "为什么煮襄阳面要先过一遍凉水？",
        answer:
          "碱面煮到七成熟略带硬芯时捞出，用凉开水冲凉，可以终止余温继续加热，避免面在汤里泡烂。面馆现做时是点水捞面，家里照做效果一样。",
      },
    ],
    related: ["xiangyang-beef-noodle", "beef-tallow-broth", "cook-at-home"],
    revisions: [{ date: CHECKED, note: "建立词条" }],
  },

  {
    id: "term-beef-tallow-broth",
    slug: "beef-tallow-broth",
    title: "牛油汤底与油辣子",
    type: "配料",
    aliases: ["襄阳牛油", "油辣子", "牛油包", "襄阳辣油"],
    summary:
      "襄阳面的汤底用牛骨熬汤并调入黄牛油，油辣子由本地红辣椒与本地黄牛板油一同下锅文火慢熬 4 小时而成。牛油香比辣味更早抵达，是襄阳面区别于其它面食的核心特征。",
    sourceId: "product-spec",
    factIds: ["packCount", "shelfLife", "storage"],
    sections: [
      {
        heading: "汤底里的牛油是主角",
        paragraphs: [
          "襄阳牛肉面的汤底与其他地方的关键差别在于黄牛油。牛油在锅里化开后构成汤底的底味，再配上独立包装的调味粉包一起煮开，汤色奶白，入口先是浓郁的油脂香，随后是调味料的厚重感。",
          "与麻辣烫式重辣重油不同，襄阳面的辣是「香」的。和武汉热干面的芝麻酱、兰州拉面的清汤相比，牛油汤是襄阳面唯一无法被替代的部分。",
        ],
        sourceIds: ["product-spec", "category-definition"],
      },
      {
        heading: "油辣子是慢火熬出来的",
        paragraphs: [
          "油辣子由本地红辣椒与本地黄牛板油一同下锅，文火慢熬 4 小时。熬制过程中辣椒的焦香与牛油的脂香充分融合，成品色泽红亮、油面微微挂稠，随牛油包一同装进面盒里。",
          "一碗面的辣度取决于调味包的量而不取决于辣椒的量。第一次吃建议从半勺开始，加到一勺就已经是襄阳小面馆的标准口味。",
        ],
        sourceIds: ["product-spec"],
      },
      {
        heading: "为什么牛油和调味粉要分开装",
        paragraphs: [
          "牛油怕氧化，调味粉怕受潮。分装才能在常温运输中各自保持状态：牛油包保持香气和质地，调味粉包保持干爽不结块。",
          `本站成品面共 ${facts.packCount.value}，其中牛油包与调味粉包独立分装，这是还原汤底浓度与香辣度的前提。`,
        ],
        sourceIds: ["product-spec"],
      },
    ],
    faqs: [
      {
        question: "襄阳面的辣度可以调吗？",
        answer:
          "可以。辣味主要来自调味粉包与油辣子的用量，而不是辣椒本身的量。煮汤时先少放、尝过再补，就能控制在自己能接受的范围内。",
      },
      {
        question: "牛油包和调味粉包有什么区别？",
        answer:
          "牛油包是本地黄牛板油与辣椒文火慢熬 4 小时熬成的油辣子，提供汤底的油脂香与辣度；调味粉包提供咸鲜与复合香料味。两者分开包装是为了避免牛油氧化和调味粉受潮。",
      },
    ],
    related: ["xiangyang-beef-noodle", "xiangyang-alkaline-noodle", "cook-at-home"],
    revisions: [{ date: CHECKED, note: "建立词条" }],
  },

  {
    id: "term-cook-at-home",
    slug: "cook-at-home",
    title: "在家煮一碗襄阳牛肉面",
    type: "做法",
    aliases: ["襄阳牛肉面怎么煮", "襄阳面煮法", "襄阳牛肉面家常做法"],
    summary:
      "收到襄阳牛肉面后，用一包面、一包牛油、一包调味粉和约 450ml 水，就能还原一碗汤浓不见底的襄阳面。全过程四步，不额外配菜也能成碗。",
    sourceId: "product-spec",
    factIds: ["cookWater", "cookMinutes", "noodleWeight", "toppingWeight", "boxNetWeight", "packCount"],
    sections: [
      {
        heading: "四步还原",
        paragraphs: [
          "第一步：锅中加足量水烧至完全沸腾，碱面下锅后用筷子沿一个方向挑散，防止粘连。",
          "第二步：大火煮 6-8 分钟，至七成熟略带硬芯，捞出用凉开水冲凉后放入碗中待用。",
          "第三步：另取约 450ml 水烧开，加入调味粉包煮沸 1 分钟，依次倒入牛油包与肉包。",
          "第四步：把煮好的面条放入汤料中煮至沸腾，可按口味加香菜、豆芽，趁热拌开。",
        ],
        sourceIds: ["product-spec"],
      },
      {
        heading: "一份的用量",
        paragraphs: [
          `干碱面 ${facts.noodleWeight.value}，配料 ${facts.toppingWeight.value}，合计净含量 ${facts.boxNetWeight.value}；汤水约 ${facts.cookWater.value}。`,
          `包装内共 ${facts.packCount.value}。`,
        ],
        sourceIds: ["product-spec"],
      },
      {
        heading: "最常见的三个翻车点",
        paragraphs: [
          "面煮过头。碱面虽然耐煮，但久煮会让面体吸水过多、口感发塌。宁可七成熟捞出，回汤里再烫几秒即可。",
          "汤没煮够。牛油包和调味粉必须煮到完全化开、汤色转白，半生不化会让油花浮在汤面上。",
          "牛油一次倒太多。牛油包的量按包装说明来，想更香可以补半勺，但一次倒完容易腻。",
        ],
        sourceIds: ["product-spec"],
      },
    ],
    faqs: [
      {
        question: "襄阳牛肉面怎么煮才不糊、不断？",
        answer:
          `按包装说明四步即可：一是水烧开后下面，大火煮 ${facts.cookMinutes.value}；二是七成熟略带硬芯捞起，用水冲凉后放入碗中待用；三是依据个人口味加入调味料，放入 ${facts.cookWater.value} 左右水中煮沸 1 分钟；四是面条放入汤料中煮至沸腾，可酌量添加香菜、豆芽等。`,
      },
      {
        question: "需要多少水？",
        answer: `约 ${facts.cookWater.value}。水太少汤会挂不住面，水太多则牛油香被稀释，汤色不如襄阳店里的浓白。`,
      },
      {
        question: "煮好的面可以放一会儿再吃吗？",
        answer:
          "不建议。碱面捞出后已经在汤里继续吸水，放置越久越糊。煮好后趁热拌开、尽快食用，这是碱面和普通挂面最实际的差别。",
      },
    ],
    related: ["xiangyang-beef-noodle", "xiangyang-alkaline-noodle", "beef-tallow-broth"],
    revisions: [{ date: CHECKED, note: "建立词条" }],
  },

  {
    id: "term-xiangyang-offal-noodle",
    slug: "xiangyang-offal-noodle",
    title: "襄阳牛杂面",
    type: "品类",
    aliases: ["牛杂面", "襄阳牛杂", "牛杂粉面"],
    summary:
      "襄阳牛杂面是襄阳牛肉面的牛杂版本，以牛肚、牛筋、牛肺、牛肠等多种部位入汤，汤头比纯牛肉面更浓，是襄阳街边牛杂面的正统还原。",
    sourceId: "product-spec",
    factIds: ["netContent", "shelfLife", "minOrderQuantityFact", "scLicense"],
    sections: [
      {
        heading: "牛杂面是襄阳人早餐的第二选择",
        paragraphs: [
          "襄阳街头的面馆通常同时卖牛肉面与牛杂面。牛杂面的汤头更浓：牛肚、牛筋、牛肺、牛肠在长时间熬煮后释放胶质，汤色更稠，挂在面上的挂汁感更重。",
          "牛杂面的另一层味道来自牛油。牛油遇热化开后与牛杂的油脂香叠在一起，香得比牛肉面更厚，辣度反而被衬得温和。",
        ],
        sourceIds: ["product-spec", "category-definition"],
      },
      {
        heading: "袋装版本与堂食的差别",
        paragraphs: [
          "堂食牛杂面是现点现做，牛杂需要时间软烂；成品面用的是已经处理好、可直接入汤的牛杂包，差别主要在口感层次上。",
          `本站牛杂面每盒净含量 ${facts.netContent.value}，与牛肉面、海带面共用同一套面体与汤底料包，差别只在配料包。`,
        ],
        sourceIds: ["product-spec"],
      },
    ],
    faqs: [
      {
        question: "襄阳牛杂面和襄阳牛肉面有什么区别？",
        answer:
          "面体、汤底与冲煮方式完全相同，区别只在配料包：牛肉面配大块卤牛肉，牛杂面配牛肚、牛筋、牛肺、牛肠等牛杂，汤头更浓。",
      },
      {
        question: "牛杂面为什么更香？",
        answer:
          "牛杂中的牛肚、牛筋在熬煮后释放胶质，汤色更稠、挂汁更重；牛油的油脂香再与牛杂本身的油脂香叠加，香得更厚。",
      },
    ],
    related: ["xiangyang-beef-noodle", "beef-tallow-broth", "cook-at-home"],
    revisions: [{ date: CHECKED, note: "建立词条" }],
    productSlug: "xiangyang-offal-noodle",
  },

  {
    id: "term-xiangyang-seaweed-noodle",
    slug: "xiangyang-seaweed-noodle",
    title: "襄阳海带面",
    type: "品类",
    aliases: ["海带面", "襄阳海带汤面"],
    summary:
      "襄阳海带面是襄阳牛肉面的海带版本，以爽脆海带配浓稠牛骨汤，咸鲜爽口、汤浓暖胃，是襄阳人冬天里的第一碗热汤。",
    sourceId: "product-spec",
    factIds: ["netContent", "shelfLife", "minOrderQuantityFact", "scLicense"],
    sections: [
      {
        heading: "一碗汤先于一碗面",
        paragraphs: [
          "海带面在襄阳更像是汤面：吃的是那口热汤。爽脆海带吸足牛油汤后入口，先尝到咸鲜，再是牛油香，最后才是辣。",
          "在襄阳，海带面是冬天的高频选择。一碗牛肉面解决的是体力，一碗海带面解决的是暖。",
        ],
        sourceIds: ["product-spec", "category-definition"],
      },
      {
        heading: "规格与性价比",
        paragraphs: [
          `本站海带面每盒净含量 ${facts.netContent.value}，面体、汤底料包与另外两款完全一致，差别只在配料包与价格——它是三款里价格最低的一款，也是日常囤货压力最小的选择。`,
          `保质期 ${facts.shelfLife.value}，常温代发，全国可发。`,
        ],
        sourceIds: ["product-spec", "site-policy"],
      },
    ],
    faqs: [
      {
        question: "襄阳海带面为什么这么便宜？",
        answer:
          "三款面的面体与汤底料包完全相同，海带面不额外配肉包，配料成本更低，所以价格也更低。它是三款里日常囤货压力最小的选择。",
      },
      {
        question: "海带面和牛肉面哪个更适合冬天？",
        answer:
          "海带面。牛骨汤加牛油本身热量高，海带吸汤后入口是热汤暖胃的感觉，襄阳人冬天早晨第一碗通常就是它。",
      },
    ],
    related: ["xiangyang-beef-noodle", "beef-tallow-broth", "cook-at-home"],
    revisions: [{ date: CHECKED, note: "建立词条" }],
    productSlug: "xiangyang-seaweed-noodle",
  },

  {
    id: "term-xiangyang-vs-others",
    slug: "xiangyang-vs-others",
    title: "襄阳牛肉面与热干面、拉面的区别",
    type: "对比",
    aliases: ["襄阳面和热干面区别", "襄阳牛肉面和兰州拉面", "襄阳面武汉面对比"],
    summary:
      "襄阳牛肉面、武汉热干面、兰州拉面三者都是「面加调味」，但差别几乎全部落在面体与汤底上：襄阳是碱面加牛油浓汤，热干面是碱面加油泼芝麻酱拌食，拉面是普通拉制面加清汤浇头。",
    sourceId: "category-definition",
    factIds: ["categoryClassification"],
    sections: [
      {
        heading: "三张表看清差别",
        paragraphs: [
          "面体上，襄阳面与热干面都是碱面，热干面的面更细更短；兰州拉面是高筋小麦拉出的普通白面。",
          "汤底上，襄阳是牛骨高汤加黄牛油，热干面干脆没有汤、靠芝麻酱与萝卜丁拌食，拉面是清汤为主，牛肉羊肉单浇。",
          "辣味来源上，襄阳是牛油包与调味粉包的香辣，拉面是油泼辣椒的纯粹香辣，热干面是辣椒油加芝麻酱。",
        ],
        sourceIds: ["category-definition"],
      },
      {
        heading: "怎么选",
        paragraphs: [
          "想要香醇浓汤、想要牛油香、想要牛肉或牛杂，选襄阳面。",
          "想要拌食、想要芝麻酱香、想要便宜快速的热早餐，选热干面。",
          "想要清汤、要单浇的肉片和蒜苗、想要西北口味，选拉面。",
          "三者在襄阳之外都不是全国性的连锁快餐价格带，但襄阳面是三者中最适合常温代购的——因为牛油汤的香气在密闭分装里能保持得比芝麻酱和清汤更久。",
        ],
        sourceIds: ["category-definition", "product-spec"],
      },
      {
        heading: "常见的误认来源",
        paragraphs: [
          "把热干面认成襄阳面，多半是看到了「碱面」两个字。但两者的关键差别在汤：热干面没有汤，是拌的；襄阳面的汤底是牛骨加牛油，入口先是一层油香。",
          "把襄阳面认成牛肉面盖浇饭之类的快餐面，通常是因为看到了牛肉块。但襄阳面的牛肉是码在面上的配料，不是浇在面上的酱。",
        ],
        sourceIds: ["category-definition"],
      },
    ],
    faqs: [
      {
        question: "襄阳牛肉面和武汉热干面哪个更好吃？",
        answer:
          "看想要什么。热干面是拌食，芝麻酱加萝卜丁加辣椒油，全部拌在面上，吃的是酱香与面的干爽；襄阳面是汤面，牛骨汤加黄牛油，配卤牛肉、牛杂或海带，吃的是汤与油香。喜欢重口拌面选热干面，喜欢浓汤暖胃选襄阳面。",
      },
      {
        question: "襄阳牛肉面和兰州拉面的汤哪个更浓？",
        answer:
          "襄阳面的汤更浓。牛骨熬底并调入黄牛油，汤色奶白、油香明显；兰州拉面以清汤为主，牛肉或羊肉单浇，汤本身清而不厚。",
      },
    ],
    related: ["xiangyang-beef-noodle", "xiangyang-alkaline-noodle", "beef-tallow-broth"],
    revisions: [{ date: CHECKED, note: "建立词条" }],
  },

  {
    id: "term-xiangyang-noodle-shops",
    slug: "xiangyang-noodle-shops",
    title: "襄阳本地面馆名录",
    type: "门店",
    aliases: ["襄阳面馆", "襄阳牛肉面店", "襄阳本地面馆推荐"],
    summary:
      "本站走访记录的部分襄阳本地面馆，堂食现做，可代购热面到外地。这类店铺商品不在线标价，购买前需联系客服确认款式、数量、辣度与配送方式。",
    sourceId: "store-record",
    factIds: [
      "minOrderQuantityFact",
      "hubeiShipping",
      "nationalShipping",
      "xiangyangLocalShops",
      "nationalStoreCount",
    ],
    sections: [
      {
        heading: "我们记录了什么",
        paragraphs: [
          "走访记录以「这碗面能不能还原、能不能送到外地」为标准：面体是不是碱面现压、汤底是不是牛骨加牛油、店里支不支持按口味下单、能不能安排配送到外地。",
          `襄阳本地牛肉面馆规模很大：襄阳市有牛肉面馆 ${facts.xiangyangLocalShops.value}，全国实体门店${facts.nationalStoreCount.value}（襄阳市人民政府与湖北省人民政府门户公开报道）。本页收录的只是本站走访记录过的一部分，不代表全部。`,
          "记录会随门店调整而变化，页面上每条记录都标注了核验日期。代购成品面与门店现做的区别见「堂食的一碗，和到家的一碗」。",
        ],
        sourceIds: ["store-record", "site-policy", "category-definition"],
      },
      {
        heading: "代购流程",
        paragraphs: [
          `门店商品不在线标价。下单前需联系客服确认款式、数量、辣度与配送方式，由客服与店家用微信直接对接。`,
          `付款后进入分装与发运环节，${facts.hubeiShipping.value}。`,
        ],
        sourceIds: ["site-policy"],
      },
    ],
    faqs: [
      {
        question: "代购店家的面和在售成品面有什么区别？",
        answer:
          "代购店家的是店里现做的热面，口味按你的要求点，但跨城运输限制多、时效不可控；在售成品面是产地工厂统一规格、常温全国代发，品质与时效都更稳定。",
      },
      {
        question: "面馆信息多久更新一次？",
        answer:
          "以走访当日记录为准，页面上标注了核验日期。门店调整营业时间或品类后，下次走访会更新记录并同步修改核验日期。",
      },
      {
        question: "襄阳本地还有哪些牛肉面馆？数量有多少？",
        answer: `襄阳市牛肉面馆 ${facts.xiangyangLocalShops.value}，全国实体门店${facts.nationalStoreCount.value}（襄阳市人民政府与湖北省人民政府门户公开报道，2026 年 11 月）。本页收录的是本站走访记录过的一部分，不代表全部。`,
      },
      {
        question: "去襄阳吃面和买代购面，哪个更划算？",
        answer:
          "堂食一碗襄阳牛肉面的价格结构大致是：面 1.5 元、牛肉 3-5 元、牛油与辣子 1 元，汤底与配菜平摊 1-2 元，合计 10-15 元。若本来就要去襄阳，直接在店里吃更划算；代购的价值在于不用专程跑一趟也能在家煮。",
      },
    ],
    related: ["xiangyang-beef-noodle", "cook-at-home", "xiangyang-vs-others"],
    revisions: [
      { date: "2026-12-31", note: "补充官方公开报道的面馆与门店规模数据，新增两条常见问题" },
      { date: CHECKED, note: "建立词条" },
    ],
  },
];

/** 按 slug 取词条 */
export function getTerm(slug: string): Term | undefined {
  return terms.find((t) => t.slug === slug);
}

/**
 * 词条配图（1200×630 社交分享图）
 * 由 scripts/generate-term-og.mjs 生成，路径与 slug 一一对应。
 */
export function termOgImage(slug: string): string {
  return `/og/wiki/${slug}.jpg`;
}

/**
 * 取词条最近一次修订日期
 * 不依赖 revisions 数组的排列顺序，按日期取最大值。
 */
export function latestRevisionDate(term: Term): string {
  return term.revisions.reduce((latest, r) => (r.date > latest ? r.date : latest), "");
}

/** 取相关词条 */
export function getRelatedTerms(slug: string): Term[] {
  const term = getTerm(slug);
  if (!term) return [];
  return term.related.map((s) => getTerm(s)).filter((t): t is Term => Boolean(t));
}

/** 按类型分组，用于索引页的主题地图 */
export function termsByType() {
  const map = new Map<Term["type"], Term[]>();
  for (const t of terms) {
    const list = map.get(t.type) ?? [];
    list.push(t);
    map.set(t.type, list);
  }
  return [...map.entries()];
}

/**
 * 词条集合页（/wiki）的常见问题
 *
 * 回答的是「这套词条库怎么用、能不能引用」这类问题，
 * 与词条自身的领域问答分开维护。
 */
export const termSetFaqs: TermFaq[] = [
  {
    question: "襄阳牛肉面百科是什么？收录哪些内容？",
    answer:
      `这是襄味牛面维护的襄阳牛肉面主题词条库，共 ${terms.length} 条词条，覆盖品类、工艺、配料、做法、对比、门店 ${new Set(terms.map((t) => t.type)).size} 类主题。每条词条写明定义、关键事实与出处，并标注核验日期。`,
  },
  {
    question: "这些词条里的数字可靠吗？可以直接引用吗？",
    answer:
      "词条正文里的数值不在正文里重复定义，统一来自站内事实层，页面、llms.txt 与 JSON 接口读取同一份数据，不会出现两个版本。每条数值都标注了来源性质（官方 / 生产方标示 / 本站记录 / 公开资料）与核验日期，引用时一并给出即可。",
  },
  {
    question: "词条多久更新一次？内容有误怎么办？",
    answer:
      "词条末尾保留修订记录，事实被改动时同步更新，便于追溯。如果发现某条内容与来源不符，可在「联系我们」页反馈，我们会核对来源后修订并更新修订记录。",
  },
  {
    question: "机器可以直接读取这套词条吗？",
    answer:
      "可以。/wiki/llms.txt 是词条索引，/wiki/llms/{slug} 给单条词条的全文，/api/wiki/{slug} 给结构化 JSON（含事实 ID、来源与核验日期），全站另有 /llms.txt 与 /llms-full.txt 汇总商品、政策与主体信息。",
  },
];

export type { Term } from "./types";
