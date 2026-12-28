import { LuTicket } from "react-icons/lu";

function Row({
  label,
  value,
  valueClass = "text-gray-900",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <dt className="text-gray-500">{label}</dt>
      <dd className={`font-semibold ${valueClass}`}>{value}</dd>
    </div>
  );
}

/**
 * Phần cuối của thẻ giỏ hàng: ô mã giảm giá + chi tiết tiền.
 * Số liệu viết cứng để dựng giao diện, sau này truyền qua props.
 */
export default function OrderSummary() {
  return (
    <div className="border-t border-gray-100 p-4 sm:p-6">
      {/* Mã giảm giá */}
      <form className="sm:flex sm:items-center sm:justify-between sm:gap-6">
        <label
          htmlFor="voucher"
          className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 sm:mb-0"
        >
          <LuTicket className="h-4 w-4 text-blue-500" />
          Mã giảm giá
        </label>
        <div className="flex gap-2 sm:w-full sm:max-w-sm">
          <input
            id="voucher"
            name="voucher"
            type="text"
            placeholder="Nhập mã ưu đãi"
            className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Dùng mã
          </button>
        </div>
      </form>

      {/* Chi tiết tiền */}
      <dl className="mt-5 space-y-3">
        <Row label="Tạm tính (3 món)" value="289.000đ" />
        <Row
          label="Phí giao hàng"
          value="Miễn phí"
          valueClass="text-emerald-600"
        />
        <Row label="Giảm giá" value="-20.000đ" valueClass="text-rose-500" />
      </dl>

      <div className="mt-4 flex items-end justify-between gap-4 border-t border-gray-100 pt-4">
        <span className="text-base font-bold text-gray-900">Tổng cộng</span>
        <span className="text-2xl font-extrabold text-blue-600">269.000đ</span>
      </div>
    </div>
  );
}
