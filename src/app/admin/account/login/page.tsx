import Link from "next/link";
import { CiForkAndKnife } from "react-icons/ci";
import { FiLock, FiMail } from "react-icons/fi";

export default function Login() {
  return (
    <div className="mx-auto w-full max-w-[448px] rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.45)] sm:p-8">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)]">
        <CiForkAndKnife className="h-6 w-6 text-white" aria-hidden="true" />
      </div>

      <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">
        Food <span className="text-[#EA580C]">Shop</span>
      </h1>
      <p className="mt-1.5 mb-6 text-center text-sm text-slate-500">
        Đăng nhập vào tài khoản Foodie Shop của bạn
      </p>

      <form className="grid gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-semibold text-[#161B33]">
            Email
          </label>
          <div className="relative">
            <FiMail
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Nhập email của bạn"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-xs font-semibold text-[#161B33]">
            Password
          </label>
          <div className="relative">
            <FiLock
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Nhập mật khẩu"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
            <span
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            >
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <label htmlFor="remember" className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
            <input
              id="remember"
              type="checkbox"
              className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#EA580C]"
            />
            <span>Ghi nhớ đăng nhập</span>
          </label>

          <Link
            href="/admin/account/forgot-password"
            className="text-sm font-medium text-[#2D317A] hover:text-[#EA580C]"
          >
            Quên mật khẩu?
          </Link>
        </div>

        <button
          type="submit"
          className="mt-1 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gradient-to-br from-amber-500 to-orange-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] hover:opacity-95"
        >
          Đăng nhập
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Bạn chưa có tài khoản?{" "}
        <Link href="/admin/account/register" className="font-bold text-[#EA580C] hover:underline">
          Đăng ký ngay
        </Link>
      </p>

      <p className="mt-4 text-center text-[11px] text-slate-400">
        © 2026 Foodie Shop. Bảo lưu mọi quyền.
      </p>
    </div>
  );
}