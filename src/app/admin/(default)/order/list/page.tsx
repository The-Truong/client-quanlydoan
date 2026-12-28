import Link from "next/link";
import {
  FiEdit2,
  FiRotateCcw,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";

type OrderStatus = "pending" | "confirmed" | "completed" | "cancelled";
type PaymentMethod = "cash" | "momo" | "bank";
type PaymentStatus = "paid" | "unpaid" | "refunded";

interface OrderFoodItem {
  id: string;
  name: string;
  avatar: string;
  quantity: number;
  price: string;
  note?: string;
}

interface OrderItem {
  id: string;
  customer: {
    fullName: string;
    phone: string;
    note?: string;
  };
  items: OrderFoodItem[];
  payment: {
    total: string;
    method: PaymentMethod;
    status: PaymentStatus;
  };
  status: OrderStatus;
  createdAt: {
    time: string;
    date: string;
  };
}

const paymentMethodLabel: Record<PaymentMethod, string> = {
  cash: "Tiền mặt (COD)",
  momo: "Ví MoMo",
  bank: "Chuyển khoản",
};

const paymentStatusLabel: Record<PaymentStatus, string> = {
  paid: "Đã thanh toán",
  unpaid: "Chưa thanh toán",
  refunded: "Đã hoàn tiền",
};

const orders: OrderItem[] = [
  {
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
        note: "Thêm nước tương",
      },
      {
        id: "FOOD-03",
        name: "Trà sữa trân châu đường đen",
        avatar: "/images/foods/tra-sua.jpg",
        quantity: 1,
        price: "42.000đ",
        note: "50% đường, ít đá",
      },
    ],
    payment: {
      total: "152.000đ",
      method: "momo",
      status: "paid",
    },
    status: "pending",
    createdAt: {
      time: "16:20",
      date: "28/12/2026",
    },
  },
  {
    id: "OD000002",
    customer: {
      fullName: "Nguyễn Thị B",
      phone: "0987654321",
      note: "Gọi trước khi giao 5 phút",
    },
    items: [
      {
        id: "FOOD-02",
        name: "Phở bò tái lăn",
        avatar: "/images/foods/pho-bo-tai-lan.jpg",
        quantity: 2,
        price: "65.000đ",
        note: "Không hành lá",
      },
    ],
    payment: {
      total: "130.000đ",
      method: "cash",
      status: "unpaid",
    },
    status: "confirmed",
    createdAt: {
      time: "12:05",
      date: "28/12/2026",
    },
  },
  {
    id: "OD000003",
    customer: {
      fullName: "Trần Minh C",
      phone: "0905123456",
    },
    items: [
      {
        id: "FOOD-04",
        name: "Combo gà rán & khoai tây",
        avatar: "/images/foods/combo-ga-ran.jpg",
        quantity: 2,
        price: "89.000đ",
      },
      {
        id: "FOOD-03",
        name: "Trà sữa trân châu đường đen",
        avatar: "/images/foods/tra-sua.jpg",
        quantity: 2,
        price: "42.000đ",
      },
    ],
    payment: {
      total: "262.000đ",
      method: "bank",
      status: "paid",
    },
    status: "completed",
    createdAt: {
      time: "19:42",
      date: "27/12/2026",
    },
  },
  {
    id: "OD000004",
    customer: {
      fullName: "Phạm Hoàng D",
      phone: "0934567890",
      note: "Khách đổi ý hủy đơn",
    },
    items: [
      {
        id: "FOOD-01",
        name: "Cơm gà xối mỡ",
        avatar: "/images/foods/com-ga-xoi-mo.jpg",
        quantity: 1,
        price: "55.000đ",
      },
    ],
    payment: {
      total: "55.000đ",
      method: "momo",
      status: "refunded",
    },
    status: "cancelled",
    createdAt: {
      time: "11:15",
      date: "26/12/2026",
    },
  },
];

const statusTagConfig: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Khởi tạo",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
  confirmed: {
    label: "Đã xác nhận",
    className: "border-indigo-200 bg-indigo-50 text-[#2D317A]",
  },
  completed: {
    label: "Hoàn thành",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  cancelled: {
    label: "Đã hủy",
    className: "border-rose-200 bg-rose-50 text-rose-700",
  },
};

function StatusTag({ status }: { status: OrderStatus }) {
  const item = statusTagConfig[status];

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${item.className}`}
    >
      {item.label}
    </span>
  );
}

export default function OrderListPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Quản lý đơn hàng
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Theo dõi đơn hàng, lọc theo trạng thái, ngày đặt, phương thức và trạng thái thanh toán.
        </p>
      </div>

      {/* Bộ lọc */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:items-end">
          {/* Trạng thái đơn hàng */}
          <div className="min-w-0">
            <label
              htmlFor="filter-order-status"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Trạng thái
            </label>
            <select
              id="filter-order-status"
              defaultValue="all"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả</option>
              <option value="pending">Khởi tạo</option>
              <option value="confirmed">Đã xác nhận</option>
              <option value="completed">Hoàn thành</option>
              <option value="cancelled">Đã hủy</option>
            </select>
          </div>

          {/* Ngày bắt đầu */}
          <div className="min-w-0">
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
          <div className="min-w-0">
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

          {/* Phương thức thanh toán */}
          <div className="min-w-0">
            <label
              htmlFor="filter-payment-method"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Phương thức thanh toán
            </label>
            <select
              id="filter-payment-method"
              defaultValue="all"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả phương thức</option>
              <option value="cash">Tiền mặt (COD)</option>
              <option value="momo">Ví MoMo</option>
              <option value="bank">Chuyển khoản</option>
            </select>
          </div>

          {/* Trạng thái thanh toán */}
          <div className="min-w-0">
            <label
              htmlFor="filter-payment-status"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Trạng thái thanh toán
            </label>
            <select
              id="filter-payment-status"
              defaultValue="all"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="paid">Đã thanh toán</option>
              <option value="unpaid">Chưa thanh toán</option>
              <option value="refunded">Đã hoàn tiền</option>
            </select>
          </div>

          {/* Xóa bộ lọc */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-1 lg:flex lg:items-end lg:justify-end xl:col-span-5">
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

      {/* Hàng tìm kiếm */}
      <section className="flex min-w-0 items-center rounded-2xl border border-slate-200/80 bg-white p-4">
        <div className="relative min-w-0 w-full sm:w-[300px]">
          <FiSearch
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Tìm mã đơn, tên hoặc SĐT khách..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* Bảng đơn hàng */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1060px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="px-4 py-3 whitespace-nowrap">Mã</th>
                <th className="px-4 py-3 whitespace-nowrap">Thông tin khách</th>
                <th className="px-4 py-3 whitespace-nowrap">Danh sách món ăn</th>
                <th className="px-4 py-3 whitespace-nowrap">Thanh toán</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">
                  Trạng thái
                </th>
                <th className="px-4 py-3 text-center whitespace-nowrap">
                  Ngày đặt
                </th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => (
                <tr key={order.id} className="align-middle hover:bg-slate-50/60">
                  {/* Mã đơn */}
                  <td className="px-4 py-4 whitespace-nowrap">
                    <Link
                      href={`/admin/orders/${order.id}/edit`}
                      className="font-semibold text-[#2D317A] transition-colors hover:text-[#EA580C] hover:underline"
                    >
                      {order.id}
                    </Link>
                  </td>

                  {/* Thông tin khách */}
                  <td className="px-4 py-4 whitespace-nowrap text-xs leading-6 text-slate-600">
                    <div>
                      <span className="text-slate-500">Họ tên: </span>
                      <span className="font-semibold text-[#161B33]">
                        {order.customer.fullName}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">SĐT: </span>
                      <span className="font-medium text-[#161B33]">
                        {order.customer.phone}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Ghi chú: </span>
                      <span>{order.customer.note || "Không có"}</span>
                    </div>
                  </td>

                  {/* Danh sách món ăn */}
                  <td className="px-4 py-4">
                    <div className="space-y-3">
                      {order.items.map((food) => (
                        <div
                          key={`${order.id}-${food.id}`}
                          className="flex min-w-[230px] items-start gap-3"
                        >
                          <img
                            src={food.avatar}
                            alt={food.name}
                            className="h-[60px] w-[60px] shrink-0 rounded-[6px] border border-slate-200 object-cover"
                          />
                          <div className="min-w-0 text-xs leading-5 text-slate-600">
                            <div className="font-semibold text-[#161B33]">
                              {food.name}
                            </div>
                            <div>
                              Số lượng: {food.quantity} x {food.price}
                            </div>
                            {food.note && (
                              <div className="text-slate-400">
                                Ghi chú: {food.note}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Thanh toán */}
                  <td className="px-4 py-4 whitespace-nowrap text-xs leading-6 text-slate-600">
                    <div>
                      Tổng tiền:{" "}
                      <span className="font-semibold text-[#161B33]">
                        {order.payment.total}
                      </span>
                    </div>
                    <div>PTTT: {paymentMethodLabel[order.payment.method]}</div>
                    <div>TTTT: {paymentStatusLabel[order.payment.status]}</div>
                  </td>

                  {/* Trạng thái */}
                  <td className="px-4 py-4 text-center whitespace-nowrap">
                    <StatusTag status={order.status} />
                  </td>

                  {/* Ngày đặt */}
                  <td className="px-4 py-4 text-center whitespace-nowrap text-xs leading-5">
                    <div className="font-medium text-[#161B33]">
                      {order.createdAt.time}
                    </div>
                    <div className="text-slate-400">{order.createdAt.date}</div>
                  </td>

                  {/* Hành động */}
                  <td className="px-4 py-4 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <Link
                        href={`/admin/orders/${order.id}/edit`}
                        aria-label={`Chỉnh sửa ${order.id}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-indigo-50 hover:text-[#2D317A]"
                      >
                        <FiEdit2 className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        aria-label={`Xóa ${order.id}`}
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