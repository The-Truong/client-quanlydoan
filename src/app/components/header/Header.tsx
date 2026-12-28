import Link from "next/link";
import {
  LuMenu,
  LuPhone,
  LuSearch,
  LuShoppingCart,
  LuTruck,
  LuUser,
  LuUtensils,
  LuX,
} from "react-icons/lu";

const navLinks = [
  { label: "Trang chủ", href: "/" },
  { label: "Thực đơn", href: "/thuc-don" },
  { label: "Khuyến mãi", href: "/khuyen-mai" },
  { label: "Về chúng tôi", href: "/ve-chung-toi" },
  { label: "Liên hệ", href: "/lien-he" },
];

const categories = [
  { label: "Cơm", emoji: "🍚", href: "/danh-muc/com" },
  { label: "Bún - Phở", emoji: "🍜", href: "/danh-muc/bun-pho" },
  { label: "Pizza", emoji: "🍕", href: "/danh-muc/pizza" },
  { label: "Burger", emoji: "🍔", href: "/danh-muc/burger" },
  { label: "Gà rán", emoji: "🍗", href: "/danh-muc/ga-ran" },
  { label: "Đồ uống", emoji: "🥤", href: "/danh-muc/do-uong" },
  { label: "Tráng miệng", emoji: "🍰", href: "/danh-muc/trang-mieng" },
  { label: "Combo ưu đãi", emoji: "🔥", href: "/danh-muc/combo" },
];

// Số lượng demo, sau này thay bằng dữ liệu thật từ giỏ hàng
const CART_COUNT = 3;

function SearchForm({ className = "" }: { className?: string }) {
  return (
    <form role="search" action="/tim-kiem" className={className}>
      <div className="flex w-full items-center overflow-hidden rounded-full border border-gray-200 bg-gray-50 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-100">
        <input
          type="search"
          name="q"
          placeholder="Tìm món ăn, nhà hàng..."
          aria-label="Tìm kiếm món ăn"
          className="w-full bg-transparent px-5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Tìm kiếm"
          className="mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white transition hover:bg-blue-600"
        >
          <LuSearch className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Thanh thông báo */}
      <div className="bg-sky-500 text-white">
        <div className="contain flex items-center justify-between gap-4 py-2 text-xs sm:text-sm">
          <p className="flex items-center gap-2 font-medium">
            <LuTruck className="h-4 w-4 shrink-0" />
            Miễn phí giao hàng cho đơn từ 150.000đ
          </p>
          <p className="hidden items-center gap-2 sm:flex">
            <LuPhone className="h-4 w-4" />
            Hotline:
            <a href="tel:19001234" className="font-semibold hover:underline">
              1900 1234
            </a>
          </p>
        </div>
      </div>

      {/* Checkbox ẩn điều khiển menu mobile (CSS thuần, không cần JavaScript) */}
      <input
        id="mobile-menu"
        type="checkbox"
        className="peer sr-only"
        aria-label="Mở menu"
      />

      {/* Thanh chính */}
      <div className="border-b border-sky-100">
        <div className="contain flex items-center gap-3 py-3 md:gap-6">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white shadow-sm">
              <LuUtensils className="h-6 w-6" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              Foodie<span className="text-blue-500">Go</span>
            </span>
          </Link>

          {/* Menu desktop */}
          <nav aria-label="Điều hướng chính" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-sky-50 hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Ô tìm kiếm (tablet trở lên) */}
          <SearchForm className="hidden flex-1 md:block xl:max-w-md" />

          {/* Hành động bên phải */}
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/dang-nhap"
              aria-label="Đăng nhập"
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-sky-50 hover:text-blue-600 sm:flex"
            >
              <LuUser className="h-5 w-5" />
              <span className="hidden lg:inline">Đăng nhập</span>
            </Link>

            <Link
              href="/gio-hang"
              className="relative flex items-center gap-2 rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
            >
              <LuShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-900 px-1 text-[11px] font-bold leading-none text-white">
                {CART_COUNT}
              </span>
            </Link>

            {/* Nút mở menu (mobile + tablet) */}
            <label
              htmlFor="mobile-menu"
              aria-label="Mở menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-gray-700 transition hover:bg-sky-50 hover:text-blue-600 xl:hidden"
            >
              <LuMenu className="h-6 w-6" />
            </label>
          </div>
        </div>
      </div>

      {/* Menu mobile: hiện khi checkbox được tick */}
      <div className="hidden border-b border-sky-100 bg-white shadow-inner peer-checked:block xl:hidden">
        <nav aria-label="Menu di động" className="contain py-3">
          <ul className="flex flex-col">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-sky-50 hover:text-blue-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="sm:hidden">
              <Link
                href="/dang-nhap"
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-gray-700 transition hover:bg-sky-50 hover:text-blue-600"
              >
                <LuUser className="h-5 w-5" />
                Đăng nhập
              </Link>
            </li>
          </ul>
          <label
            htmlFor="mobile-menu"
            className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            <LuX className="h-4 w-4" />
            Đóng menu
          </label>
        </nav>
      </div>

      {/* Ô tìm kiếm (mobile) */}
      <div className="border-b border-sky-100 md:hidden">
        <div className="contain py-3">
          <SearchForm />
        </div>
      </div>

      {/* Danh mục món ăn: cuộn ngang trên màn hình nhỏ */}
      <nav
        aria-label="Danh mục món ăn"
        className="border-b border-sky-100 bg-sky-50/60"
      >
        <ul className="contain flex items-center gap-2 overflow-x-auto py-2 text-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <li key={category.href} className="shrink-0">
              <Link
                href={category.href}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 font-medium text-gray-700 ring-1 ring-sky-100 transition hover:bg-blue-500 hover:text-white hover:ring-blue-500"
              >
                <span aria-hidden="true">{category.emoji}</span>
                {category.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}