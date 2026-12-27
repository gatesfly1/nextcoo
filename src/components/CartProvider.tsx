"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useSyncExternalStore,
} from "react";
import { getProduct } from "@/data/products";

export type CartItem = {
  /** 商品 slug */
  slug: string;
  /** 规格 id */
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;
  qty: number;
  /** 是否仅省内可发 */
  nationwide: boolean;
  /** 商品图（下单卡片上做缩略图） */
  image?: string;
  /** 最小起订量（件）。缺省为 1 */
  minQty?: number;
};

type State = { items: CartItem[]; open: boolean };

type Action =
  | { type: "add"; item: Omit<CartItem, "qty">; qty?: number }
  | { type: "remove"; slug: string; variantId: string }
  | { type: "qty"; slug: string; variantId: string; qty: number }
  | { type: "clear" }
  | { type: "toggle"; open?: boolean }
  | { type: "hydrate"; items: CartItem[] };

const STORAGE_KEY = "xw-cart-v1";

/**
 * 用当前商品数据校正本地缓存的购物车条目：
 * 规格文案、价格与起售量以商品数据为准，避免旧缓存残留历史文案。
 */
function syncItems(items: CartItem[]): CartItem[] {
  return items.map((i) => {
    const product = getProduct(i.slug);
    if (!product) return i;
    const variant = product.variants.find((v) => v.id === i.variantId);
    const minQty = product.minOrderQuantity ?? 1;
    return {
      ...i,
      name: product.name,
      variantLabel: variant?.label ?? i.variantLabel,
      price: variant?.price ?? product.price,
      nationwide: product.nationwide,
      image: product.image ?? i.image,
      minQty,
      qty: Math.max(minQty, Math.min(99, i.qty)),
    };
  });
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      const existing = state.items.find(
        (i) => i.slug === action.item.slug && i.variantId === action.item.variantId
      );
      const minQty = action.item.minQty ?? 1;
      const items = existing
        ? state.items.map((i) =>
            i.slug === action.item.slug && i.variantId === action.item.variantId
              ? { ...i, qty: Math.min(99, i.qty + (action.qty ?? minQty)) }
              : i
          )
        : [...state.items, { ...action.item, qty: Math.max(minQty, action.qty ?? minQty) }];
      return { ...state, items, open: true };
    }
    case "remove":
      return {
        ...state,
        items: state.items.filter(
          (i) => !(i.slug === action.slug && i.variantId === action.variantId)
        ),
      };
    case "qty":
      return {
        ...state,
        items: state.items
          .map((i) => {
            if (i.slug !== action.slug || i.variantId !== action.variantId) return i;
            const minQty = i.minQty ?? 1;
            // 减到 0 视为移除；否则不低于起订量
            if (action.qty <= 0) return { ...i, qty: 0 };
            return { ...i, qty: Math.max(minQty, Math.min(99, action.qty)) };
          })
          .filter((i) => i.qty > 0),
      };
    case "clear":
      return { ...state, items: [] };
    case "toggle":
      return { ...state, open: action.open ?? !state.open };
    case "hydrate":
      return { ...state, items: action.items };
    default:
      return state;
  }
}

type CartContextValue = {
  items: CartItem[];
  open: boolean;
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  remove: (slug: string, variantId: string) => void;
  setQty: (slug: string, variantId: string, qty: number) => void;
  clear: () => void;
  toggle: (open?: boolean) => void;
  /** 是否已加载本地存储（避免 SSR 水合不一致） */
  ready: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], open: false });

  // 服务端渲染时返回 false，客户端为 true —— 用于区分 SSR 与浏览器环境
  const emptySubscribe = useCallback(() => () => {}, []);
  const ready = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // 是否已从 localStorage 完成首次读取（用 ref 避免在 effect 中 setState）
  const hydratedRef = useRef(false);
  const firstWriteRef = useRef(true);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) {
          dispatch({ type: "hydrate", items: syncItems(parsed) });
        }
      } catch {
        /* 忽略损坏的本地数据 */
      }
    }
    hydratedRef.current = true;
  }, []);

  useEffect(() => {
    // 首次挂载不写入，避免在 hydrate 生效前把空购物车覆盖到存储里
    if (firstWriteRef.current) {
      firstWriteRef.current = false;
      return;
    }
    if (!hydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      /* 存储不可用时静默降级 */
    }
  }, [state.items]);

  // 多标签页同步：其它标签修改购物车时同步本页状态
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return;
      try {
        const parsed = e.newValue ? (JSON.parse(e.newValue) as CartItem[]) : [];
        dispatch({ type: "hydrate", items: Array.isArray(parsed) ? syncItems(parsed) : [] });
      } catch {
        /* 忽略损坏数据 */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // 抽屉打开时锁定滚动
  useEffect(() => {
    document.body.style.overflow = state.open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [state.open]);

  const add = useCallback(
    (item: Omit<CartItem, "qty">, qty?: number) => dispatch({ type: "add", item, qty }),
    []
  );
  const remove = useCallback(
    (slug: string, variantId: string) => dispatch({ type: "remove", slug, variantId }),
    []
  );
  const setQty = useCallback(
    (slug: string, variantId: string, qty: number) =>
      dispatch({ type: "qty", slug, variantId, qty }),
    []
  );
  const clear = useCallback(() => dispatch({ type: "clear" }), []);
  const toggle = useCallback(
    (open?: boolean) => dispatch({ type: "toggle", open }),
    []
  );

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((s, i) => s + i.qty, 0);
    const subtotal = state.items.reduce((s, i) => s + i.qty * i.price, 0);
    return { ...state, count, subtotal, add, remove, setQty, clear, toggle, ready };
  }, [state, add, remove, setQty, clear, toggle, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart 必须在 CartProvider 内使用");
  return ctx;
}
