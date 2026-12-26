import Link from "next/link";
import { CiForkAndKnife } from "react-icons/ci";
import { FiShield } from "react-icons/fi";

export default function OtpPassword() {
  return (
    <div className="mx-auto w-full max-w-[448px] rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.45)] sm:p-8">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)]">
        <CiForkAndKnife className="h-6 w-6 text-white" aria-hidden="true" />
      </div>

      <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">
        Food <span className="text-[#EA580C]">Shop</span>
      </h1>
      <p className="mt-1.5 mb-6 text-center text-sm text-slate-500">
        Nhập mã OTP gồm 6 chữ số đã gửi tới email của bạn
      </p>

      <form className="grid gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="otp" className="text-xs font-semibold text-[#161B33]">
            Mã OTP
          </label>
          <div className="relative">
            <FiShield
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="otp"
              name="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Nhập mã OTP"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 pr-4 pl-10 text-center text-base font-semibold tracking-[0.35em] text-slate-900 placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gradient-to-br from-amber-500 to-orange-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] hover:opacity-95"
        >
          Xác thực
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Chưa nhận được mã?{" "}
        <Link href="/admin/account/forgot-password" className="font-bold text-[#EA580C] hover:underline">
          Gửi lại OTP
        </Link>
      </p>

      <p className="mt-4 text-center text-[11px] text-slate-400">
        © 2026 Foodie Shop. Bảo lưu mọi quyền.
      </p>
    </div>
  );
}