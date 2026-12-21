import { NextResponse } from "next/server";

/**
 * 订单接口（预留对接真实后端）
 *
 * 当前实现：校验请求体并生成订单号返回，不落库、不扣库存。
 * 下单流程已改为「选商品 → 点购买 → 生成微信下单卡片」，不再收集收件信息，
 * 收货地址与付款由客服在微信里和客户确认，因此这里只校验商品清单。
 * 接入真实业务时，把 validateOrder 之后的逻辑替换为调用你的订单服务即可，
 * 前端 ShareCardModal 已按本文档的响应结构编写。
 */

type OrderPayload = {
  /** 兼容旧调用：地址类字段目前不参与校验 */
  name?: string;
  phone?: string;
  province?: string;
  city?: string;
  address?: string;
  remark?: string;
  items?: { slug?: string; variantId?: string; name: string; variantLabel: string; price: number; qty: number; nationwide?: boolean }[];
};

function validateOrder(payload: OrderPayload) {
  const errors: Record<string, string> = {};
  if (!payload.items?.length) errors.items = "购物车为空";
  return errors;
}

export async function POST(request: Request) {
  let payload: OrderPayload;
  try {
    payload = (await request.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ ok: false, message: "请求格式错误" }, { status: 400 });
  }

  const errors = validateOrder(payload);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "订单信息不完整", errors },
      { status: 422 }
    );
  }

  const subtotal = (payload.items ?? []).reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 99 ? 0 : 8;
  const orderNo = `XW${new Date().toISOString().slice(2, 10).replace(/-/g, "")}${Math.floor(
    Math.random() * 9000 + 1000
  )}`;

  return NextResponse.json({
    ok: true,
    data: {
      orderNo,
      subtotal,
      shipping,
      total: subtotal + shipping,
      createdAt: new Date().toISOString(),
      /** 含鲜品时给客服的提示 */
      note: payload.items?.some((i) => i.nationwide === false)
        ? "清单含仅限湖北省内发货的商品，请与客户确认收货地区"
        : undefined,
    },
  });
}
