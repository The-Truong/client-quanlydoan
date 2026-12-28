import Link from "next/link";
import {
  FiEdit2,
  FiKey,
  FiPlus,
  FiRotateCcw,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";

interface AdminAccountItem {
  id: string;
  fullName: string;
  avatar: string;
  email: string;
  phone: string;
  roleGroup: string;
  position: string;
  status: "active" | "paused";
}

const adminAccounts: AdminAccountItem[] = [
  {
    id: "ADM-01",
    fullName: "Thế Trường",
    avatar: "/images/avatars/admin-1.jpg",
    email: "nttruong.dhti17a2hn@sv.uneti.edu.vn",
    phone: "0123456789",
    roleGroup: "Quản lý danh mục",
    position: "Giám đốc",
    status: "active",
  },
  {
    id: "ADM-02",
    fullName: "Nguyễn Văn Tèo",
    avatar: "/images/avatars/admin-2.jpg",
    email: "nguyenvanteo@gmail.com",
    phone: "0987654321",
    roleGroup: "Quản trị viên",
    position: "Giám đốc",
    status: "active",
  },
  {
    id: "ADM-03",
    fullName: "Trần Hoàng Nam",
    avatar: "/images/avatars/admin-3.jpg",
    email: "nam.th@28food.vn",
    phone: "0912345678",
    roleGroup: "Biên tập nội dung",
    position: "Trưởng nhóm",
    status: "paused",
  },
];

export default function AdminAccountListPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Danh sách tài khoản quản trị
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Quản lý tài khoản nhân sự, lọc theo trạng thái, nhóm quyền và khoảng ngày.
        </p>
      </div>

      {/* Bộ lọc */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          {/* Trạng thái */}
          <div className="min-w-0 lg:col-span-2">
            <label
              htmlFor="filter-status"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Trạng thái
            </label>
            <select
              id="filter-status"
              defaultValue="all"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả</option>
              <option value="active">Hoạt động</option>
              <option value="paused">Tạm dừng</option>
            </select>
          </div>

          {/* Nhóm quyền */}
          <div className="min-w-0 lg:col-span-3">
            <label
              htmlFor="filter-role"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Nhóm quyền
            </label>
            <select
              id="filter-role"
              defaultValue="all"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả nhóm quyền</option>
              <option value="Quản trị viên">Quản trị viên</option>
              <option value="Quản lý danh mục">Quản lý danh mục</option>
              <option value="Biên tập nội dung">Biên tập nội dung</option>
            </select>
          </div>

          {/* Ngày bắt đầu */}
          <div className="min-w-0 lg:col-span-2">
            <label
              htmlFor="filter-start-date"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Ngày bắt đầu
            </label>
            <input
              id="filter-start-date"
              type="date"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Ngày kết thúc */}
          <div className="min-w-0 lg:col-span-3">
            <label
              htmlFor="filter-end-date"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Ngày kết thúc
            </label>
            <input
              id="filter-end-date"
              type="date"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Xóa bộ lọc */}
          <div className="min-w-0 lg:col-span-2">
            <button
              type="button"
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#EF3826] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95 lg:w-auto"
            >
              <FiRotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Xóa bộ lọc</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hàng dưới: Hành động + Tìm kiếm + Tạo mới */}
      <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Hành động hàng loạt"
            defaultValue=""
            className="h-10 min-w-[165px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none sm:flex-initial"
          >
            <option value="">Hành động</option>
            <option value="active">Hoạt động</option>
            <option value="paused">Tạm dừng</option>
            <option value="delete">Xóa</option>
          </select>

          <button
            type="button"
            className="h-10 shrink-0 cursor-pointer rounded-xl bg-[#EF3826] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            Áp dụng
          </button>
        </div>

        <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1 sm:w-[260px] sm:flex-initial">
            <FiSearch
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Tìm tên, email hoặc SĐT..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          <Link
            href="/admin/setting/account-admin/create"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
          >
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            <span>Tạo mới</span>
          </Link>
        </div>
      </section>

      {/* Bảng tài khoản quản trị */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Chọn tất cả tài khoản"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                  />
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Họ tên</th>
                <th className="px-4 py-3 whitespace-nowrap">Ảnh đại diện</th>
                <th className="px-4 py-3 whitespace-nowrap">Email</th>
                <th className="px-4 py-3 whitespace-nowrap">Số điện thoại</th>
                <th className="px-4 py-3 whitespace-nowrap">Nhóm quyền</th>
                <th className="px-4 py-3 whitespace-nowrap">Chức vụ</th>
                <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {adminAccounts.map((acc) => (
                <tr key={acc.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Chọn ${acc.fullName}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {acc.fullName}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <img
                      src={acc.avatar}
                      alt={acc.fullName}
                      className="h-[60px] w-[60px] rounded-[6px] border border-slate-200 object-cover"
                    />
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                    {acc.email}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                    {acc.phone}
                  </td>

                  <td className="px-4 py-3.5 font-medium whitespace-nowrap text-[#2D317A]">
                    {acc.roleGroup}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-700">
                    {acc.position}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {acc.status === "active" ? (
                      <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                        Hoạt động
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                        Tạm dừng
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <Link
                        href={`/admin/setting/account-admin/${acc.id}/edit`}
                        aria-label={`Chỉnh sửa ${acc.fullName}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-indigo-50 hover:text-[#2D317A]"
                      >
                        <FiEdit2 className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/admin/setting/account-admin/${acc.id}/password`}
                        aria-label={`Đổi mật khẩu ${acc.fullName}`}
                        className="inline-flex h-8 w-8 items-center justify-center border-l border-slate-200 text-slate-600 transition-colors hover:bg-amber-50 hover:text-amber-600"
                      >
                        <FiKey className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        aria-label={`Xóa ${acc.fullName}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border-l border-slate-200 text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <FiTrash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}