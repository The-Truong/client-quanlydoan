import CartItemRow from "@/app/components/cart/CartItemRow";
import CustomerInfo from "@/app/components/cart/CustomerInfo";
import OrderSummary from "@/app/components/cart/OrderSummary";
import PaymentMethod from "@/app/components/cart/PaymentMethod";
import type { Metadata } from "next";
import Link from "next/link";
import { LuChevronRight, LuShieldCheck } from "react-icons/lu";


export const metadata: Metadata = { title: "Giỏ hàng" };

// Bố cục một cột dọc: giỏ hàng -> thông tin khách hàng -> thanh toán -> đặt hàng.
// Dữ liệu viết cứng để dựng giao diện.
// Sau này thay 3 <CartItemRow /> bên dưới bằng danh sách .map() từ dữ liệu thật.
export default function CartPage() {
  return (
    <div className="bg-gray-50">
      <div className="contain py-8 lg:py-10">
        <div className="mx-auto max-w-3xl space-y-6">
          {/* 1. Giỏ hàng */}
          <section
            aria-labelledby="cart-title"
            className="overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 p-4 sm:p-6">
              <h1
                id="cart-title"
                className="text-xl font-extrabold text-blue-700 sm:text-2xl"
              >
                Giỏ hàng{" "}
                <span className="text-base font-medium text-gray-500">
                  (3 món)
                </span>
              </h1>
              <Link
                href="/"
                className="flex items-center gap-1 text-sm font-medium text-gray-600 transition hover:text-blue-600"
              >
                Quay lại mua hàng
                <LuChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <ul className="divide-y divide-gray-100 border-t border-gray-100">
              <CartItemRow
                name="Cơm tấm sườn bì chả"
                emoji="🍚"
                bg="bg-sky-50"
                location="Quận 1, TP. Hồ Chí Minh"
                unitPrice="45.000đ"
                quantity={2}
                totalPrice="90.000đ"
              />
              <CartItemRow
                name="Pizza hải sản phô mai"
                emoji="🍕"
                bg="bg-sky-50"
                location="Thanh Xuân, Hà Nội"
                unitPrice="129.000đ"
                quantity={1}
                totalPrice="129.000đ"
              />
              <CartItemRow
                name="Trà đào cam sả"
                emoji="🥤"
                bg="bg-sky-50"
                location="Đống Đa, Hà Nội"
                unitPrice="35.000đ"
                quantity={2}
                totalPrice="70.000đ"
              />
            </ul>

            <OrderSummary />
          </section>

          {/* 2 + 3 + 4. Thông tin khách hàng, thanh toán, đặt hàng */}
          <form className="space-y-6">
            <CustomerInfo />
            <PaymentMethod />

            <div className="flex flex-col items-center gap-3 pt-2">
              <button
                type="submit"
                className="w-full rounded-full bg-blue-500 px-10 py-3.5 text-base font-bold uppercase tracking-wide text-white shadow-sm transition hover:bg-blue-600 sm:w-80"
              >
                Đặt hàng
              </button>
              <p className="flex items-center gap-2 text-xs text-gray-500">
                <LuShieldCheck className="h-4 w-4 text-emerald-500" />
                Thanh toán an toàn, bảo mật thông tin
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
