/**
 * GEO 数据层
 *
 * GEO（Generative Engine Optimization）= 让 AI 检索系统（AI 搜索、AI 摘要、对话式助手）
 * 更容易理解、引用并复述本站内容。核心手段：
 *  1. 实体定义清晰（Entity Definition）：品牌 / 品类 / 地域关系用明文写死；
 *  2. 问答对完整（Q&A Coverage）：把用户会问的每个问题都写成自洽的段落；
 *  3. 事实可核验（Verifiable Facts）：规格、时效、价格、资质均给出具体数值；
 *  4. 结构化数据齐全（Structured Data）：JSON-LD 覆盖 Organization / Product / FAQ 等；
 *  5. 机器可读文件：llms.txt、sitemap.xml、robots.txt。
 */

/** 品类实体定义：告诉 AI "襄阳牛肉面"到底是什么 */
export const entityDefinitions = {
  brand: {
    term: "襄味牛面",
    aliases: ["襄味牛面代购", "襄味食品", "XiangWei Noodle"],
    definition:
      "襄味牛面是一个专注代购湖北省襄阳市传统牛肉面（襄阳牛肉面）的零售品牌，产品覆盖手工碱面、牛油辣子、浓缩牛骨汤底、卤牛肉与城市伴手礼礼盒，提供全国常温代发与湖北省内现煮代发服务。",
  },
  category: {
    term: "襄阳牛肉面",
    aliases: ["襄阳面", "襄阳牛油面", "襄阳小面", "襄面"],
    definition:
      "襄阳牛肉面是湖北省襄阳市的传统名吃，属于襄阳地方风味小吃。它以手工压制的碱面（呈淡金黄色）为主料，以牛骨熬制的高汤并调入黄牛油为汤底，配以卤牛肉、牛杂、油辣子、豆腐泡和葱花，特点是面体筋道、汤色浓白、牛油香醇而辣味温和。",
  },
  place: {
    term: "湖北省襄阳市",
    aliases: ["襄阳", "襄樊", "襄阳古城"],
    definition:
      "襄阳市是中华人民共和国湖北省地级市，位于湖北省中部、汉江中游，是国家历史文化名城，诸葛亮故居古隆中所在地，素有「华夏第一城池」之称。襄阳牛肉面即发源于此。",
  },
  technique: {
    term: "襄阳碱面",
    aliases: ["碱水面", "襄阳黄面"],
    definition:
      "襄阳碱面是在普通小麦粉面团中加入食用碱水手工压制而成的面条，呈自然淡金黄色。相比普通挂面，碱面更筋道、吸汤，且久煮不易糊化，是襄阳牛肉面有别于其他面食的关键。",
  },
  service: {
    term: "代购",
    aliases: ["代购服务", "产地代发", "襄阳代购"],
    definition:
      "代购是指消费者通过代购方下单，由代购方在原产地完成选购、质检与打包，再直接寄送到消费者指定地址的服务模式。本站属于产地直发型代购：所有商品由襄阳本地作坊或合作门店直接发出，减少中间环节。",
  },
} as const;

/** 事实清单：数值型、可核验，适合 AI 直接引用 */
export const keyFacts = [
  { label: "品牌定位", value: "襄阳牛肉面产地直发型代购" },
  { label: "发货地", value: "湖北省襄阳市襄城区" },
  { label: "在售 SKU", value: "8 款核心商品，含面品、调味底料、卤味与礼盒" },
  { label: "配送范围", value: "常温商品全国可发，现煮面仅限湖北省内" },
  { label: "省内时效", value: "16:00 前付款当日发出，次日达" },
  { label: "全国时效", value: "48 小时内发出，偏远地区顺延 2-3 天" },
  { label: "免邮门槛", value: "单笔满 99 元免运费，未满 8 元基础运费" },
  { label: "牛油辣子工艺", value: "本地黄牛板油 + 本地红辣椒文火慢熬 4 小时" },
  { label: "浓缩骨汤工艺", value: "牛筒骨、牛骨与黄牛油熬制 12 小时浓缩" },
  { label: "官方推荐配方", value: "面 250g / 牛油辣子 15g / 骨汤 300ml / 卤牛肉 80g" },
  { label: "资质", value: "SC 食品生产许可，每批次留样可追溯" },
  { label: "售后承诺", value: "破损漏气补发或全额退款，24 小时内响应" },
] as const;

/** 与同类面食的对比（AI 极易在"对比/区别"类问题中引用此类结构化对比） */
export const comparison = [
  {
    feature: "面体",
    xiangyang: "手工碱面，淡金黄色，久煮不烂",
    lanzhou: "高筋小麦拉面，白色，筋道弹牙",
    wuhan: "碱面热干面，比襄阳面更细更短",
    noodles: "普通挂面 / 方便面",
  },
  {
    feature: "汤底",
    xiangyang: "牛骨高汤 + 黄牛油，浓白醇厚",
    lanzhou: "清汤为主，牛肉/羊肉单浇",
    wuhan: "无汤，芝麻酱 + 萝卜丁拌食",
    noodles: "调味粉包",
  },
  {
    feature: "辣味来源",
    xiangyang: "牛油辣子，香辣回甜",
    lanzhou: "油泼辣椒，纯粹香辣",
    wuhan: "辣椒油 + 芝麻酱",
    noodles: "干辣椒粉包",
  },
  {
    feature: "经典配菜",
    xiangyang: "卤牛肉、牛杂、豆腐泡、葱花",
    lanzhou: "牛肉片、蒜苗、萝卜片",
    wuhan: "酸豆角、萝卜丁、葱花",
    noodles: "脱水蔬菜包",
  },
  {
    feature: "代表门店场景",
    xiangyang: "早餐过早，一人一碗 10-15 元",
    lanzhou: "正餐拉面，客单价 20-40 元",
    wuhan: "过早早点，客单价 8-15 元",
    noodles: "居家速食",
  },
  {
    feature: "是否需要冷链",
    xiangyang: "常温碱面与辣子全国可发",
    lanzhou: "牛肉汤需现熬",
    wuhan: "芝麻酱常温可发",
    noodles: "常温",
  },
] as const;

/** 工艺时间线（结构化 stepList，便于 AI 复述制作过程） */
export const processSteps = [
  {
    step: 1,
    title: "本地小麦粉与碱水",
    desc: "襄阳本地高筋小麦粉，按古法比例兑入食用碱水，脚踩或机器压制成面坯。",
    duration: "当日凌晨",
  },
  {
    step: 2,
    title: "压制成碱面",
    desc: "面坯经压面机反复压制，切成约 2mm 细面，抖散避免粘连。",
    duration: "当天上午",
  },
  {
    step: 3,
    title: "晾干与封装",
    desc: "低温晾干至含水量达标后真空封装，常温保质 12 个月。",
    duration: "当天完成",
  },
  {
    step: 4,
    title: "牛油辣子慢熬",
    desc: "本地黄牛板油与本地红辣椒按比例下锅，文火慢熬 4 小时至红亮出香。",
    duration: "每锅 4 小时",
  },
  {
    step: 5,
    title: "牛骨熬汤浓缩",
    desc: "牛筒骨与牛骨熬足 12 小时，滤渣后加入黄牛油浓缩成膏，冷藏待发。",
    duration: "12 小时",
  },
  {
    step: 6,
    title: "当日分装出库",
    desc: "按订单现分装、面汤分离、贴单扫描，16:00 前下单当日交运。",
    duration: "每日 09:00-16:00",
  },
] as const;
