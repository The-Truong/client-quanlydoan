import Link from "next/link";
import { FiArrowLeft, FiCheck, FiPlus } from "react-icons/fi";

const LOCATION_OPTIONS = [
  { value: "ha-noi", label: "Hà Nội" },
  { value: "da-nang", label: "Đà Nẵng" },
  { value: "nha-trang", label: "Nha Trang" },
  { value: "ho-chi-minh", label: "Hồ Chí Minh" },
  // Dữ liệu mẫu bổ sung để bạn xem trước hiệu ứng scroll
  { value: "hai-phong", label: "Hải Phòng" },
  { value: "hue", label: "Huế" },
  { value: "da-lat", label: "Đà Lạt" },
  { value: "can-tho", label: "Cần Thơ" },
];

export default function CreateFoodPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Tạo đồ ăn
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Thêm mới món ăn cho hệ thống quản trị Foodie Shop.
        </p>
      </div>

      {/* Form tạo đồ ăn */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Hàng 1: Tên đồ ăn + Danh mục */}
            <div className="min-w-0">
              <label
                htmlFor="food-name"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Tên đồ ăn
              </label>
              <input
                id="food-name"
                name="name"
                type="text"
                placeholder="Nhập tên đồ ăn..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="food-category"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Danh mục
              </label>
              <select
                id="food-category"
                name="categoryId"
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
                htmlFor="food-position"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Vị trí
              </label>
              <input
                id="food-position"
                name="position"
                type="number"
                min={1}
                placeholder="Tự động hoặc nhập số (vd: 1)"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="food-status"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Trạng thái
              </label>
              <select
                id="food-status"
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
                htmlFor="food-avatar"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Ảnh đại diện
              </label>
              <input
                id="food-avatar"
                name="avatar"
                type="file"
                accept="image/*"
                className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-slate-200 file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#161B33] hover:file:bg-slate-100"
              />
            </div>

            {/* Hàng 4: Giá cũ + Giá mới cùng 1 hàng trên màn lớn */}
            <div className="min-w-0">
              <label
                htmlFor="food-price-old"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Giá cũ
              </label>
              <input
                id="food-price-old"
                name="priceOld"
                type="number"
                min={0}
                placeholder="vd: 65000"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="food-price-new"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Giá mới
              </label>
              <input
                id="food-price-new"
                name="priceNew"
                type="number"
                min={0}
                placeholder="vd: 49000"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Hàng 5: Số lượng còn lại + Địa điểm cùng 1 hàng trên màn lớn */}
            <div className="min-w-0">
              <label
                htmlFor="food-stock"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Số lượng còn lại
              </label>
              <input
                id="food-stock"
                name="stock"
                type="number"
                min={0}
                placeholder="vd: 50"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <span
                id="food-locations-label"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Địa điểm
              </span>
              <div
                role="group"
                aria-labelledby="food-locations-label"
                className="max-h-40 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3.5"
              >
                <div className="space-y-3">
                  {LOCATION_OPTIONS.map((loc) => (
                    <label
                      key={loc.value}
                      className="flex w-fit cursor-pointer select-none items-center gap-3.5 text-sm text-[#161B33]"
                    >
                      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
                        <input
                          type="checkbox"
                          name="locations"
                          value={loc.value}
                          className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-slate-300 bg-white transition-colors checked:border-[#F59E0B] checked:bg-[#F59E0B] focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                        />
                        <FiCheck
                          className="pointer-events-none absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                          aria-hidden="true"
                        />
                      </span>
                      <span>{loc.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Hàng 6: Thông tin món ăn (textarea) chiếm 2 cột */}
            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="food-information"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Thông tin món ăn
              </label>
              <textarea
                id="food-information"
                name="information"
                rows={4}
                placeholder="Nhập thông tin chi tiết về món ăn..."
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
              href="/admin/food/list"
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