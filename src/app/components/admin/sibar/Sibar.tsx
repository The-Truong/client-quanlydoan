"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiForkAndKnife } from "react-icons/ci";
import { FiGrid, FiMessageSquare, FiPower, FiSettings, FiShoppingBag, FiUser, FiUsers, FiX } from "react-icons/fi";
import { LuUtensilsCrossed } from "react-icons/lu";
import { RxDashboard } from "react-icons/rx";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

function isActive(pathname: string, base: string) {
  //kiểm tra đường dẫn bắt đầu để active
  return pathname === base || pathname.startsWith(base + "/");
}

const mainNavItems = [
  {
    href: "/admin/dashboard",
    label: "Tổng quan",
    icon: RxDashboard,
    base: "/admin/dashboard",
  },
  {
    href: "/admin/category/list",
    label: "Quản lý danh mục",
    icon: FiGrid,
    base: "/admin/category",
  },
  {
    href: "/admin/food/list",
    label: "Quản lý đồ ăn",
    icon: LuUtensilsCrossed,
    base: "/admin/food",
  },
  {
    href: "/admin/order/list",
    label: "Quản lý đơn hàng",
    icon: FiShoppingBag,
    base: "/admin/order",
  },
  {
    href: "/admin/user/list",
    label: "Quản lý người dùng",
    icon: FiUsers,
    base: "/admin/user",
  },
  {
    href: "/admin/contact/list",
    label: "Quản lý thông tin liên hệ",
    icon: FiMessageSquare,
    base: "/admin/contact",
  },
];

const accountNavItems = [
  {
    href: "/admin/setting/list",
    label: "Cài đặt chung",
    icon: FiSettings,
    base: "/admin/setting",
  },
  {
    href: "/admin/profile/edit",
    label: "Thông tin cá nhân",
    icon: FiUser,
    base: "/admin/profile",
  },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[1px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-screen w-[260px] flex-col border-r border-white/10 bg-[#15182E] text-slate-200 transition-transform duration-200 ease-out lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-[76px] shrink-0 items-center justify-between px-5">
          <Link
            href="/admin/dashboard"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_8px_20px_-6px_rgba(234,88,12,0.55)]">
              <CiForkAndKnife className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <div className="text-[17px] font-bold tracking-tight text-white">
                Food <span className="text-[#F59E0B]">Shop</span>
              </div>
              <div className="text-[11px] font-medium text-slate-400">
                Admin HKT Portal
              </div>
            </div>
          </Link>

          {/* Nút đóng chỉ hiện trên màn < 992px */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            <FiX className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Điều hướng */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-3">
          <div className="px-3 pt-2 pb-2.5 text-[11px] font-semibold tracking-[0.08em] text-slate-400/90 uppercase">
            Điều hướng chính
          </div>

          <div className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              //phần active
              const active = isActive(pathname, item.base);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#3A3D98] text-white shadow-[0_10px_22px_-10px_rgba(45,49,122,0.9)]"
                      : "text-slate-200/90 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 ${
                        active ? "text-[#F59E0B]" : "text-slate-300"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* 1 gạch ngang phân cách */}
          <div className="my-4 border-t border-white/15" />

          <div className="space-y-1">
            {accountNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(pathname, item.base);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3.5 rounded-2xl px-4 py-3 text-sm font-medium text-slate-200/90 transition-colors hover:bg-white/[0.06] hover:text-white
                    ${
                      active
                        ? "bg-[#3A3D98] text-white shadow-[0_10px_22px_-10px_rgba(45,49,122,0.9)]"
                        : "text-slate-200/90 hover:bg-white/[0.06] hover:text-white"
                    }
                  `}
                >
                  <Icon
                    className={ `h-[18px] w-[18px] shrink-0
                      ${
                        active ? "text-[#F59E0B]" : "text-slate-300"
                      }
                    `}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}

            <Link
              href={`${process.env.NEXT_PUBLIC_API_URL}/account/logout`}
              onClick={onClose}
              className="flex items-center gap-3.5 rounded-2xl px-4 py-3 text-sm font-medium text-rose-400 transition-colors hover:bg-rose-500/10 hover:text-rose-300"
            >
              <FiPower className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>Đăng xuất</span>
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
}