import Link from "next/link";
import { FiDollarSign, FiShoppingBag, FiUsers } from "react-icons/fi";

const stats = [
  {
    label: "Người dùng",
    value: "1.890",
    icon: FiUsers,
    iconWrap: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Đơn hàng",
    value: "342",
    icon: FiShoppingBag,
    iconWrap: "bg-indigo-50 text-[#2D317A]",
  },
  {
    label: "Doanh thu",
    value: "128.450.000đ",
    icon: FiDollarSign,
    iconWrap: "bg-amber-50 text-[#EA580C]",
  },
];

const revenueBars = [
  { label: "01", value: "12,4tr", height: "42%" },
  { label: "05", value: "16,8tr", height: "58%" },
  { label: "10", value: "14,2tr", height: "49%" },
  { label: "15", value: "21,5tr", height: "74%" },
  { label: "20", value: "19,1tr", height: "66%" },
  { label: "25", value: "27,8tr", height: "94%", peak: true },
  { label: "30", value: "23,6tr", height: "81%" },
];

const recentOrders = [
  {
    code: "#FS-1048",
    customer: "Nguyễn Minh Anh",
    items: "Combo Cơm Gà Xối Mỡ × 2",
    total: "198.000đ",
    status: "Đã giao",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    code: "#FS-1047",
    customer: "Trần Hoàng Nam",
    items: "Bún Chả Hà Nội + Trà Đào",
    total: "125.000đ",
    status: "Đang giao",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    code: "#FS-1046",
    customer: "Lê Thu Trang",
    items: "Phở Bò Tái Lăn × 3",
    total: "255.000đ",
    status: "Chờ xác nhận",
    badge: "bg-indigo-50 text-[#2D317A] border-indigo-200",
  },
  {
    code: "#FS-1045",
    customer: "Phạm Đức Duy",
    items: "Mì Trộn Indomie Đặc Biệt",
    total: "89.000đ",
    status: "Đã hủy",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

export default function DashboardPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề trang */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Tổng quan hệ thống
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Theo dõi nhanh người dùng, đơn hàng và doanh thu.
        </p>
      </div>

      {/* 3 thẻ KPI */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">{item.label}</p>
                  <p className="mt-2 truncate text-2xl font-bold tracking-tight text-[#161B33]">
                    {item.value}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconWrap}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Biểu đồ doanh thu + input chọn tháng/năm */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)]">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-[#161B33]">
              Biểu đồ doanh thu theo tháng
            </h2>
            <p className="text-xs text-slate-500">
              Dữ liệu mẫu hiển thị theo mốc ngày (VNĐ)
            </p>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <label
              htmlFor="dashboard-month"
              className="shrink-0 text-xs font-medium text-slate-600"
            >
              Tháng / năm
            </label>
            <input
              id="dashboard-month"
              type="month"
              defaultValue="2026-12"
              className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-[#161B33] focus:border-[#F59E0B] sm:w-[175px]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="flex h-[240px] min-w-[460px] items-end justify-between gap-3 rounded-xl border border-slate-100 bg-[#F8FAFC] px-4 pt-6 pb-3 sm:h-[280px]">
            {revenueBars.map((bar) => (
              <div
                key={bar.label}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-[11px] font-semibold text-slate-600">
                  {bar.value}
                </span>
                <div className="flex w-full max-w-[46px] flex-1 items-end rounded-xl bg-slate-200/60 p-1">
                  <div
                    style={{ height: bar.height }}
                    className={`w-full rounded-lg transition-all ${
                      bar.peak
                        ? "bg-gradient-to-t from-orange-600 to-amber-500 shadow-[0_8px_16px_-6px_rgba(234,88,12,0.5)]"
                        : "bg-[#2D317A]/90"
                    }`}
                  />
                </div>
                <span className="text-xs font-medium text-slate-500">
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bảng đơn hàng */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#161B33]">Đơn hàng</h2>
            <p className="text-xs text-slate-500">Danh sách đơn hàng gần đây</p>
          </div>
          <Link
            href="/admin/orders"
            className="shrink-0 text-xs font-semibold text-[#EA580C] hover:underline"
          >
            Xem tất cả
          </Link>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="px-5 py-3 whitespace-nowrap">Mã đơn</th>
                <th className="px-5 py-3 whitespace-nowrap">Khách hàng</th>
                <th className="px-5 py-3 whitespace-nowrap">Nội dung</th>
                <th className="px-5 py-3 whitespace-nowrap">Tổng tiền</th>
                <th className="px-5 py-3 whitespace-nowrap">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentOrders.map((order) => (
                <tr key={order.code} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5 font-semibold whitespace-nowrap text-[#2D317A]">
                    {order.code}
                  </td>
                  <td className="px-5 py-3.5 font-medium whitespace-nowrap text-[#161B33]">
                    {order.customer}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{order.items}</td>
                  <td className="px-5 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {order.total}
                  </td>
                  <td className="px-5 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${order.badge}`}
                    >
                      {order.status}
                    </span>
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