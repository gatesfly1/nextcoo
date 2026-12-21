import type { Metadata } from "next";
import { CartPage } from "@/components/CartPage";

export const metadata: Metadata = {
  title: "购物车 | 襄阳牛肉面代购",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <CartPage />;
}
