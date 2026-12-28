import { LuMapPin, LuMinus, LuPlus, LuTrash2 } from "react-icons/lu";

type CartItemRowProps = {
  name: string;
  emoji: string;
  /** class màu nền ô ảnh, ví dụ "bg-sky-50" */
  bg: string;
  location: string;
  /** đã định dạng sẵn, ví dụ "45.000đ" */
  unitPrice: string;
  quantity: number;
  /** thành tiền đã định dạng sẵn, ví dụ "90.000đ" */
  totalPrice: string;
};

/**
 * Bố cục theo bề rộng của CHÍNH hàng này (container query), không theo màn hình:
 * - hàng hẹp (< 42rem): ảnh + tên món ở trên, cụm số lượng / thành tiền / xóa xuống dòng dưới
 * - hàng rộng (>= 42rem): ba cột ảnh | tên món | cụm điều khiển
 * Cột chứa danh sách đổi độ rộng theo breakpoint nên dùng container query sẽ không bị lệch.
 */
export default function CartItemRow({
  name,
  emoji,
  bg,
  location,
  unitPrice,
  quantity,
  totalPrice,
}: CartItemRowProps) {
  return (
    <li className="@container">
      <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-3 p-4 @2xl:grid-cols-[6rem_minmax(0,1fr)_auto] @2xl:items-center @2xl:gap-x-5 @2xl:p-5">
        {/* Ảnh tạm bằng emoji */}
        <div
          aria-hidden="true"
          className={`flex h-20 w-20 items-center justify-center rounded-xl text-4xl @2xl:h-24 @2xl:w-24 @2xl:text-5xl ${bg}`}
        >
          {emoji}
        </div>

        {/* Thông tin món */}
        <div className="min-w-0">
          <h3 className="line-clamp-2 font-semibold text-gray-900">{name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
            <LuMapPin className="h-4 w-4 shrink-0 text-blue-500" />
            <span className="truncate">{location}</span>
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Đơn giá:{" "}
            <span className="font-medium text-gray-700">{unitPrice}</span>
          </p>
        </div>

        {/* Số lượng, thành tiền, xóa */}
        <div className="col-span-2 flex items-center justify-between gap-4 @2xl:col-span-1 @2xl:justify-end @2xl:gap-5">
          <div
            role="group"
            aria-label={`Số lượng ${name}`}
            className="flex items-center rounded-full border border-gray-200"
          >
            <button
              type="button"
              aria-label="Giảm số lượng"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
            >
              <LuMinus className="h-4 w-4" />
            </button>
            <input
              type="text"
              inputMode="numeric"
              defaultValue={quantity}
              aria-label="Số lượng"
              className="w-9 bg-transparent text-center text-sm font-semibold text-gray-900"
            />
            <button
              type="button"
              aria-label="Tăng số lượng"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-600 transition hover:bg-gray-100"
            >
              <LuPlus className="h-4 w-4" />
            </button>
          </div>

          <p className="ml-auto min-w-24 text-right text-base font-extrabold text-blue-600">
            {totalPrice}
          </p>

          <button
            type="button"
            aria-label={`Xóa ${name} khỏi giỏ hàng`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-rose-50 hover:text-rose-500"
          >
            <LuTrash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </li>
  );
}
