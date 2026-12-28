import Link from "next/link";
import { LuSearch, LuTruck } from "react-icons/lu";
import { FaStar } from "react-icons/fa";

const popularKeywords = [
  { label: "Cơm tấm", href: "/tim-kiem?q=com+tam" },
  { label: "Phở bò", href: "/tim-kiem?q=pho+bo" },
  { label: "Pizza", href: "/tim-kiem?q=pizza" },
  { label: "Burger", href: "/tim-kiem?q=burger" },
  { label: "Trà sữa", href: "/tim-kiem?q=tra+sua" },
  { label: "Gà rán", href: "/tim-kiem?q=ga+ran" },
];

export default function HeroSearch() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white">
      {/* Vòng sáng trang trí phía sau */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-100/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-blue-100/60 blur-3xl"
      />

      <div className="contain relative grid grid-cols-1 items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
        {/* Nội dung bên trái */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3.5 py-1.5 text-sm font-semibold text-blue-600">
            <LuTruck className="h-4 w-4" />
            Giao nhanh trong 30 phút
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
            Hôm nay bạn muốn{" "}
            <span className="whitespace-nowrap">
              <span className="text-blue-500">ăn gì</span>?
            </span>
          </h1>

          <p className="mt-4 max-w-lg text-base text-gray-600 sm:text-lg">
            Hàng trăm món ngon từ cơm, bún, pizza đến đồ uống, đặt chỉ với vài
            cú chạm và nhận tận cửa.
          </p>

          {/* Ô tìm kiếm lớn */}
          <form role="search" action="/tim-kiem" className="mt-8">
            <div className="flex items-center rounded-full bg-white p-2 shadow-lg shadow-blue-100 ring-1 ring-gray-200 focus-within:ring-2 focus-within:ring-blue-500">
              <LuSearch className="ml-4 h-5 w-5 shrink-0 text-gray-400" />
              <input
                type="search"
                name="q"
                placeholder="Tìm món ăn, nhà hàng..."
                aria-label="Tìm kiếm món ăn"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 sm:px-8 sm:text-base"
              >
                Tìm kiếm
              </button>
            </div>
          </form>

          {/* Từ khóa phổ biến */}
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-gray-500">Phổ biến:</span>
            {popularKeywords.map((keyword) => (
              <Link
                key={keyword.label}
                href={keyword.href}
                className="rounded-full bg-white px-3.5 py-1.5 font-medium text-gray-700 ring-1 ring-gray-200 transition hover:bg-blue-500 hover:text-white hover:ring-blue-500"
              >
                {keyword.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Hình minh họa bên phải (thay bằng ảnh thật sau) */}
        <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 shadow-2xl shadow-blue-200" />
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center text-[10rem] leading-none"
          >
            🍜
          </div>

          <span
            aria-hidden="true"
            className="absolute left-0 top-12 flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-4xl shadow-xl"
          >
            🍕
          </span>
          <span
            aria-hidden="true"
            className="absolute right-4 top-2 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-xl"
          >
            🍔
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow-xl"
          >
            🥗
          </span>

        </div>
      </div>
    </section>
  );
}