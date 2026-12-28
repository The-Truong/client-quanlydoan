import type { ReactNode } from "react";
import { LuBanknote, LuLandmark, LuWallet } from "react-icons/lu";

function PaymentOption({
  id,
  value,
  icon,
  title,
  description,
  defaultChecked,
}: {
  id: string;
  value: string;
  icon: ReactNode;
  title: string;
  description: string;
  defaultChecked?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-blue-300 has-[:checked]:border-blue-500 has-[:checked]:bg-sky-50"
    >
      <input
        id={id}
        type="radio"
        name="payment"
        value={value}
        defaultChecked={defaultChecked}
        className="h-4 w-4 shrink-0 accent-blue-500"
      />
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600"
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-gray-900">{title}</span>
        <span className="block text-sm text-gray-500">{description}</span>
      </span>
    </label>
  );
}

function BankLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap gap-x-2 text-sm">
      <dt className="text-gray-500">{label}:</dt>
      <dd className="font-semibold text-gray-900">{value}</dd>
    </div>
  );
}

/**
 * Hộp thông tin chuyển khoản chỉ hiện khi chọn "Chuyển khoản ngân hàng"
 * (CSS thuần: group-has trên radio #pay-bank, không cần JavaScript).
 */
export default function PaymentMethod() {
  return (
    <section
      aria-labelledby="payment-title"
      className="group/pay rounded-2xl bg-white p-4 ring-1 ring-gray-200 sm:p-6"
    >
      <h2 id="payment-title" className="text-lg font-extrabold text-blue-700">
        Chọn phương thức thanh toán
      </h2>

      <div className="mt-5 space-y-3">
        <PaymentOption
          id="pay-cod"
          value="cod"
          icon={<LuBanknote className="h-5 w-5" />}
          title="Thanh toán khi nhận hàng"
          description="Trả tiền mặt cho shipper khi nhận món"
        />
        <PaymentOption
          id="pay-momo"
          value="momo"
          icon={<LuWallet className="h-5 w-5" />}
          title="Ví MoMo"
          description="Quét mã QR hoặc mở ứng dụng MoMo để thanh toán"
        />
        <PaymentOption
          id="pay-bank"
          value="bank"
          icon={<LuLandmark className="h-5 w-5" />}
          title="Chuyển khoản ngân hàng"
          description="Chuyển khoản trước, quán xác nhận rồi giao món"
          defaultChecked
        />
      </div>

      <div className="mt-4 hidden rounded-xl bg-gray-50 p-4 group-has-[#pay-bank:checked]/pay:block">
        <h3 className="mb-3 font-bold text-blue-700">Thông tin chuyển khoản</h3>
        <dl className="space-y-1.5">
          <BankLine label="Ngân hàng" value="Vietcombank" />
          <BankLine label="Tên tài khoản" value="NGUYEN VAN A" />
          <BankLine label="Số tài khoản" value="0123456789" />
          <BankLine label="Nội dung" value="Họ tên + Số điện thoại" />
        </dl>
      </div>
    </section>
  );
}
