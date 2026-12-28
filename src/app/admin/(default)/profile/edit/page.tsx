import Link from "next/link";
import { FiLock, FiSave, FiX } from "react-icons/fi";

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  role: string;
  avatar: string;
}

const profile: UserProfile = {
  fullName: "Nguyễn Văn Tèo",
  email: "nguyenvanteo@gmail.com",
  phone: "0987654321",
  position: "Giám đốc",
  role: "Quản trị viên",
  avatar: "/images/users/avatar-1.jpg",
};

export default function ProfilePage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Thông tin cá nhân
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Xem và cập nhật thông tin tài khoản quản trị Foodie Shop.
        </p>
      </div>

      {/* Form thông tin cá nhân */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Hàng 1: Họ tên * + Email * */}
            <div className="min-w-0">
              <label
                htmlFor="profile-fullname"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Họ tên <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="profile-fullname"
                name="fullName"
                type="text"
                required
                defaultValue={profile.fullName}
                placeholder="Nhập họ tên..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="profile-email"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Email <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="profile-email"
                name="email"
                type="email"
                required
                defaultValue={profile.email}
                placeholder="Nhập email..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Hàng 2: Số điện thoại + Chức vụ */}
            <div className="min-w-0">
              <label
                htmlFor="profile-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Số điện thoại
              </label>
              <input
                id="profile-phone"
                name="phone"
                type="tel"
                defaultValue={profile.phone}
                placeholder="Nhập số điện thoại..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="profile-position"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Chức vụ
              </label>
              <input
                id="profile-position"
                name="position"
                type="text"
                readOnly
                defaultValue={profile.position}
                className="h-10 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 text-sm font-medium text-slate-500 focus:outline-none"
              />
            </div>

            {/* Hàng 3: Nhóm quyền (giữ cột trái như mẫu) */}
            <div className="min-w-0">
              <label
                htmlFor="profile-role"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Nhóm quyền
              </label>
              <input
                id="profile-role"
                name="role"
                type="text"
                readOnly
                defaultValue={profile.role}
                className="h-10 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 text-sm font-medium text-slate-500 focus:outline-none"
              />
            </div>

            <div className="hidden md:block" aria-hidden="true" />

            {/* Hàng 4: Ảnh đại diện (khung xem trước + nút X + input file thường) */}
            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="profile-avatar"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Ảnh đại diện
              </label>

              <div className="space-y-3">
                <input
                  id="profile-avatar"
                  name="avatar"
                  type="file"
                  accept="image/*"
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-slate-200 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#161B33] hover:file:bg-slate-100 sm:max-w-sm"
                />
              </div>
            </div>
          </div>

          {/* Cụm nút Cập nhật + Đổi mật khẩu căn giữa */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex h-10 min-w-[180px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
            >
              <FiSave className="h-4 w-4" aria-hidden="true" />
              <span>Cập nhật</span>
            </button>

            <Link
              href="/admin/profile/change-password"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D317A] transition-colors hover:text-[#EA580C] hover:underline"
            >
              <FiLock className="h-4 w-4" aria-hidden="true" />
              <span>Đổi mật khẩu</span>
            </Link>
          </div>
        </form>
      </section>
    </div>
  );
}