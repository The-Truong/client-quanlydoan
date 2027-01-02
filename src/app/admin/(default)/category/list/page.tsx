"use client"
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiRotateCcw, FiSearch, FiTrash2 } from "react-icons/fi";
import { toast } from "sonner";

export default function CategoryListPage() {
  const [accountList, setAccountList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [action, setAction] = useState("");

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [createdBy, setCreatedBy] = useState(searchParams.get("createdBy") || "");
  const [startDate, setStartDate] = useState(searchParams.get("startDate") || "");
  const [endDate, setEndDate] = useState(searchParams.get("endDate") || "");

  // filter
  const updateFilterUrl = (nextFilters: {
    status: string;
    createdBy: string;
    startDate: string;
    endDate: string;
  }) => {
    const params = new URLSearchParams(searchParams.toString());

    (Object.entries(nextFilters) as [string, string][]).forEach(([key, val]) => {
      if (val) {
        params.set(key, val);
      } else {
        params.delete(key);
      }
    });

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  };

  const handleFilterChange = (
    field: "status" | "createdBy" | "startDate" | "endDate",
    value: string
  ) => {
    const next = { status, createdBy, startDate, endDate, [field]: value };
    setStatus(next.status);
    setCreatedBy(next.createdBy);
    setStartDate(next.startDate);
    setEndDate(next.endDate);
    setSelectedIds([]);
    updateFilterUrl(next);
  };

  const handleResetFilter = () => {
    const empty = { status: "", createdBy: "", startDate: "", endDate: "" };
    setStatus("");
    setCreatedBy("");
    setStartDate("");
    setEndDate("");
    setSelectedIds([]);
    updateFilterUrl(empty);
  };

  useEffect(() => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (createdBy) params.set("createdBy", createdBy);
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);

    const query = params.toString();
    const url = `${process.env.NEXT_PUBLIC_API_URL}/category/list${query ? `?${query}` : ""}`;

    fetch(url, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (data.code === "success") {
          setCategoryList(data.categoryList);
          setAccountList(data.accountList);
        }
      });
  }, [refreshKey, status, createdBy, startDate, endDate]);
  //end filter

  const handleChangeMulti = () => {
    if (!action) {
      toast.error("Vui lòng chọn hành động!");
      return;
    }

    if (selectedIds.length < 1) {
      toast.error("Vui lòng chọn ít nhất 1 bản ghi!");
      return;
    }

    const dataFinal = {
      option: action,
      listId: selectedIds,
    };

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/change-multi`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(dataFinal),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code === "error") {
          toast.error(data.message);
        }
        if (data.code === "success") {
          toast.success(data.message);
          setSelectedIds([]);
          setAction("");
          setRefreshKey((prev) => prev + 1);
        }
      });
  };

  // check all
  const isAllChecked =
    categoryList.length > 0 && selectedIds.length === categoryList.length;

  const handleCheckAll = (checked: boolean) => {
    setSelectedIds(checked ? categoryList.map((item: any) => item._id) : []);
  };

  const handleCheckItem = (id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((item) => item !== id)
    );
  };
  //end check all


  // lấy danh sách
    useEffect(() => {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/list`,{
        credentials: "include",
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "success") {
          setCategoryList(data.categoryList);
          setAccountList(data.accountList);
        }
      })
    },[refreshKey])

  const handleDelete = (id: string) => {
    const isConfirm = confirm("Bạn có chắc chắn muốn xóa danh mục này không?");
    if(isConfirm) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/category/delete/${id}`, {
        method: "PATCH",
        credentials: "include" // gửi kèm cookie
      })
      .then(res => res.json())
      .then(data => {
        if(data.code == "error"){
          toast.error(data.message);
        }
        if(data.code == "success"){
          toast.success(data.message);
          setRefreshKey(refreshKey + 1);
        }
      })
    }
  }


  return (
    <div className="w-full min-w-0 space-y-5">
      {/* 1 Tiêu đề */}
      <div className="min-w-0">
        <h1 className="text-xl font-bold tracking-tight text-[#161B33] sm:text-2xl">
          Danh sách danh mục
        </h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Quản lý nhóm món ăn, lọc theo trạng thái, người tạo và thời gian.
        </p>
      </div>

      {/* Bộ lọc */}
      <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          {/* Trạng thái */}
          <div className="min-w-0 lg:col-span-2">
            <label
              htmlFor="filter-status"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Trạng thái
            </label>
            <select
              id="filter-status"
              value={status}
              onChange={(e) => handleFilterChange("status", e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="">Tất cả</option>
              <option value="active">Hoạt động</option>
              <option value="inactive">Tạm dừng</option>
            </select>
          </div>

          {/* Người tạo */}
          <div className="min-w-0 lg:col-span-3">
            <label
              htmlFor="filter-creator"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Người tạo
            </label>
            <select
              id="filter-creator"
              value={createdBy}
              onChange={(e) => handleFilterChange("createdBy", e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            >
              <option value="">Tất cả người tạo</option>
              {accountList.map((account: any) => (
                <option key={account._id} value={account._id}>
                  {account.fullName}
                </option>
              ))}
            </select>
          </div>

          {/* Ngày bắt đầu */}
          <div className="min-w-0 lg:col-span-2">
            <label
              htmlFor="filter-start-date"
              className="mb-1.5 block text-xs font-semibold text-slate-600"
            >
              Ngày bắt đầu
            </label>
            <input
              id="filter-start-date"
              type="date"
              value={startDate}
              onChange={(e) => handleFilterChange("startDate", e.target.value)}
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
              value={endDate}
              onChange={(e) => handleFilterChange("endDate", e.target.value)}
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Xóa bộ lọc */}
          <div className="min-w-0 lg:col-span-2">
            <button
              onClick={handleResetFilter}
              className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#EF3826] px-4 text-sm font-semibold text-white transition-opacity hover:opacity-95 lg:w-auto"
            >
              <FiRotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Xóa bộ lọc</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hàng dưới: Hành động (select + áp dụng) + Tìm kiếm + Tạo mới */}
      <section className="flex min-w-0 flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Hành động hàng loạt"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            className="h-10 min-w-[165px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-[#161B33] focus:border-[#F59E0B] focus:bg-white focus:outline-none sm:flex-initial"
          >
            <option value="">Hành động</option>
            <option value="active">Hoạt động</option>
            <option value="inactive">Tạm dừng</option>
            <option value="delete">Xóa</option>
          </select>

          <button
            onClick={handleChangeMulti}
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
              placeholder="Tìm tên hoặc mã danh mục..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-4 pl-10 text-sm text-[#161B33] placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          <Link
            href="/admin/category/create"
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-4 text-sm font-semibold text-white shadow-[0_8px_18px_-6px_rgba(234,88,12,0.45)] transition-opacity hover:opacity-95"
          >
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            <span>Tạo mới</span>
          </Link>
        </div>
      </section>

      {/* Bảng danh mục */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Chọn tất cả danh mục"
                    checked={isAllChecked}
                    onChange={(e) => handleCheckAll(e.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                  />
                </th>
                <th className="px-4 py-3 whitespace-nowrap">Tên danh mục</th>
                <th className="px-4 py-3 whitespace-nowrap">Ảnh đại diện</th>
                <th className="px-4 py-3 whitespace-nowrap">Vị trí</th>
                <th className="px-4 py-3 whitespace-nowrap">Trạng thái</th>
                <th className="px-4 py-3 whitespace-nowrap">Tạo bởi</th>
                <th className="px-4 py-3 whitespace-nowrap">Cập nhật bởi</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categoryList.map((item: any, index: number) => (
                <tr key={item._id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3.5">
                    <input
                      defaultValue={item._id}
                      type="checkbox"
                      aria-label={`Chọn ${item.name}`}
                      checked={selectedIds.includes(item._id)}
                      onChange={(e) => handleCheckItem(item._id, e.target.checked)}
                      className="h-4 w-4 cursor-pointer rounded border-slate-300 accent-[#2D317A]"
                    />
                  </td>

                  {/* Tên danh mục */}
                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#161B33]">
                    {item.name}
                  </td>

                  {/* Ảnh đại diện 60x60, radius 6px */}
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {item?.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="h-[60px] w-[60px] rounded-[6px] border border-slate-200 object-cover"
                      />
                    ) : (
                      <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[6px] border border-slate-200 bg-slate-100 text-xs text-slate-400">
                        No img
                      </div>
                    )}
                  </td>

                  {/* Vị trí */}
                  <td className="px-4 py-3.5 font-semibold whitespace-nowrap text-[#2D317A]">
                    {item.position}
                  </td>

                  {/* Trạng thái */}
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    {item.status === "active" ? (
                      <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                        Hoạt động
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                        Tạm dừng
                      </span>
                    )}
                  </td>

                  {/* Tạo bởi: tên trên, ngày dưới */}
                  <td className="px-4 py-3.5 whitespace-nowrap leading-snug">
                    <div className="font-medium text-[#161B33]">
                      {item.createdByName}
                    </div>
                    <div className="text-xs text-slate-400">
                      {item.createdAtFormat}
                    </div>
                  </td>

                  {/* Cập nhật bởi: tên trên, ngày dưới */}
                  <td className="px-4 py-3.5 whitespace-nowrap leading-snug">
                    <div className="font-medium text-[#161B33]">
                      {item.updatedByName}
                    </div>
                    <div className="text-xs text-slate-400">
                      {item.updatedAtFormat}
                    </div>
                  </td>

                  {/* Hành động: 2 nút sửa & xóa liền nhau */}
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex overflow-hidden rounded-lg border border-slate-200 bg-white">
                      <Link
                        href={`/admin/category/edit/${item._id}`}
                        aria-label={`Chỉnh sửa ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-slate-600 transition-colors hover:bg-indigo-50 hover:text-[#2D317A]"
                      >
                        <FiEdit2 className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        onClick={() => handleDelete(item._id)}
                        aria-label={`Xóa ${item.name}`}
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