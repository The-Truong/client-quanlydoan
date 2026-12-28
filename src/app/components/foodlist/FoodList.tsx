import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { LuArrowRight, LuPlus } from "react-icons/lu";

const vnd = new Intl.NumberFormat("vi-VN");

const tabs = [
  "Tất cả",
  "Cơm",
  "Bún - Phở",
  "Pizza",
  "Burger",
  "Đồ uống",
  "Tráng miệng",
];

// Emoji chỉ là ảnh tạm, thay bằng <Image> của món ăn thật sau
const foods = [
  {
    name: "Cơm tấm sườn bì chả",
    description: "Sườn nướng mật ong, bì, chả trứng, kèm nước mắm chua ngọt.",
    emoji: "🍚",
    bg: "bg-sky-50",
    price: 45000,
    rating: 4.8,
    reviews: "1,2k",
  },
  {
    name: "Phở bò tái nạm",
    description: "Nước dùng hầm xương 12 tiếng, bánh phở mềm, thịt bò tươi.",
    emoji: "🍜",
    bg: "bg-blue-50",
    price: 55000,
    rating: 4.9,
    reviews: "2,1k",
  },
  {
    name: "Pizza hải sản phô mai",
    description: "Tôm, mực, nghêu cùng lớp phô mai mozzarella kéo sợi.",
    emoji: "🍕",
    bg: "bg-indigo-50",
    price: 129000,
    rating: 4.7,
    reviews: "980",
  },
  {
    name: "Burger bò phô mai",
    description: "Bò xay nướng than, phô mai cheddar, rau tươi, sốt đặc biệt.",
    emoji: "🍔",
    bg: "bg-cyan-50",
    price: 69000,
    rating: 4.6,
    reviews: "1,5k",
  },
  {
    name: "Gà rán giòn cay",
    description: "Lớp vỏ giòn rụm, thịt mềm mọng nước, vị cay vừa phải.",
    emoji: "🍗",
    bg: "bg-blue-50",
    price: 59000,
    rating: 4.8,
    reviews: "1,8k",
  },
  {
    name: "Bún chả Hà Nội",
    description: "Chả nướng than hoa, bún tươi, nước chấm đậm đà, rau sống.",
    emoji: "🍲",
    bg: "bg-sky-50",
    price: 50000,
    rating: 4.7,
    reviews: "860",
  },
  {
    name: "Trà đào cam sả",
    description: "Trà đen ủ lạnh, đào miếng, cam vàng và sả thơm mát.",
    emoji: "🍹",
    bg: "bg-cyan-50",
    price: 35000,
    rating: 4.9,
    reviews: "3,2k",
  },
  {
    name: "Bánh flan caramel",
    description: "Mềm mịn béo nhẹ, phủ lớp caramel đắng ngọt hài hòa.",
    emoji: "🍮",
    bg: "bg-indigo-50",
    price: 25000,
    rating: 4.8,
    reviews: "720",
  },
];

export default function FoodList() {
  return (
    <section className="contain pb-16 pt-6">
      {/* Tiêu đề */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
            Món ngon hôm nay
          </h2>
          <p className="mt-1 text-sm text-gray-500 sm:text-base">
            Được đặt nhiều nhất trong tuần này
          </p>
        </div>
        <Link
          href="/thuc-don"
          className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:text-blue-700 sm:flex"
        >
          Xem tất cả
          <LuArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Bộ lọc danh mục (giao diện tĩnh) */}
      <ul className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 text-sm [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {tabs.map((tab, index) => (
          <li key={tab} className="shrink-0">
            <button
              type="button"
              className={
                index === 0
                  ? "rounded-full bg-blue-500 px-4 py-2 font-semibold text-white shadow-sm"
                  : "rounded-full bg-white px-4 py-2 font-medium text-gray-700 ring-1 ring-gray-200 transition hover:bg-sky-50 hover:text-blue-600 hover:ring-sky-200"
              }
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>

      {/* Lưới món ăn */}
      <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {foods.map((food) => (
          <li
            key={food.name}
            className="group overflow-hidden rounded-2xl bg-white ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100"
          >
            <div
              className={`flex h-40 items-center justify-center ${food.bg}`}
            >
              <span
                aria-hidden="true"
                className="text-7xl transition duration-300 group-hover:scale-110"
              >
                {food.emoji}
              </span>
            </div>

            <div className="p-4">
              <h3 className="line-clamp-1 font-semibold text-gray-900">
                {food.name}
              </h3>
              <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-500">
                {food.description}
              </p>

              <p className="mt-3 flex items-center gap-1.5 text-sm">
                <FaStar className="h-4 w-4 text-amber-400" />
                <span className="font-semibold text-gray-900">
                  {food.rating}
                </span>
                <span className="text-gray-400">({food.reviews} đánh giá)</span>
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-extrabold text-blue-600">
                  {vnd.format(food.price)}đ
                </span>
                <button
                  type="button"
                  aria-label={`Thêm ${food.name} vào giỏ hàng`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white shadow-sm transition hover:bg-blue-600"
                >
                  <LuPlus className="h-5 w-5" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <Link
          href="/thuc-don"
          className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-7 py-3 font-semibold text-blue-600 transition hover:bg-sky-50"
        >
          Xem thêm món ăn
          <LuArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}