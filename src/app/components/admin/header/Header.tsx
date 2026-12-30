"use client";

import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { FiBell, FiExternalLink, FiMenu } from "react-icons/fi";

interface HeaderProps {
  onOpen: () => void;
}

export function Header({ onOpen }: HeaderProps) {
  const { isLogin, infoAccount } = useAuth();
  return (
    <header className="fixed top-0 right-0 left-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:left-[260px]">
      {/* Trái: Nút menu (< 992px) */}
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpen}
          aria-label="Mở menu"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-[#161B33] hover:bg-slate-50 lg:hidden"
        >
          <FiMenu className="h-5 w-5" />
        </button>
      </div>

      {/* Phải: Xem trang client + Thông báo + Tài khoản */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <Link
          href="/"
          className="hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-[#2D317A] transition-colors hover:border-[#EA580C]/40 hover:bg-orange-50/50 hover:text-[#EA580C] md:inline-flex"
        >
          <span>Xem shop</span>
          <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          aria-label="Thông báo"
          className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-[#161B33]"
        >
          <FiBell className="h-[18px] w-[18px]" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#EA580C]" />
        </button>
        {isLogin && infoAccount && (
          <>
            <Link
              href="/admin/profile"
              className="flex items-center gap-2.5 rounded-xl py-1 pr-1 pl-1.5 transition-colors hover:bg-slate-50"
            >
              {/* <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-bold text-white shadow-[0_6px_14px_-4px_rgba(234,88,12,0.45)]">
                THK
              </div> */}
              <img src={infoAccount?.avatar} alt="Avatar" className="h-9 w-9 shrink-0 rounded-full object-cover" />
              <div className="hidden leading-tight sm:block">
                <div className="text-sm font-semibold text-[#161B33]">{infoAccount?.fullName}</div>
                <div className="text-[11px] text-slate-500">Quản trị viên</div>
              </div>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}