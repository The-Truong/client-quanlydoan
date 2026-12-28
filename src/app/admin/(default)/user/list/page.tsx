import Link from "next/link";
import {
  FiEdit2,
  FiRotateCcw,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";

type UserStatus = "active" | "paused";

interface UserItem {
  id: string;
  fullName: string;
  avatar: string;
  email: string;
  phone: string;
  address: string;
  status: UserStatus;
}

const users: UserItem[] = [
  {
    id: "USR-01",
    fullName: "Lê Văn A",
    avatar: "/images/users/avatar-1.jpg",
    email: "levana@gmail.com",
    phone: "0912345678",
    address: "Số 123, đường Cầu Giấy, Quận Cầu Giấy, Hà Nội",
    status: "active",
  },
  {
    id: "USR-02",
    fullName: "Nguyễn Minh Anh",
    avatar: "/images/users/avatar-2.jpg",
    email: "minhanh@gmail.com",
    phone: "0987654321",
    address: "Số 45, đường Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh",
    status: "paused",
  },
  {
    id: "USR-03",
    fullName: "Trần Hoàng Nam",
    avatar: "/images/users/avatar-3.jpg",
    email: "hoangnam@gmail.com",
    phone: "0905123456",
    address: "Số 88, đường Bạch Đằng, Quận Hải Châu, Đà Nẵng",
    status: "active",
  },
  {
    id: "USR-04",
    fullName: "Phạm Thị Hoa",
    avatar: "/images/users/avatar-4.jpg",
    email: "phamhoa@gmail.com",
    phone: "0934567890",
    address: "Số 12, đường Trần Phú, TP. Nha Trang, Khánh Hòa",
    status: "active",
  },
  {
    id: "USR-05",
    fullName: "Đỗ Quốc Bảo",
    avatar: "/images/users/avatar-5.jpg",
    email: "quocbao@gmail.com",
    phone: "0978112233",
    address: "Số 210, đường Lê Lợi, Quận Ngô Quyền, Hải Phòng",
    status: "active",
  },
];

const statusTagConfig: Record<
  UserStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Hoạt động",
    className: "border-emerald-200 bg-emerald-50 text-emerald-700",
  },
  paused: {
    label: "Tạm dừng",
    className: "border-amber-200 bg-amber-50 text-amber-700",
  },
};

function StatusTag({ status }: { status: UserStatus }) {
  const item = statusTagConfig[status];

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${item.className}`}
    >
      {item.label}
    </span>
  );
}

export default function UserListPage() {
  return (
    <div className="w-full min-w-0 space-y-5">
      {/* Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Quản lý người dùng
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Quản lý tài khoản khách hàng, lọc theo trạng thái và thời gian đăng ký.
        </p>
      </div>

      {/* Bộ lọc */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          {/* Trạng thái */}
          <div className="min-w-0 lg:col-span-3">
            <label
              htmlFor="filter-user-status"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Trạng thái
            </label>
            <select
              id="filter-user-status"
              defaultValue="all"
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="all">Tất cả</option>
              <option value="active">Hoạt động</option>
              <option value="paused">Tạm dừng</option>
            </select>
          </div>

          {/* Ngày bắt đầu */}
          <div className="min-w-0 lg:col-span-3">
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
          <div className="min-w-0 lg:col-span-3">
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
          <div className="min-w-0 lg:col-span-3 lg:flex lg:justify-end">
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
            <option value="active">Hoạt động</option>
            <option value="paused">Tạm dừng</option>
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
            placeholder="Tìm tên, email hoặc số điện thoại..."
            className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* Bảng người dùng */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Chọn tất cả người dùng"
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                  />
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Họ tên</th>
                <th className="px-4 py-3 whitespace-nowrap">Ảnh đại diện</th>
                <th className="px-4 py-3 whitespace-nowrap">Email</th>
                <th className="px-4 py-3 whitespace-nowrap">Số điện thoại</th>
                <th className="px-4 py-3 whitespace-nowrap">Địa chỉ</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">
                  Trạng thái
                </th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5">
                    <input
                      type="checkbox"
                      aria-label={`Chọn ${user.fullName}`}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                    />
                  </td>

                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {user.fullName}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <img
                      src={user.avatar}
                      alt={user.fullName}
                      className="h-[60px] w-[60px] rounded-[6px] border border-slate-200 object-cover"
                    />
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                    {user.email}
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap text-slate-600">
                    {user.phone}
                  </td>

                  <td
                    title={user.address}
                    className="max-w-[210px] truncate px-4 py-3.5 text-slate-600"
                  >
                    {user.address}
                  </td>

                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <StatusTag status={user.status} />
                  </td>

                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <Link
                        href={`/admin/users/${user.id}/edit`}
                        aria-label={`Chỉnh sửa ${user.fullName}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-indigo-50 hover:text-[#2D317A]"
                      >
                        <FiEdit2 className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        aria-label={`Xóa ${user.fullName}`}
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