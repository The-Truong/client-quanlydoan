import { FiRotateCcw, FiSearch, FiTrash2 } from "react-icons/fi";

interface ContactItem {
  id: string;
  email: string;
  createdAt: string;
}

const contacts: ContactItem[] = [
  {
    id: "CNT-01",
    email: "levana@gmail.com",
    createdAt: "15:15 - 28/12/2026",
  },
  {
    id: "CNT-02",
    email: "minhanh@gmail.com",
    createdAt: "14:08 - 27/12/2026",
  },
  {
    id: "CNT-03",
    email: "hoangnam@gmail.com",
    createdAt: "09:32 - 25/12/2026",
  },
  {
    id: "CNT-04",
    email: "phamhoa@gmail.com",
    createdAt: "18:45 - 24/12/2026",
  },
];

export default function ContactListPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Thông tin liên hệ
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Quản lý danh sách email liên hệ, lọc theo thời gian gửi và tìm kiếm nhanh.
        </p>
      </div>

      {/* Bộ lọc */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          {/* Ngày bắt đầu */}
          <div className="min-w-0 lg:col-span-4">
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
          <div className="min-w-0 lg:col-span-4">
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

          {/* Xóa bộ lọc */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-4 lg:flex lg:justify-end">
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

      {/* Hàng dưới: Hành động (select + áp dụng) + Tìm kiếm */}
      <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Hành động hàng loạt"
            defaultValue=""
            className="h-10 min-w-[165px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none sm:flex-initial"
          >
            <option value="">-- Hành động --</option>
            <option value="delete">Xóa</option>
          </select>

          <button
            type="button"
            className="h-10 shrink-0 cursor-pointer rounded-xl bg-[#EF3826] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            Áp dụng
          </button>
        </div>

        <div className="relative min-w-0 w-full sm:w-[280px]">
          <FiSearch
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Tìm email liên hệ..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* Bảng thông tin liên hệ */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Chọn tất cả thông tin liên hệ"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                  />
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Email</th>
                <th className="px-4 py-3 whitespace-nowrap">Ngày tạo</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {contacts.map((contact) => (
                <tr key={contact.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Chọn ${contact.email}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-medium whitespace-nowrap text-[#161B33]">
                    {contact.email}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                    {contact.createdAt}
                  </td>

                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <button
                        type="button"
                        aria-label={`Xóa ${contact.email}`}
                        title="Xóa"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-600"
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