"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  FiGrid,
  FiUsers,
  FiBox,
  FiTag,
  FiShoppingBag,
  FiBarChart2,
  FiX,
  FiMessageCircle,
  FiHome,
  FiLogOut,
  FiStar,
} from "react-icons/fi";

const links = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: FiGrid,
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: FiUsers,
  },
  {
    name: "Products",
    href: "/admin/products",
    icon: FiBox,
  },
  {
    name: "Categories",
    href: "/admin/categories",
    icon: FiTag,
  },
  {
    name: "Orders",
    href: "/admin/orders",
    icon: FiShoppingBag,
  },
  {
    name: "Reviews",
    href: "/admin/reviews",
    icon: FiStar,
  },
  {
    name: "Analytics",
    href: "/admin/analytics",
    icon: FiBarChart2,
  },
  {
    name: "Chat",
    href: "/admin/chat",
    icon: FiMessageCircle,
  },
];

interface Props {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function AdminSidebar({ open, setOpen }: Props) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    setOpen(false);
    router.push("/login");
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col overflow-hidden border-r border-gray-800 bg-gray-900 text-white transition-transform duration-300 md:static md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-800 px-5 py-5 md:px-6 md:py-6">
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="text-2xl font-extrabold tracking-tight md:text-3xl"
          >
            <span className="text-white">BUY</span>
            <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              SPHERE
            </span>
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="shrink-0 rounded-lg p-2 transition hover:bg-gray-800 md:hidden"
          >
            <FiX size={22} />
          </button>
        </div>

        <p className="shrink-0 px-6 pt-1 text-sm text-gray-400">
          Admin Dashboard
        </p>

        {/* Navigation */}
        <nav className="min-h-0 space-y-1 p-4 md:flex-1">
          {links.map(({ name, href, icon: Icon }) => {
            const active =
              href === "/admin" ? pathname === href : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 rounded-xl px-4 py-2 transition ${
                  active
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon className="text-xl" />
                <span className="font-medium">{name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="shrink-0 border-t border-gray-800 px-4 py-3">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="mb-1 flex items-center gap-4 rounded-xl px-4 py-2 text-gray-300 transition hover:bg-gray-800 hover:text-white"
          >
            <FiHome className="text-xl" />
            <span className="font-medium">Visit Store</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-2 text-gray-300 transition hover:bg-gray-800 hover:text-white cursor-pointer"
          >
            <FiLogOut className="text-xl" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
