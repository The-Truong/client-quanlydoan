import Breadcrumb from "@/app/components/Breadcrumb";
import FilterSidebar from "@/app/components/category/FilterSidebar";
import ProductCard from "@/app/components/category/ProductCard";
import type { Metadata } from "next";
import {
  LuChevronLeft,
  LuChevronRight,
  LuSlidersHorizontal,
} from "react-icons/lu";

export const metadata: Metadata = {
  title: "Cơm",
  description:
    "Cơm nóng hổi với đủ món ăn kèm, no bụng cho cả bữa trưa lẫn bữa tối.",
};

// Dữ liệu viết cứng để dựng giao diện (hiện đang là danh mục "Cơm" cho mọi slug).
// Sau này đọc `params.slug` để lấy đúng danh mục, và thay 6 <ProductCard /> bên dưới
// bằng danh sách .map() từ dữ liệu thật.
export default function CategoryPage() {
  return (
    // group/filter: để bộ lọc trên mobile bật/tắt bằng checkbox #filter-toggle (CSS thuần)
    <div className="group/filter">
      {/* Banner danh mục */}
      <section className="border-b border-gray-100 bg-gradient-to-br from-sky-50 via-white to-white">
        <div className="contain py-8 lg:py-10">
          <Breadcrumb
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Danh mục" },
              { label: "Cơm" },
            ]}
          />

          <div className="mt-5 flex items-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-4xl shadow-sm ring-1 ring-sky-100 sm:h-20 sm:w-20 sm:text-5xl"
            >
              🍚
            </span>
            <div className="min-w-0">
              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl xl:text-4xl">
                Cơm
              </h1>
              <p className="mt-1 max-w-2xl text-sm text-gray-500 sm:text-base">
                Cơm nóng hổi với đủ món ăn kèm, no bụng cho cả bữa trưa lẫn bữa
                tối.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contain py-8 lg:py-10">
        {/* Thanh công cụ: số kết quả, nút mở bộ lọc (mobile), sắp xếp */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-gray-500">
            Hiển thị <span className="font-semibold text-gray-900">6</span> món
            trong <span className="font-semibold text-gray-900">Cơm</span>
          </p>

          <div className="flex items-center gap-3">
            <input
              id="filter-toggle"
              type="checkbox"
              className="peer sr-only"
              aria-label="Mở bộ lọc"
            />
            <label
              htmlFor="filter-toggle"
              className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:text-blue-600 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-300 lg:hidden"
            >
              <LuSlidersHorizontal className="h-4 w-4" />
              Bộ lọc
            </label>

            <select
              aria-label="Sắp xếp món ăn"
              defaultValue="popular"
              className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              <option value="popular">Phổ biến nhất</option>
              <option value="price-asc">Giá thấp đến cao</option>
              <option value="price-desc">Giá cao đến thấp</option>
              <option value="rating">Đánh giá cao nhất</option>
            </select>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <FilterSidebar />

          <div className="min-w-0">
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <ProductCard
                name="Cơm tấm sườn bì chả"
                description="Sườn nướng mật ong, bì, chả trứng, nước mắm chua ngọt."
                emoji="🍚"
                bg="bg-sky-50"
                location="Quận 1, TP. Hồ Chí Minh"
                rating="4.8"
                reviews="1,2k"
                stock={12}
                price="45.000đ"
              />
              <ProductCard
                name="Cơm gà xối mỡ"
                description="Đùi gà chiên giòn, cơm vàng thơm, kèm dưa leo và nước sốt."
                emoji="🍛"
                bg="bg-blue-50"
                location="Hải Châu, Đà Nẵng"
                rating="4.7"
                reviews="980"
                stock={3}
                price="49.000đ"
              />
              <ProductCard
                name="Cơm rang dưa bò"
                description="Cơm rang tơi từng hạt, bò xào mềm, dưa cải chua giòn."
                emoji="🍱"
                bg="bg-indigo-50"
                location="Thanh Xuân, Hà Nội"
                rating="4.9"
                reviews="2,1k"
                stock={25}
                price="52.000đ"
              />
              <ProductCard
                name="Cơm sườn nướng mật ong"
                description="Sườn cốt lết ướp mật ong, nướng than hoa thơm lừng."
                emoji="🍚"
                bg="bg-cyan-50"
                location="Cầu Giấy, Hà Nội"
                rating="4.6"
                reviews="860"
                stock={12}
                price="55.000đ"
              />
              <ProductCard
                name="Cơm chiên dương châu"
                description="Cơm chiên tôm, xúc xích, trứng và rau củ nhiều màu."
                emoji="🍛"
                bg="bg-sky-50"
                location="Đống Đa, Hà Nội"
                rating="4.8"
                reviews="1,5k"
                stock={3}
                price="42.000đ"
              />
              <ProductCard
                name="Cơm thịt kho trứng"
                description="Thịt ba chỉ kho tộ mềm rục, trứng vịt béo, canh rau."
                emoji="🍱"
                bg="bg-blue-50"
                location="Hai Bà Trưng, Hà Nội"
                rating="4.7"
                reviews="720"
                stock={25}
                price="40.000đ"
              />
            </ul>

            {/* Phân trang (giao diện) */}
            <nav
              aria-label="Phân trang"
              className="mt-10 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                aria-label="Trang trước"
                disabled
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-400 disabled:cursor-not-allowed"
              >
                <LuChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-current="page"
                className="h-10 w-10 rounded-full bg-blue-500 text-sm font-semibold text-white shadow-sm"
              >
                1
              </button>
              <button
                type="button"
                className="h-10 w-10 rounded-full border border-gray-200 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                2
              </button>
              <button
                type="button"
                className="h-10 w-10 rounded-full border border-gray-200 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                3
              </button>
              <button
                type="button"
                aria-label="Trang sau"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                <LuChevronRight className="h-5 w-5" />
              </button>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
}