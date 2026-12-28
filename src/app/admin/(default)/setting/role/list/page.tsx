import Link from "next/link";
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from "react-icons/fi";

interface RoleItem {
  id: string;
  name: string;
  description: string;
}

const roles: RoleItem[] = [
  {
    id: "ROLE-01",
    name: "Quản lý danh mục",
    description: "được phép quản lý các phần liên quan đến danh mục",
  },
  {
    id: "ROLE-02",
    name: "Quản trị viên",
    description: "có tất cả các quyền",
  },
];

export default function RoleListPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Nhóm quyền
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Quản lý các nhóm quyền và phân quyền truy cập trong hệ thống.
        </p>
      </div>

      {/* Hàng hành động + Tìm kiếm + Tạo mới */}
      <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Hành động hàng loạt"
            defaultValue=""
            className="h-10 min-w-[165px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none sm:flex-initial"
          >
            <option value="">Hành động</option>
            <option value="delete">Xóa</option>
          </select>

          <button
            type="button"
            className="h-10 shrink-0 cursor-pointer rounded-xl bg-[#EF3826] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            Áp dụng
          </button>
        </div>

        <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1 sm:w-[260px] sm:flex-initial">
            <FiSearch
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Tìm kiếm nhóm quyền..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          <Link
            href="/admin/setting/role/create"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
          >
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            <span>Tạo mới</span>
          </Link>
        </div>
      </section>

      {/* Bảng nhóm quyền */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Chọn tất cả nhóm quyền"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                  />
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Tên nhóm quyền</th>
                <th className="px-4 py-3 whitespace-nowrap">Mô tả ngắn</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {roles.map((role) => (
                <tr key={role.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Chọn ${role.name}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {role.name}
                  </td>

                  <td className="px-4 py-3.5 text-slate-600">
                    {role.description}
                  </td>

                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <Link
                        href={`/admin/setting/role/${role.id}/edit`}
                        aria-label={`Chỉnh sửa ${role.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-indigo-50 hover:text-[#2D317A]"
                      >
                        <FiEdit2 className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        aria-label={`Xóa ${role.name}`}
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