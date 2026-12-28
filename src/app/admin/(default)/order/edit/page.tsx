import Link from "next/link";
import { FiArrowLeft, FiSave } from "react-icons/fi";

type OrderStatus = "pending" | "confirmed" | "completed" | "cancelled";
type PaymentMethod = "cash" | "momo" | "bank";
type PaymentStatus = "paid" | "unpaid" | "refunded";

interface OrderFoodItem {
  id: string;
  name: string;
  avatar: string;
  quantity: number;
  price: string;
  location?: string;
  note?: string;
}

interface OrderDetail {
  id: string;
  customer: {
    fullName: string;
    phone: string;
    note: string;
  };
  items: OrderFoodItem[];
  payment: {
    method: PaymentMethod;
    status: PaymentStatus;
    subtotal: string;
    total: string;
  };
  status: OrderStatus;
  createdAt: {
    time: string;
    date: string;
  };
}

const paymentStatusLabel: Record<PaymentStatus, string> = {
  paid: "Đã thanh toán",
  unpaid: "Chưa thanh toán",
  refunded: "Đã hoàn tiền",
};

const order: OrderDetail = {
  id: "OD000001",
  customer: {
    fullName: "Lê Văn A",
    phone: "0912345678",
    note: "Ít cay, giao giờ trưa",
  },
  items: [
    {
      id: "FOOD-01",
      name: "Cơm gà xối mỡ",
      avatar: "/images/foods/com-ga-xoi-mo.jpg",
      quantity: 2,
      price: "55.000đ",
      location: "Hà Nội",
      note: "Thêm nước tương",
    },
    {
      id: "FOOD-03",
      name: "Trà sữa trân châu đường đen",
      avatar: "/images/foods/tra-sua.jpg",
      quantity: 1,
      price: "42.000đ",
      location: "Hà Nội",
      note: "50% đường, ít đá",
    },
  ],
  payment: {
    method: "momo",
    status: "paid",
    subtotal: "152.000đ",
    total: "152.000đ",
  },
  status: "pending",
  createdAt: {
    time: "16:20",
    date: "28/12/2026",
  },
};

export default function EditOrderPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Chỉnh sửa đơn hàng
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Cập nhật thông tin khách hàng, phương thức thanh toán và trạng thái cho đơn{" "}
          <span className="font-semibold text-[#2D317A]">#{order.id}</span>.
        </p>
      </div>

      {/* Form chỉnh sửa đơn hàng */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-6">
        <form className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Hàng 1: Tên khách hàng + Số điện thoại */}
            <div className="min-w-0">
              <label
                htmlFor="order-customer-name"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Tên khách hàng
              </label>
              <input
                id="order-customer-name"
                name="fullName"
                type="text"
                defaultValue={order.customer.fullName}
                placeholder="Nhập tên khách hàng..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="order-phone"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Số điện thoại
              </label>
              <input
                id="order-phone"
                name="phone"
                type="tel"
                defaultValue={order.customer.phone}
                placeholder="Nhập số điện thoại..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Hàng 2: Phương thức thanh toán (select) + Trạng thái thanh toán (không chỉnh sửa) */}
            <div className="min-w-0">
              <label
                htmlFor="order-payment-method"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Phương thức thanh toán
              </label>
              <select
                id="order-payment-method"
                name="paymentMethod"
                defaultValue={order.payment.method}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              >
                <option value="cash">Tiền mặt (COD)</option>
                <option value="momo">Ví MoMo</option>
                <option value="bank">Chuyển khoản</option>
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="order-payment-status"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Trạng thái thanh toán
              </label>
              <input
                id="order-payment-status"
                name="paymentStatus"
                type="text"
                readOnly
                defaultValue={paymentStatusLabel[order.payment.status]}
                className="h-10 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 text-sm font-medium text-slate-500 focus:outline-none"
              />
            </div>

            {/* Hàng 3: Ngày đặt (không chỉnh sửa) + Trạng thái (select) */}
            <div className="min-w-0">
              <label
                htmlFor="order-created-at"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Ngày đặt
              </label>
              <input
                id="order-created-at"
                name="createdAt"
                type="text"
                readOnly
                defaultValue={`${order.createdAt.time} - ${order.createdAt.date}`}
                className="h-10 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3.5 text-sm font-medium text-slate-500 focus:outline-none"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="order-status"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Trạng thái
              </label>
              <select
                id="order-status"
                name="status"
                defaultValue={order.status}
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              >
                <option value="pending">Khởi tạo</option>
                <option value="confirmed">Đã xác nhận</option>
                <option value="completed">Hoàn thành</option>
                <option value="cancelled">Đã hủy</option>
              </select>
            </div>

            {/* Hàng 4: Ghi chú chiếm 2 cột */}
            <div className="min-w-0 md:col-span-2">
              <label
                htmlFor="order-note"
                className="mb-1.5 block text-xs font-semibold text-slate-600"
              >
                Ghi chú
              </label>
              <textarea
                id="order-note"
                name="note"
                rows={4}
                defaultValue={order.customer.note}
                placeholder="Nhập ghi chú đơn hàng..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Hàng 5: Danh sách đồ ăn + Thanh toán */}
            <div className="min-w-0 border-t border-slate-100 pt-5 md:col-span-2">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Cột trái: Danh sách đồ ăn */}
                <div className="min-w-0">
                  <h2 className="mb-3 text-xs font-semibold text-slate-600">
                    Danh sách đồ ăn
                  </h2>
                  <div className="space-y-4">
                    {order.items.map((food) => (
                      <div key={food.id} className="flex items-start gap-3.5">
                        <img
                          src={food.avatar}
                          alt={food.name}
                          className="h-[92px] w-[92px] shrink-0 rounded-xl border border-slate-200 object-cover"
                        />
                        <div className="min-w-0 space-y-0.5 text-xs leading-5 text-slate-600">
                          <div className="text-sm font-semibold text-[#161B33]">
                            {food.name}
                          </div>
                          <div>
                            Số lượng: {food.quantity} x {food.price}
                          </div>
                          {food.location && <div>Địa điểm: {food.location}</div>}
                          {food.note && <div>Ghi chú: {food.note}</div>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cột phải: Thanh toán */}
                <div className="min-w-0">
                  <h2 className="mb-3 text-xs font-semibold text-slate-600">
                    Thanh toán
                  </h2>
                  <div className="space-y-1 text-sm leading-6 text-slate-600">
                    <div>
                      Tổng tiền:{" "}
                      <span className="font-medium text-[#161B33]">
                        {order.payment.subtotal}
                      </span>
                    </div>
                    <div>
                      Thanh toán:{" "}
                      <span className="font-semibold text-[#EF3826]">
                        {order.payment.total}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cụm nút Cập nhật + Quay lại danh sách căn giữa */}
          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex h-10 min-w-[180px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
            >
              <FiSave className="h-4 w-4" aria-hidden="true" />
              <span>Cập nhật</span>
            </button>

            <Link
              href="/admin/order/list"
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