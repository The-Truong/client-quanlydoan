import Link from "next/link";
import { FiArrowLeft, FiPlus } from "react-icons/fi";

export default function CreateCategoryPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Tạo danh mục
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Thêm mới nhóm món ăn cho hệ thống quản trị Foodie Shop.
        </p>
      </div>

      {/* Form tạo danh mục */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Hàng 1: Tên danh mục + Danh mục cha */}
            <div className="min-w-0">
              <label
                htmlFor="category-name"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Tên danh mục
              </label>
              <input
                id="category-name"
                name="name"
                type="text"
                placeholder="Nhập tên danh mục..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="category-parent"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Danh mục cha
              </label>
              <select
                id="category-parent"
                name="parentId"
                defaultValue=""
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              >
                <option value="">-- Chọn danh mục --</option>
                <option value="CAT-01">Cơm văn phòng</option>
                <option value="CAT-02">Bún &amp; Phở</option>
                <option value="CAT-03">Đồ uống &amp; Trà sữa</option>
                <option value="CAT-04">Combo ăn vặt</option>
              </select>
            </div>

            {/* Hàng 2: Vị trí + Trạng thái */}
            <div className="min-w-0">
              <label
                htmlFor="category-position"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Vị trí
              </label>
              <input
                id="category-position"
                name="position"
                type="number"
                min={1}
                placeholder="Tự động hoặc nhập số (vd: 1)"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="category-status"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Trạng thái
              </label>
              <select
                id="category-status"
                name="status"
                defaultValue="active"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              >
                <option value="active">Hoạt động</option>
                <option value="paused">Tạm dừng</option>
              </select>
            </div>

            {/* Hàng 3: Ảnh đại diện chiếm 2 cột */}
            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="category-avatar"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Ảnh đại diện
              </label>
              <input
                id="category-avatar"
                name="avatar"
                type="file"
                accept="image/*"
                className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-slate-200 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#161B33] hover:file:bg-slate-100"
              />
            </div>

            {/* Hàng 4: Mô tả chiếm 2 cột */}
            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="category-description"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Mô tả
              </label>
              <textarea
                id="category-description"
                name="description"
                rows={4}
                placeholder="Nhập mô tả ngắn cho danh mục..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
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
              href="/admin/category/list"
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