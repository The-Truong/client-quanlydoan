import { FaStar } from "react-icons/fa";
import { LuMapPin, LuPlus } from "react-icons/lu";

type ProductCardProps = {
  name: string;
  description: string;
  emoji: string;
  /** class màu nền ô ảnh, ví dụ "bg-sky-50" */
  bg: string;
  location: string;
  /** điểm đánh giá, ví dụ "4.8" */
  rating: string;
  /** số lượt đánh giá đã định dạng sẵn, ví dụ "1,2k" */
  reviews: string;
  /** số suất còn lại, dưới 10 sẽ hiện cảnh báo "Sắp hết" */
  stock: number;
  /** giá đã định dạng sẵn, ví dụ "45.000đ" */
  price: string;
};

export default function ProductCard({
  name,
  description,
  emoji,
  bg,
  location,
  rating,
  reviews,
  stock,
  price,
}: ProductCardProps) {
  const lowStock = stock < 10;

  return (
    <li className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100">
      {/* Ảnh tạm bằng emoji, thay bằng <Image> món ăn thật sau */}
      <div className={`flex h-40 items-center justify-center ${bg}`}>
        <span
          aria-hidden="true"
          className="text-7xl transition duration-300 group-hover:scale-110"
        >
          {emoji}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 font-semibold text-gray-900">{name}</h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-500">
          {description}
        </p>

        {/* Địa điểm */}
        <p className="mt-3 flex items-center gap-1.5 text-sm text-gray-500">
          <LuMapPin className="h-4 w-4 shrink-0 text-blue-500" />
          <span className="truncate">{location}</span>
        </p>

        {/* Đánh giá + số lượng còn lại */}
        <div className="mt-2 flex items-center justify-between gap-2 text-sm">
          <p className="flex items-center gap-1.5">
            <FaStar className="h-4 w-4 text-amber-400" />
            <span className="font-semibold text-gray-900">{rating}</span>
            <span className="text-gray-400">({reviews})</span>
          </p>
          <p
            className={
              lowStock ? "font-medium text-amber-600" : "text-gray-500"
            }
          >
            {lowStock ? `Sắp hết · còn ${stock}` : `Còn ${stock} suất`}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-extrabold text-blue-600">{price}</span>
          <button
            type="button"
            aria-label={`Thêm ${name} vào giỏ hàng`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 text-white shadow-sm transition hover:bg-blue-600"
          >
            <LuPlus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </li>
  );
}
