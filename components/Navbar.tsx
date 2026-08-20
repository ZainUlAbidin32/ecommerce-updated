"use client";

import Link from "next/link";
import { FiHeart, FiMenu, FiX } from "react-icons/fi";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { usePathname } from "next/navigation";
import Image from "next/image";
import NotificationBell from "./NotificationBell";
import NavbarSearch from "./NavbarSearch";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount, resetCart } = useCart();
  const { isLoggedIn, logout, user, loading } = useAuth();
  const { wishlistCount } = useWishlist();

  const handleLogout = () => {
    logout();
    resetCart();
    window.location.href = "/";
  };

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 text-white shadow-lg">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Bar */}
        <div className="flex h-16 items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl md:hidden"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight md:text-3xl"
          >
            <span className="text-white">BUY</span>
            <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              SPHERE
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-4 font-semibold lg:flex">
            <Link
              href="/"
              className={`relative py-2 transition ${
                pathname === "/"
                  ? "text-yellow-500 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-yellow-500"
                  : "text-white hover:text-yellow-500"
              }`}
            >
              HOME
            </Link>

            <Link
              href="/products"
              className={`relative py-2 transition ${
                pathname.startsWith("/products")
                  ? "text-yellow-500 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-yellow-500"
                  : "text-white hover:text-yellow-500"
              }`}
            >
              PRODUCTS
            </Link>

            <Link
              href="/categories"
              className={`relative py-2 transition ${
                pathname.startsWith("/categories")
                  ? "text-yellow-500 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-yellow-500"
                  : "text-white hover:text-yellow-500"
              }`}
            >
              CATEGORIES
            </Link>

            <Link
              href="/about"
              className={`relative py-2 transition ${
                pathname.startsWith("/about")
                  ? "text-yellow-500 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-yellow-500"
                  : "text-white hover:text-yellow-500"
              }`}
            >
              ABOUT
            </Link>

            <Link
              href="/contact"
              className={`relative py-2 transition ${
                pathname.startsWith("/contact")
                  ? "text-yellow-500 after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-yellow-500"
                  : "text-white hover:text-yellow-500"
              }`}
            >
              CONTACT
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Desktop Search */}
            <div className="hidden lg:flex">
              <NavbarSearch />
            </div>

            {/* Login / Signup */}
            {!loading && !isLoggedIn && (
              <div className="hidden items-center gap-2 md:flex">
                <Link
                  href="/login"
                  className="rounded-lg px-3 py-2 font-semibold transition hover:text-yellow-500"
                >
                  Login
                </Link>

                <Link
                  href="/signup"
                  className="rounded-lg bg-yellow-500 px-3 py-2 font-semibold text-gray-900 transition hover:bg-yellow-400"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Profile - Desktop Only */}
            {!loading && isLoggedIn && (
              <div className="relative hidden group md:block">
                <button className="flex cursor-pointer items-center transition hover:text-yellow-500">
                  {user?.image ? (
                    <div className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-yellow-500">
                      <Image
                        src={user.image}
                        alt={user.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-500 text-lg font-bold text-gray-900">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                </button>

                <div className="invisible absolute right-0 mt-4 w-56 rounded-xl bg-white py-2 text-gray-800 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <Link
                    href="/profile"
                    className="block px-5 py-3 hover:bg-gray-100"
                  >
                    My Account
                  </Link>

                  <Link
                    href="/orders"
                    className="block px-5 py-3 hover:bg-gray-100"
                  >
                    Orders
                  </Link>

                  {user?.role === "admin" && (
                    <Link
                      href="/admin"
                      className="block px-5 py-3 text-yellow-600 hover:bg-yellow-50"
                    >
                      Admin Dashboard
                    </Link>
                  )}

                  <hr className="my-2" />

                  <button
                    onClick={handleLogout}
                    className="w-full cursor-pointer px-5 py-3 text-left text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}

            {/* Wishlist + Cart */}
            <div className="flex items-center gap-4">
              {/* Wishlist - Always Visible */}
              <Link
                href="/wishlist"
                className="relative flex text-xl transition hover:text-yellow-500"
                aria-label="Wishlist"
              >
                <FiHeart />

                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart - Always Visible */}
              <Link
                href="/cart"
                className="relative flex text-xl transition hover:text-yellow-500"
                aria-label="Cart"
              >
                <FaCartShopping />

                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Notification */}
            {!loading && isLoggedIn && (
              <NotificationBell onOpen={() => setMenuOpen(false)} />
            )}
          </div>
        </div>

        {/* Mobile Search */}
        <div className="pb-3 md:hidden">
          <NavbarSearch mobile />
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`absolute left-0 top-full z-50 w-full bg-gray-900/95 backdrop-blur-md transition-all duration-300 ease-in-out md:hidden ${
          menuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="flex flex-col gap-5 text-lg font-semibold">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              HOME
            </Link>

            <Link href="/products" onClick={() => setMenuOpen(false)}>
              PRODUCTS
            </Link>

            <Link href="/categories" onClick={() => setMenuOpen(false)}>
              CATEGORIES
            </Link>

            <Link href="/about" onClick={() => setMenuOpen(false)}>
              ABOUT
            </Link>

            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              CONTACT
            </Link>

            <hr className="border-gray-700" />

            {!loading && isLoggedIn ? (
              <>
                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex cursor-pointer items-center gap-3"
                >
                  <FaUser />
                  My Account
                </Link>

                <Link
                  href="/orders"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3"
                >
                  📦 Orders
                </Link>

                {user?.role === "admin" && (
                  <Link
                    href="/admin"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 text-yellow-500"
                  >
                    🛠 Admin Dashboard
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 text-left text-red-400"
                >
                  🚪 Logout
                </button>
              </>
            ) : !loading ? (
              <>
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3"
                >
                  🔑 Login
                </Link>

                <Link
                  href="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 text-yellow-500"
                >
                  📝 Sign Up
                </Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </nav>
  );
}