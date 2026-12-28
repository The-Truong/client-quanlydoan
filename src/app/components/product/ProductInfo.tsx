import { FaStar } from "react-icons/fa";
import {
  LuClock,
  LuMapPin,
  LuMinus,
  LuPlus,
  LuShoppingCart,
  LuTruck,
} from "react-icons/lu";

// Phần 1 bên phải: thông tin món + số lượng + thêm giỏ hàng.
// Dữ liệu viết cứng để dựng giao diện, chưa xử lý chức năng.
export default function ProductInfo() {
  return (
    <div>
      <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-blue-600">
        Món bán chạy
      </span>

      <h1 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">
        Cơm tấm sườn bì chả
      </h1>

      {/* Đánh giá + tình trạng */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <p className="flex items-center gap-2">
          <span className="flex items-center gap-0.5 text-amber-400">
            <FaStar className="h-4 w-4" />
            <FaStar className="h-4 w-4" />
            <FaStar className="h-4 w-4" />
            <FaStar className="h-4 w-4" />
            <FaStar className="h-4 w-4" />
          </span>
          <span className="font-semibold text-gray-900">4.8</span>
          <span className="text-gray-400">(1,2k đánh giá)</span>
        </p>
        <span aria-hidden="true" className="hidden h-4 w-px bg-gray-200 sm:block" />
        <p className="font-medium text-emerald-600">Còn 12 suất</p>
      </div>

      {/* Giá */}
      <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-2xl bg-gray-50 px-5 py-4">
        <span className="text-3xl font-extrabold text-blue-600">45.000đ</span>
        <span className="text-base text-gray-400 line-through">55.000đ</span>
        <span className="rounded bg-rose-500 px-2 py-0.5 text-xs font-bold text-white">
          -18%
        </span>
      </div>

      <p className="mt-5 text-gray-600">
        Sườn nướng mật ong, bì, chả trứng ăn cùng cơm tấm dẻo thơm và nước mắm
        chua ngọt.
      </p>

      {/* Thông tin giao hàng */}
      <ul className="mt-5 space-y-3 text-sm">
        <li className="flex items-start gap-3">
          <LuMapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
          <span className="text-gray-600">
            Địa điểm:{" "}
            <span className="font-semibold text-gray-900">
              Quận 1, TP. Hồ Chí Minh
            </span>
          </span>
        </li>
        <li className="flex items-start gap-3">
          <LuClock className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
          <span className="text-gray-600">
            Giao hàng trong{" "}
            <span className="font-semibold text-gray-900">25 – 35 phút</span>
          </span>
        </li>
        <li className="flex items-start gap-3">
          <LuTruck className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
          <span className="text-gray-600">
            Miễn phí giao hàng cho đơn từ{" "}
            <span className="font-semibold text-gray-900">150.000đ</span>
          </span>
        </li>
      </ul>

      {/* Số lượng + thêm giỏ hàng */}
      <div className="mt-6 border-t border-gray-100 pt-6">
        <p className="mb-3 text-sm font-semibold text-gray-900">Số lượng</p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Số lượng"
            className="flex w-fit items-center rounded-full border border-gray-200"
          >
            <button
              type="button"
              aria-label="Giảm số lượng"
              className="flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
            >
              <LuMinus className="h-4 w-4" />
            </button>
            <input
              type="text"
              inputMode="numeric"
              defaultValue={1}
              aria-label="Số lượng"
              className="w-12 bg-transparent text-center text-base font-semibold text-gray-900"
            />
            <button
              type="button"
              aria-label="Tăng số lượng"
              className="flex h-11 w-11 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
            >
              <LuPlus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-blue-600"
          >
            <LuShoppingCart className="h-5 w-5" />
            Thêm vào giỏ hàng
          </button>
        </div>
      </div>
    </div>
  );
}
