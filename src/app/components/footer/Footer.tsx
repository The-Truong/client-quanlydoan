import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import {
  LuClock,
  LuHeadphones,
  LuLeaf,
  LuMail,
  LuMapPin,
  LuPhone,
  LuShieldCheck,
  LuUtensils,
} from "react-icons/lu";

const features = [
  {
    icon: LuClock,
    title: "Giao hàng nhanh",
    description: "Nhận món trong vòng 30 phút",
  },
  {
    icon: LuLeaf,
    title: "Nguyên liệu tươi sạch",
    description: "Chọn lọc mỗi ngày, rõ nguồn gốc",
  },
  {
    icon: LuShieldCheck,
    title: "Thanh toán an toàn",
    description: "Hỗ trợ nhiều hình thức thanh toán",
  },
  {
    icon: LuHeadphones,
    title: "Hỗ trợ 24/7",
    description: "Luôn sẵn sàng giải đáp thắc mắc",
  },
];

const aboutLinks = [
  { label: "Giới thiệu", href: "/ve-chung-toi" },
  { label: "Tuyển dụng", href: "/tuyen-dung" },
  { label: "Tin tức & Blog", href: "/tin-tuc" },
  { label: "Hệ thống cửa hàng", href: "/cua-hang" },
  { label: "Liên hệ", href: "/lien-he" },
];

const supportLinks = [
  { label: "Hướng dẫn đặt món", href: "/huong-dan-dat-mon" },
  { label: "Chính sách giao hàng", href: "/chinh-sach-giao-hang" },
  { label: "Chính sách đổi trả", href: "/chinh-sach-doi-tra" },
  { label: "Điều khoản sử dụng", href: "/dieu-khoan" },
  { label: "Chính sách bảo mật", href: "/bao-mat" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "YouTube", href: "https://youtube.com", icon: FaYoutube },
];

const payments = ["Tiền mặt", "Visa", "MoMo", "ZaloPay", "VNPay"];

// Để năm cố định: Next.js bản mới (Cache Components) không cho dùng new Date() khi prerender
const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 text-gray-600">
      {/* Cam kết dịch vụ */}
      <div className="border-b border-gray-200">
        <div className="contain grid grid-cols-1 gap-6 py-8 sm:grid-cols-2 xl:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-500">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nội dung chính */}
      <div className="contain grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 xl:grid-cols-12">
        {/* Thương hiệu */}
        <div className="sm:order-1 xl:order-none xl:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
              <LuUtensils className="h-6 w-6" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              Foodie<span className="text-blue-500">Go</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
            Đặt món online nhanh chóng, giao tận nơi nóng hổi. Hàng trăm món
            ngon từ cơm, bún, pizza đến đồ uống và tráng miệng đang chờ bạn.
          </p>
          <ul className="mt-6 flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-600 ring-1 ring-gray-200 transition hover:bg-blue-500 hover:text-white hover:ring-blue-500"
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Về FoodieGo */}
        <nav aria-label="Về FoodieGo" className="sm:order-3 xl:order-none xl:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
            Về FoodieGo
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {aboutLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:text-blue-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hỗ trợ khách hàng */}
        <nav aria-label="Hỗ trợ khách hàng" className="sm:order-4 xl:order-none xl:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
            Hỗ trợ
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {supportLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:text-blue-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Liên hệ + đăng ký nhận tin */}
        <div className="sm:order-2 xl:order-none xl:col-span-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">
            Liên hệ
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <LuMapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
              <span>Số 235 Hoàng Quốc Việt, Cầu Giấy, Hà Nội</span>
            </li>
            <li className="flex items-center gap-3">
              <LuPhone className="h-5 w-5 shrink-0 text-blue-500" />
              <a href="tel:19001234" className="hover:text-blue-600">
                1900 1234
              </a>
            </li>
            <li className="flex items-center gap-3">
              <LuMail className="h-5 w-5 shrink-0 text-blue-500" />
              <a
                href="mailto:hotro@foodiego.vn"
                className="hover:text-blue-600"
              >
                hotro@foodiego.vn
              </a>
            </li>
            <li className="flex items-center gap-3">
              <LuClock className="h-5 w-5 shrink-0 text-blue-500" />
              <span>8:00 – 22:00 mỗi ngày</span>
            </li>
          </ul>

          <form className="mt-6">
            <label
              htmlFor="newsletter-email"
              className="text-sm font-medium text-gray-900"
            >
              Nhận ưu đãi mới nhất qua email
            </label>
            <div className="mt-2 flex overflow-hidden rounded-full bg-white ring-1 ring-gray-300 focus-within:ring-2 focus-within:ring-blue-500">
              <input
                id="newsletter-email"
                type="email"
                placeholder="Email của bạn"
                className="w-full min-w-0 bg-transparent px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-blue-500 px-5 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Đăng ký
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bản quyền + phương thức thanh toán */}
      <div className="border-t border-gray-200">
        <div className="contain flex flex-col items-center justify-between gap-4 py-6 text-sm text-gray-500 md:flex-row">
          <p>© {COPYRIGHT_YEAR} FoodieGo. Bảo lưu mọi quyền.</p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {payments.map((payment) => (
              <li
                key={payment}
                className="rounded-md bg-white px-3 py-1 text-xs font-medium text-gray-600 ring-1 ring-gray-200"
              >
                {payment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}