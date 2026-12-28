import Link from "next/link";
import { FiArrowLeft, FiPlus } from "react-icons/fi";

const PERMISSIONS = [
  { id: "dashboard.view", label: "Xem trang tổng quan" },
  { id: "category.view", label: "Xem danh mục" },
  { id: "category.create", label: "Tạo danh mục" },
  { id: "category.edit", label: "Sửa danh mục" },
  { id: "category.delete", label: "Xóa danh mục" },
  { id: "food.view", label: "Xem món ăn" },
  { id: "food.create", label: "Tạo món ăn" },
  { id: "food.edit", label: "Sửa món ăn" },
  { id: "food.delete", label: "Xóa món ăn" },
  { id: "order.view", label: "Xem đơn hàng" },
  { id: "order.update", label: "Cập nhật đơn hàng" },
  { id: "settings.manage", label: "Quản lý cài đặt chung" },
];

export default function CreateRolePage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Tạo nhóm quyền
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Thêm mới nhóm quyền và chọn phạm vi truy cập cho hệ thống quản trị.
        </p>
      </div>

      {/* Form tạo nhóm quyền */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Hàng 1: Tên nhóm quyền * + Mô tả ngắn */}
            <div className="min-w-0">
              <label
                htmlFor="role-name"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Tên nhóm quyền <span className="text-[#EF3826]">*</span>
              </label>
              <input
                id="role-name"
                name="name"
                type="text"
                required
                placeholder="Nhập tên nhóm quyền..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="role-description"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Mô tả ngắn
              </label>
              <input
                id="role-description"
                name="description"
                type="text"
                placeholder="Nhập mô tả ngắn..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Hàng 2: Phân quyền */}
            <div className="min-w-0">
              <span className="mb-1.5 block text-xs font-semibold text-slate-600">
                Phân quyền
              </span>
              <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="grid gap-2">
                  {PERMISSIONS.map((perm) => (
                    <label
                      key={perm.id}
                      htmlFor={`perm-${perm.id}`}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-[#161B33] transition-colors hover:bg-white"
                    >
                      <input
                        id={`perm-${perm.id}`}
                        name="permissions"
                        type="checkbox"
                        value={perm.id}
                        className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#EA580C]"
                      />
                      <span>{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>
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
              href="/admin/setting/role/list"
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