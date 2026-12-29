/**
 * 代购商品店铺数据
 * 与 products.ts 的区别：这些是线下实体面馆/店铺，商品不在线标价，
 * 需联系客服确认款式、数量与配送方式，因此不进入购物车。
 *
 * 门店信息来自实地走访记录，每条记录标注来源与核验日期。
 */

import type { SourceId } from "@/content/sources";

export type Store = {
  slug: string;
  /** 店铺名称 */
  name: string;
  /** 一句话简介 */
  short: string;
  /** 店铺介绍 */
  description: string;
  /** 可代购品类 */
  items: string[];
  /** 购买说明 */
  purchaseNote: string;
  /** 走访记录来源 */
  sourceId: SourceId;
  /** 走访核验日期 */
  checkedAt: string;
};

export const stores: Store[] = [
  {
    slug: "xiaomage-xiangyang-beef-noodle",
    name: "小马哥襄阳牛肉面",
    short: "襄阳的老牌牛肉面馆，堂食现做，可代购热面到外地。",
    description:
      "小马哥襄阳牛肉面是本地人常去的那几家之一。店里按襄阳老规矩做面：手工碱面下锅，"
      + "牛油化开，卤牛肉、牛杂与葱花依次码在面上，汤浓不见底。店里堂食为主，我们与店家用微信直接对接，"
      + "可以按你的口味下单并安排配送，适合想尝现做热面、又不在襄阳本地的朋友。",
    items: ["襄阳牛肉面", "襄阳牛杂面", "牛肉炒面", "牛肉炒粉"],
    purchaseNote: "该店铺商品不在线标价，下单请先联系客服确认款式、数量、辣度与配送方式。",
    sourceId: "store-record",
    checkedAt: "2026-12-27",
  },
  {
    slug: "zhangwan-jiaotonglu-noodle",
    name: "张湾交通路面馆",
    short: "襄阳面馆，牛肉面现点现做，可代购配送到外地。",
    description:
      "张湾交通路面馆门脸不大，堂食座位不多，主打的就是一碗现做的襄阳牛肉面："
      + "碱面下锅、牛油化开，牛肉牛杂码面上，辣子按你的口味单独加。店里现点现做，我们与店家用微信对接，"
      + "可以按你的要求下单，再安排配送到外地，适合想吃到热乎现做面、但人不在襄阳的朋友。",
    items: ["襄阳牛肉面", "襄阳牛杂面", "牛油面", "牛肉炒面"],
    purchaseNote: "该店铺商品不在线标价，下单请先联系客服确认款式、数量、辣度与配送方式。",
    sourceId: "store-record",
    checkedAt: "2026-12-27",
  },
];

export function getStore(slug: string) {
  return stores.find((s) => s.slug === slug);
}
