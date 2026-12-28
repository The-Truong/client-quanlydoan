import type { ReactNode } from "react";
import { LuClock } from "react-icons/lu";

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function Field({
  id,
  label,
  className = "",
  children,
}: {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function CustomerInfo() {
  return (
    <section
      aria-labelledby="customer-info-title"
      className="rounded-2xl bg-white p-4 ring-1 ring-gray-200 sm:p-6"
    >
      <h2
        id="customer-info-title"
        className="text-lg font-extrabold text-blue-700"
      >
        Thông tin khách hàng
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="fullName" label="Họ và tên">
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Nguyễn Văn A"
            className={inputClass}
          />
        </Field>

        <Field id="phone" label="Số điện thoại">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="0901 234 567"
            className={inputClass}
          />
        </Field>

        <Field id="address" label="Địa chỉ nhận hàng" className="sm:col-span-2">
          <input
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            placeholder="Số nhà, đường, phường/xã, quận/huyện"
            className={inputClass}
          />
        </Field>

        <Field id="note" label="Ghi chú cho quán" className="sm:col-span-2">
          <textarea
            id="note"
            name="note"
            rows={3}
            placeholder="Ví dụ: ít cay, không hành, giao giờ nghỉ trưa..."
            className={`${inputClass} resize-none`}
          />
        </Field>
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm text-gray-500">
        <LuClock className="h-4 w-4 text-blue-500" />
        Dự kiến giao trong 25 – 35 phút sau khi đặt
      </p>
    </section>
  );
}
