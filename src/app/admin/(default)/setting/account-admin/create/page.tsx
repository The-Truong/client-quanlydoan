import Link from "next/link";
import { FiArrowLeft, FiPlus } from "react-icons/fi";

export default function CreateAdminAccountPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Tạo tài khoản quản trị
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Thêm tài khoản nhân sự, gán nhóm quyền và trạng thái hoạt động.
        </p>
      </div>

      {/* Form tạo tài khoản quản trị */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Họ tên */}
            <div className="min-w-0">
              <label
                htmlFor="admin-fullname"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Họ tên <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="admin-fullname"
                name="fullName"
                type="text"
                required
                placeholder="Nhập họ tên..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Email */}
            <div className="min-w-0">
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Email <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                placeholder="Nhập email..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Số điện thoại */}
            <div className="min-w-0">
              <label
                htmlFor="admin-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Số điện thoại
              </label>
              <input
                id="admin-phone"
                name="phone"
                type="tel"
                placeholder="Nhập số điện thoại..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Chọn quyền */}
            <div className="min-w-0">
              <label
                htmlFor="admin-role"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Chọn quyền <span className="text-[#EF3826]">*</span>
              </label>
              <select
                id="admin-role"
                name="roleId"
                required
                defaultValue=""
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              >
                <option value="">-- Chọn nhóm quyền --</option>
                <option value="ROLE-01">Quản lý danh mục</option>
                <option value="ROLE-02">Quản trị viên</option>
              </select>
            </div>

            {/* Chức vụ */}
            <div className="min-w-0">
              <label
                htmlFor="admin-position"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Chức vụ
              </label>
              <input
                id="admin-position"
                name="position"
                type="text"
                placeholder="Nhập chức vụ..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Trạng thái */}
            <div className="min-w-0">
              <label
                htmlFor="admin-status"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Trạng thái
              </label>
              <select
                id="admin-status"
                name="status"
                defaultValue="init"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              >
                <option value="init">Khởi tạo</option>
                <option value="active">Hoạt động</option>
                <option value="paused">Tạm dừng</option>
              </select>
            </div>

            {/* Mật khẩu */}
            <div className="min-w-0">
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Mật khẩu <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                placeholder="Nhập mật khẩu..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Ảnh đại diện (input file thuần, không sự kiện) */}
            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="admin-avatar"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Ảnh đại diện
              </label>
              <input
                id="admin-avatar"
                name="avatar"
                type="file"
                accept="image/*"
                className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-slate-200 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#161B33] hover:file:bg-slate-100"
              />
            </div>
          </div>

          {/* Cụm nút Tạo mới + Quay lại danh sách căn giữa */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex h-10 min-w-[180px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
            >
              <FiPlus className="h-4 w-4" aria-hidden="true" />
              <span>Tạo mới</span>
            </button>

            <Link
              href="/admin/setting/account-admin/list"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D317A] transition-colors hover:text-[#EA580C] hover:underline"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Quay lại danh sách</span>
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}