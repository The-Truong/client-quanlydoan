import type { ReactNode } from "react";
import { LuSlidersHorizontal, LuX } from "react-icons/lu";

const priceRanges = [
  { value: "all", label: "Tất cả mức giá" },
  { value: "0-50000", label: "Dưới 50.000đ" },
  { value: "50000-100000", label: "50.000đ – 100.000đ" },
  { value: "100000-200000", label: "100.000đ – 200.000đ" },
  { value: "200000-", label: "Trên 200.000đ" },
];

// "Số lượng" = số suất còn lại của món
const stockOptions = [
  { value: "low", label: "Sắp hết (dưới 10 suất)", count: 8 },
  { value: "medium", label: "Còn ít (10 – 50 suất)", count: 21 },
  { value: "high", label: "Còn nhiều (trên 50 suất)", count: 14 },
];

const cities = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ"];

const districts = [
  { value: "cau-giay", label: "Cầu Giấy", count: 12 },
  { value: "dong-da", label: "Đống Đa", count: 9 },
  { value: "hai-ba-trung", label: "Hai Bà Trưng", count: 7 },
  { value: "thanh-xuan", label: "Thanh Xuân", count: 6 },
  { value: "ha-dong", label: "Hà Đông", count: 4 },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-gray-100 pt-5 first:border-0 first:pt-0">
      <fieldset className="min-w-0">
        <legend className="mb-3 text-sm font-bold uppercase tracking-wide text-gray-900">
          {title}
        </legend>
        <div className="space-y-2.5">{children}</div>
      </fieldset>
    </div>
  );
}

function Option({
  type,
  name,
  value,
  label,
  count,
  defaultChecked,
}: {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  label: string;
  count?: number;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-gray-700 hover:text-gray-900">
      <input
        type={type}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="h-4 w-4 shrink-0 accent-blue-500"
      />
      <span className="flex-1">{label}</span>
      {count !== undefined && (
        <span className="text-xs text-gray-400">({count})</span>
      )}
    </label>
  );
}

function PriceInput({ name, placeholder }: { name: string; placeholder: string }) {
  return (
    <div className="relative min-w-0 flex-1">
      <input
        type="number"
        name={name}
        min={0}
        step={1000}
        placeholder={placeholder}
        aria-label={placeholder === "Từ" ? "Giá thấp nhất" : "Giá cao nhất"}
        className={`${inputClass} pr-7`}
      />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
        đ
      </span>
    </div>
  );
}

/**
 * Bộ lọc dạng form thuần HTML (chưa xử lý sự kiện).
 * Trên màn hình nhỏ, aside được ẩn và chỉ hiện khi checkbox #filter-toggle
 * (đặt ở page.tsx) được tick, bằng CSS group-has, không cần JavaScript.
 */
export default function FilterSidebar() {
  return (
    <aside
      aria-label="Bộ lọc món ăn"
      className="hidden group-has-[#filter-toggle:checked]/filter:block lg:block"
    >
      <form className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 lg:sticky lg:top-40 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
            <LuSlidersHorizontal className="h-5 w-5 text-blue-500" />
            Bộ lọc
          </h2>
          {/* Nút đóng, chỉ hiện trên mobile/tablet */}
          <label
            htmlFor="filter-toggle"
            aria-label="Đóng bộ lọc"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 lg:hidden"
          >
            <LuX className="h-5 w-5" />
          </label>
        </div>

        <div className="space-y-5">
          {/* 1. Giá */}
          <FilterGroup title="Khoảng giá">
            <div className="flex items-center gap-2">
              <PriceInput name="minPrice" placeholder="Từ" />
              <span className="text-gray-400">–</span>
              <PriceInput name="maxPrice" placeholder="Đến" />
            </div>
            <div className="space-y-2.5 pt-1">
              {priceRanges.map((range) => (
                <Option
                  key={range.value}
                  type="radio"
                  name="price"
                  value={range.value}
                  label={range.label}
                  defaultChecked={range.value === "all"}
                />
              ))}
            </div>
          </FilterGroup>

          {/* 2. Số lượng */}
          <FilterGroup title="Số lượng còn lại">
            {stockOptions.map((option) => (
              <Option
                key={option.value}
                type="checkbox"
                name="stock"
                value={option.value}
                label={option.label}
                count={option.count}
              />
            ))}
          </FilterGroup>

          {/* 3. Địa điểm */}
          <FilterGroup title="Địa điểm">
            <select
              name="city"
              aria-label="Tỉnh / Thành phố"
              defaultValue=""
              className={inputClass}
            >
              <option value="">Tất cả tỉnh / thành phố</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            <div className="space-y-2.5 pt-1">
              {districts.map((district) => (
                <Option
                  key={district.value}
                  type="checkbox"
                  name="district"
                  value={district.value}
                  label={district.label}
                  count={district.count}
                />
              ))}
            </div>
          </FilterGroup>
        </div>

        <div className="mt-6 flex gap-2">
          <button
            type="reset"
            className="flex-1 rounded-full border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Xóa lọc
          </button>
          <button
            type="submit"
            className="flex-1 rounded-full bg-blue-500 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
          >
            Áp dụng
          </button>
        </div>
      </form>
    </aside>
  );
}
