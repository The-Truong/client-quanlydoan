"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

const CATEGORIES = [
  { value: "cat-1", label: "danh mục 1" },
  { value: "cat-2", label: "danh mục 2" },
  { value: "cat-3", label: "danh mục 3" },
];

export default function WebsiteInfoPage() {
  const [form, setForm] = useState({
    siteName: "28Food",
    phone: "0123456789",
    email: "contact@28food.com",
    address: "Số 123, đường ABC, Hà Nội",
    section4Category: "cat-1",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] p-6 md:p-8">
      <h1 className="text-[28px] md:text-[32px] font-bold text-[#202224] mb-6">
        Thông tin website
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-[16px] border border-[#E5E7EB] p-6 md:p-8 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Tên website */}
          <div>
            <label
              htmlFor="siteName"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Tên website
            </label>
            <input
              id="siteName"
              type="text"
              value={form.siteName}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, siteName: e.target.value }))
              }
              className="w-full h-[52px] px-4 rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] text-[15px] text-[#202224] outline-none focus:border-[#4880FF] focus:bg-white transition-colors"
            />
          </div>

          {/* Số điện thoại */}
          <div>
            <label
              htmlFor="phone"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Số điện thoại
            </label>
            <input
              id="phone"
              type="text"
              value={form.phone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="w-full h-[52px] px-4 rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] text-[15px] text-[#202224] outline-none focus:border-[#4880FF] focus:bg-white transition-colors"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full h-[52px] px-4 rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] text-[15px] text-[#202224] outline-none focus:border-[#4880FF] focus:bg-white transition-colors"
            />
          </div>

          {/* Địa chỉ */}
          <div>
            <label
              htmlFor="address"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Địa chỉ
            </label>
            <input
              id="address"
              type="text"
              value={form.address}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, address: e.target.value }))
              }
              className="w-full h-[52px] px-4 rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] text-[15px] text-[#202224] outline-none focus:border-[#4880FF] focus:bg-white transition-colors"
            />
          </div>

          {/* Logo */}
          <div>
            <label
              htmlFor="logo"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Logo
            </label>
            <input
              id="logo"
              name="logo"
              type="file"
              accept="image/*"
              className="w-full rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] p-3 text-[14px] text-[#202224] file:mr-4 file:rounded-[8px] file:border-0 file:bg-[#E6ECFF] file:px-4 file:py-2 file:text-[13px] file:font-medium file:text-[#4880FF]"
            />
          </div>

          {/* Favicon */}
          <div>
            <label
              htmlFor="favicon"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Favicon
            </label>
            <input
              id="favicon"
              name="favicon"
              type="file"
              accept="image/*"
              className="w-full rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] p-3 text-[14px] text-[#202224] file:mr-4 file:rounded-[8px] file:border-0 file:bg-[#E6ECFF] file:px-4 file:py-2 file:text-[13px] file:font-medium file:text-[#4880FF]"
            />
          </div>

          {/* Danh mục section 4 */}
          <div className="md:col-span-1">
            <label
              htmlFor="section4Category"
              className="block text-[14px] font-medium text-[#202224] mb-2"
            >
              Danh mục section 4
            </label>
            <select
              id="section4Category"
              value={form.section4Category}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  section4Category: e.target.value,
                }))
              }
              className="w-full h-[52px] px-4 rounded-[10px] bg-[#F5F6FA] border border-[#E2E5EC] text-[15px] text-[#202224] outline-none focus:border-[#4880FF] focus:bg-white transition-colors"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Nút Cập nhật & Quay lại danh sách */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="submit"
            className="w-full max-w-[260px] h-[50px] rounded-[10px] bg-[#4D7CFE] hover:bg-[#3B6AF5] text-white font-semibold text-[15px] shadow-[0_6px_16px_rgba(77,124,254,0.3)] transition-colors cursor-pointer"
          >
            Cập nhật
          </button>

          <Link
            href="/admin/settings"
            className="text-[14px] text-[#4D7CFE] hover:underline"
          >
            Quay lại danh sách
          </Link>
        </div>
      </form>
    </div>
  );
}