import Link from "next/link";
import {
  FiArrowLeft,
  FiRotateCcw,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";

interface AuditInfo {
  by: string;
  at: string;
}

interface DeletedFoodItem {
  id: string;
  name: string;
  avatar: string;
  price: string;
  stock: number;
  position: number;
  created: AuditInfo;
  deleted: AuditInfo;
}

const deletedFoods: DeletedFoodItem[] = [
  {
    id: "FOOD-04",
    name: "Combo gà rán & khoai tây",
    avatar: "/images/foods/combo-ga-ran.jpg",
    price: "89.000đ",
    stock: 15,
    position: 4,
    created: { by: "Admin THK", at: "2026-12-20" },
    deleted: { by: "Nguyễn Minh Anh", at: "2026-12-23" },
  },
  {
    id: "FOOD-05",
    name: "Bún chả Hà Nội",
    avatar: "/images/foods/bun-cha-ha-noi.jpg",
    price: "50.000đ",
    stock: 8,
    position: 5,
    created: { by: "Nguyễn Minh Anh", at: "2026-12-12" },
    deleted: { by: "Admin THK", at: "2026-12-24" },
  },
  {
    id: "FOOD-06",
    name: "Bánh mì thịt nướng",
    avatar: "/images/foods/banh-mi-thit-nuong.jpg",
    price: "30.000đ",
    stock: 0,
    position: 6,
    created: { by: "Trần Hoàng Nam", at: "2026-12-09" },
    deleted: { by: "Trần Hoàng Nam", at: "2026-12-25" },
  },
  {
    id: "FOOD-07",
    name: "Trà đào cam sả",
    avatar: "/images/foods/tra-dao-cam-sa.jpg",
    price: "38.000đ",
    stock: 22,
    position: 7,
    created: { by: "Admin THK", at: "2026-12-14" },
    deleted: { by: "Admin THK", at: "2026-12-26" },
  },
];

export default function FoodTrashPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
            Thùng rác đồ ăn
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Xem lại, hồi phục hoặc xóa hẳn các món ăn đã bị chuyển vào thùng rác.
          </p>
        </div>

        <Link
          href="/admin/food/list"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#2D317A] transition-colors hover:text-[#EA580C] hover:underline"
        >
          <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Quay lại danh sách</span>
        </Link>
      </div>

      {/* Thanh hành động + tìm kiếm */}
      <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Hành động hàng loạt"
            defaultValue=""
            className="h-10 min-w-[165px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none sm:flex-initial"
          >
            <option value="">Hành động</option>
            <option value="restore">Hồi phục</option>
            <option value="delete-permanent">Xóa hẳn</option>
          </select>

          <button
            type="button"
            className="h-10 shrink-0 cursor-pointer rounded-xl bg-[#EF3826] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            Áp dụng
          </button>
        </div>

        <div className="relative min-w-0 w-full sm:w-[260px] lg:flex-initial">
          <FiSearch
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Tìm tên hoặc mã món ăn..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* Bảng đồ ăn trong thùng rác */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Chọn tất cả đồ ăn trong thùng rác"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                  />
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Tên đồ ăn</th>
                <th className="px-4 py-3 whitespace-nowrap">Ảnh đại diện</th>
                <th className="px-4 py-3 whitespace-nowrap">Giá</th>
                <th className="px-4 py-3 whitespace-nowrap">Còn lại</th>
                <th className="px-4 py-3 whitespace-nowrap">Vị trí</th>
                <th className="px-4 py-3 whitespace-nowrap">Tạo bởi</th>
                <th className="px-4 py-3 whitespace-nowrap">Xóa bởi</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {deletedFoods.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Chọn ${item.name}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {item.name}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="h-[60px] w-[60px] rounded-[6px] border border-slate-200 object-cover"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {item.price}
                  </td>

                  <td className="px-4 py-3.5 font-medium whitespace-nowrap text-slate-600">
                    {item.stock}
                  </td>

                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#2D317A]">
                    {item.position}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap leading-snug">
                    <div className="font-medium text-[#161B33]">
                      {item.created.by}
                    </div>
                    <div className="text-xs text-slate-400">
                      {item.created.at}
                    </div>
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap leading-snug">
                    <div className="font-medium text-[#161B33]">
                      {item.deleted.by}
                    </div>
                    <div className="text-xs text-slate-400">
                      {item.deleted.at}
                    </div>
                  </td>

                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <button
                        type="button"
                        aria-label={`Hồi phục ${item.name}`}
                        title="Hồi phục"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-slate-600 transition-colors hover:bg-emerald-50 hover:text-[#00B69B]"
                      >
                        <FiRotateCcw className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Xóa hẳn ${item.name}`}
                        title="Xóa hẳn"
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