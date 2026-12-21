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

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "add": {
      const existing = state.items.find(
        (i) => i.slug === action.item.slug && i.variantId === action.item.variantId
      );
      const items = existing
        ? state.items.map((i) =>
            i.slug === action.item.slug && i.variantId === action.item.variantId
              ? { ...i, qty: Math.min(99, i.qty + (action.qty ?? 1)) }
              : i
          )
        : [...state.items, { ...action.item, qty: action.qty ?? 1 }];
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
          .map((i) =>
            i.slug === action.slug && i.variantId === action.variantId
              ? { ...i, qty: Math.max(0, Math.min(99, action.qty)) }
              : i
          )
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
          dispatch({ type: "hydrate", items: parsed });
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
        dispatch({ type: "hydrate", items: Array.isArray(parsed) ? parsed : [] });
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
