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

interface WishlistProduct {
  _id: string;
  name: string;
  price: number;
  images: string[];
  brand: string;
  stock: number;
}

interface WishlistItem {
  product: WishlistProduct;
}

interface Wishlist {
  user: string;
  items: WishlistItem[];
}

interface GuestWishlistItem {
  productId: string;
}

interface WishlistContextType {
  wishlist: Wishlist | null;
  loading: boolean;
  fetchWishlist: () => Promise<void>;
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  resetWishlist: () => void;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

const GUEST_WISHLIST_KEY = "guestWishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Wishlist | null>(null);
  const [loading, setLoading] = useState(true);

  const { isLoggedIn, loading: authLoading } = useAuth();

  const getGuestWishlist = (): GuestWishlistItem[] => {
    const storedWishlist = localStorage.getItem(GUEST_WISHLIST_KEY);

    if (!storedWishlist) {
      return [];
    }

    try {
      const parsedWishlist = JSON.parse(storedWishlist);

      if (!Array.isArray(parsedWishlist)) {
        return [];
      }

      return parsedWishlist;
    } catch {
      return [];
    }
  };

  const saveGuestWishlist = (guestWishlist: GuestWishlistItem[]) => {
    localStorage.setItem(
      GUEST_WISHLIST_KEY,
      JSON.stringify(guestWishlist),
    );
  };

  const fetchGuestWishlist = async () => {
    try {
      setLoading(true);

      const guestWishlist = getGuestWishlist();

      if (guestWishlist.length === 0) {
        setWishlist({
          user: "guest",
          items: [],
        });

        return;
      }

      const productRequests = guestWishlist.map((item) =>
        axiosInstance.get(`/products/${item.productId}`),
      );

      const responses = await Promise.all(productRequests);

      const items: WishlistItem[] = responses
        .map((response) => {
          const product = response.data.product;

          if (!product) {
            return null;
          }

          return {
            product,
          };
        })
        .filter((item): item is WishlistItem => item !== null);

      setWishlist({
        user: "guest",
        items,
      });
    } catch (error) {
      console.error("Failed to fetch guest wishlist:", error);

      setWishlist({
        user: "guest",
        items: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const mergeGuestWishlist = async () => {
    const storedWishlist = localStorage.getItem(GUEST_WISHLIST_KEY);

    if (!storedWishlist) {
      return;
    }

    let guestWishlist: GuestWishlistItem[];

    try {
      const parsedWishlist = JSON.parse(storedWishlist);

      if (!Array.isArray(parsedWishlist)) {
        localStorage.removeItem(GUEST_WISHLIST_KEY);
        return;
      }

      guestWishlist = parsedWishlist;
    } catch {
      localStorage.removeItem(GUEST_WISHLIST_KEY);
      return;
    }

    if (guestWishlist.length === 0) {
      localStorage.removeItem(GUEST_WISHLIST_KEY);
      return;
    }

    // Prevent the same guest wishlist from being merged twice.
    localStorage.removeItem(GUEST_WISHLIST_KEY);

    try {
      // Remove duplicate product IDs from guest wishlist.
      const uniqueProducts = guestWishlist.reduce<GuestWishlistItem[]>(
        (acc, item) => {
          const alreadyExists = acc.some(
            (existing) => existing.productId === item.productId,
          );

          if (!alreadyExists) {
            acc.push(item);
          }

          return acc;
        },
        [],
      );

      for (const item of uniqueProducts) {
        try {
          await axiosInstance.post("/wishlist", {
            productId: item.productId,
          });
        } catch (error: any) {
          // If the product already exists in the user's wishlist,
          // we can safely ignore that item.
          const message = error.response?.data?.message;

          if (message !== "Product already exists in wishlist") {
            throw error;
          }
        }
      }
    } catch (error) {
      console.error("Failed to merge guest wishlist:", error);

      // Restore guest wishlist if the merge failed.
      saveGuestWishlist(guestWishlist);
    }
  };

  const fetchWishlist = async () => {
    try {
      setLoading(true);

      if (!isLoggedIn) {
        await fetchGuestWishlist();
        return;
      }

      await mergeGuestWishlist();

      const response = await axiosInstance.get("/wishlist");

      setWishlist(response.data.wishlist);
    } catch (error) {
      console.error("Failed to fetch wishlist:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async (productId: string) => {
    if (!isLoggedIn) {
      const guestWishlist = getGuestWishlist();

      const existingItem = guestWishlist.find(
        (item) => item.productId === productId,
      );

      if (existingItem) {
        throw new Error("Product already exists in wishlist");
      }

      guestWishlist.push({
        productId,
      });

      saveGuestWishlist(guestWishlist);

      await fetchGuestWishlist();

      return;
    }

    const response = await axiosInstance.post("/wishlist", {
      productId,
    });

    setWishlist(response.data.wishlist);
  };

  const removeFromWishlist = async (productId: string) => {
    if (!isLoggedIn) {
      const guestWishlist = getGuestWishlist();

      const updatedWishlist = guestWishlist.filter(
        (item) => item.productId !== productId,
      );

      saveGuestWishlist(updatedWishlist);

      await fetchGuestWishlist();

      return;
    }

    const response = await axiosInstance.delete(`/wishlist/${productId}`);

    setWishlist(response.data.wishlist);
  };

  const isInWishlist = (productId: string) => {
    return (
      wishlist?.items.some(
        (item) => item.product._id === productId,
      ) ?? false
    );
  };

  const resetWishlist = () => {
    setWishlist(null);
  };

  const wishlistCount = wishlist?.items.length ?? 0;

  useEffect(() => {
    if (authLoading) {
      return;
    }

    fetchWishlist();
  }, [isLoggedIn, authLoading]);

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        loading,
        fetchWishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        resetWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}