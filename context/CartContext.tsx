"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import axiosInstance from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

interface CartProduct {
  _id: string;
  name: string;
  price: number;
  images: string[];
  stock: number;
}

interface CartItem {
  product: CartProduct;
  quantity: number;
}

interface Cart {
  user: string;
  items: CartItem[];
}

interface GuestCartItem {
  productId: string;
  quantity: number;
}

interface CartContextType {
  cart: Cart | null;
  cartCount: number;
  loading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  resetCart: () => void;
  getCartItemQuantity: (productId: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const GUEST_CART_KEY = "guestCart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);

  const { isLoggedIn, loading: authLoading } = useAuth();

  const getGuestCart = (): GuestCartItem[] => {
    const storedCart = localStorage.getItem(GUEST_CART_KEY);

    if (!storedCart) {
      return [];
    }

    try {
      return JSON.parse(storedCart);
    } catch {
      return [];
    }
  };

  const saveGuestCart = (guestCart: GuestCartItem[]) => {
    localStorage.setItem(GUEST_CART_KEY, JSON.stringify(guestCart));
  };

  const fetchGuestCart = async () => {
    try {
      setLoading(true);

      const guestCart = getGuestCart();

      if (guestCart.length === 0) {
        setCart({
          user: "guest",
          items: [],
        });

        return;
      }

      const productRequests = guestCart.map((item) =>
        axiosInstance.get(`/products/${item.productId}`),
      );

      const responses = await Promise.all(productRequests);

      const items: CartItem[] = responses
        .map((response, index) => {
          const product = response.data.product;
          const guestItem = guestCart[index];

          return {
            product,
            quantity: guestItem.quantity,
          };
        })
        .filter((item) => item.product);

      setCart({
        user: "guest",
        items,
      });
    } catch (error) {
      console.error("Failed to fetch guest cart:", error);

      setCart({
        user: "guest",
        items: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const mergeGuestCart = async () => {
    const storedCart = localStorage.getItem(GUEST_CART_KEY);

    if (!storedCart) {
      return;
    }

    let guestCart: GuestCartItem[];

    try {
      const parsedCart = JSON.parse(storedCart);

      if (!Array.isArray(parsedCart)) {
        localStorage.removeItem(GUEST_CART_KEY);
        return;
      }

      guestCart = parsedCart;
    } catch {
      localStorage.removeItem(GUEST_CART_KEY);
      return;
    }

    if (guestCart.length === 0) {
      localStorage.removeItem(GUEST_CART_KEY);
      return;
    }

    // Remove guest cart BEFORE sending requests.
    // This prevents the same guest cart from being merged twice
    // if fetchCart() runs more than once during login.
    localStorage.removeItem(GUEST_CART_KEY);

    try {
      // Remove duplicate products from the guest cart
      const mergedGuestCart = guestCart.reduce<GuestCartItem[]>((acc, item) => {
        const existingItem = acc.find(
          (existing) => existing.productId === item.productId,
        );

        if (existingItem) {
          existingItem.quantity += item.quantity;
        } else {
          acc.push({
            productId: item.productId,
            quantity: item.quantity,
          });
        }

        return acc;
      }, []);

      let partiallyMerged = false;

      for (const item of mergedGuestCart) {
        try {
          // Get latest product information
          const response = await axiosInstance.get(
            `/products/${item.productId}`,
          );

          const product = response.data.product;

          if (!product) {
            partiallyMerged = true;
            continue;
          }

          // Get the user's current cart
          const currentCartResponse = await axiosInstance.get("/cart");

          const currentCart = currentCartResponse.data.cart;

          const existingItem = currentCart.items.find(
            (cartItem: CartItem) => cartItem.product._id === item.productId,
          );

          const existingQuantity = existingItem?.quantity ?? 0;

          const availableQuantity = product.stock - existingQuantity;

          if (availableQuantity <= 0) {
            partiallyMerged = true;
            continue;
          }

          // Only add the quantity that fits within available stock.
          const quantityToAdd = Math.min(item.quantity, availableQuantity);

          if (quantityToAdd < item.quantity) {
            partiallyMerged = true;
          }

          await axiosInstance.post("/cart", {
            productId: item.productId,
            quantity: quantityToAdd,
          });
        } catch (error: any) {
          console.error(`Failed to merge product ${item.productId}:`, error);

          partiallyMerged = true;
        }
      }

      if (partiallyMerged) {
        toast.warning(
          "Some cart items were adjusted because of limited stock.",
        );
      }
    } catch (error) {
      console.error("Failed to merge guest cart:", error);

      // Restore the original guest cart if the merge completely fails.
      saveGuestCart(guestCart);
    }
  };

  const fetchCart = async () => {
    try {
      setLoading(true);

      if (!isLoggedIn) {
        await fetchGuestCart();
        return;
      }

      await mergeGuestCart();

      const response = await axiosInstance.get("/cart");

      setCart(response.data.cart);
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId: string, quantity: number) => {
    if (!isLoggedIn) {
      const guestCart = getGuestCart();

      const existingItem = guestCart.find(
        (item) => item.productId === productId,
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        guestCart.push({
          productId,
          quantity,
        });
      }

      saveGuestCart(guestCart);

      await fetchGuestCart();

      return;
    }

    const response = await axiosInstance.post("/cart", {
      productId,
      quantity,
    });

    setCart(response.data.cart);
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (!isLoggedIn) {
      if (quantity < 1) {
        throw new Error("Quantity must be at least 1");
      }

      const guestCart = getGuestCart();

      const item = guestCart.find((item) => item.productId === productId);

      if (!item) {
        throw new Error("Product not found in cart");
      }

      item.quantity = quantity;

      saveGuestCart(guestCart);

      await fetchGuestCart();

      return;
    }

    const response = await axiosInstance.patch("/cart", {
      productId,
      quantity,
    });

    setCart(response.data.cart);
  };

  const removeFromCart = async (productId: string) => {
    if (!isLoggedIn) {
      const guestCart = getGuestCart();

      const updatedCart = guestCart.filter(
        (item) => item.productId !== productId,
      );

      saveGuestCart(updatedCart);

      await fetchGuestCart();

      return;
    }

    const response = await axiosInstance.delete("/cart", {
      data: {
        productId,
      },
    });

    setCart(response.data.cart);
  };

  const clearCart = async () => {
    if (!isLoggedIn) {
      localStorage.removeItem(GUEST_CART_KEY);

      setCart({
        user: "guest",
        items: [],
      });

      return;
    }

    await axiosInstance.delete("/cart/clear");

    setCart((prev) =>
      prev
        ? {
            ...prev,
            items: [],
          }
        : null,
    );
  };

  const resetCart = () => {
    setCart(null);
  };

  useEffect(() => {
    if (authLoading) {
      return;
    }

    fetchCart();
  }, [isLoggedIn, authLoading]);

  const cartCount =
    cart?.items.reduce((total, item) => total + item.quantity, 0) ?? 0;

  const getCartItemQuantity = (productId: string) => {
    const item = cart?.items.find((item) => item.product._id === productId);

    return item?.quantity ?? 0;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        loading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        resetCart,
        getCartItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
