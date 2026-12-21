import { NextResponse } from "next/server";

/**
 * 健康检查接口
 * 供负载均衡 / 宝塔 / 1Panel 监控探活使用。
 * 返回服务状态与当前时间，不含任何业务数据。
 */
export function GET() {
  return NextResponse.json(
    {
      ok: true,
      service: "xiangwei-noodle",
      time: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
