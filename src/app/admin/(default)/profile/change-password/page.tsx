import { FiLock } from "react-icons/fi";

export default function ChangePasswordPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Đổi mật khẩu
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Cập nhật mật khẩu mới cho tài khoản quản trị Foodie Shop.
        </p>
      </div>

      {/* Form đổi mật khẩu */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Mật khẩu mới */}
            <div className="min-w-0">
              <label
                htmlFor="new-password"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Mật khẩu mới <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="new-password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                placeholder="Nhập mật khẩu mới..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Nhập lại mật khẩu mới */}
            <div className="min-w-0">
              <label
                htmlFor="confirm-password"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Nhập lại mật khẩu mới <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                placeholder="Nhập lại mật khẩu mới..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Nút Đổi mật khẩu căn giữa */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex h-10 min-w-[180px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
            >
              <FiLock className="h-4 w-4" aria-hidden="true" />
              <span>Đổi mật khẩu</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}