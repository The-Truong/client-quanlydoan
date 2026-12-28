import { LuZap } from "react-icons/lu";

const vnd = new Intl.NumberFormat("vi-VN");

const deals = [
  {
    name: "Combo Burger + Khoai + Nước",
    emoji: "🍔",
    price: 69000,
    oldPrice: 99000,
  },
  {
    name: "Pizza hải sản size M",
    emoji: "🍕",
    price: 129000,
    oldPrice: 189000,
  },
  {
    name: "Gà rán giòn cay (6 miếng)",
    emoji: "🍗",
    price: 89000,
    oldPrice: 139000,
  },
  {
    name: "Trà đào cam sả (2 ly)",
    emoji: "🍹",
    price: 45000,
    oldPrice: 70000,
  },
];

function TimeBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl font-extrabold tabular-nums text-blue-600 shadow-sm sm:h-14 sm:w-14 sm:text-2xl">
        {value}
      </span>
      <span className="mt-1 text-[11px] font-medium text-sky-100">{label}</span>
    </div>
  );
}

function Colon() {
  return (
    <span
      aria-hidden="true"
      className="mt-2 text-2xl font-bold text-white sm:mt-3"
    >
      :
    </span>
  );
}

export default function FlashSale() {
  return (
    <section className="contain py-10">
      <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 p-5 shadow-xl shadow-blue-100 sm:p-8">
        {/* Tiêu đề + đồng hồ đếm ngược (giao diện tĩnh) */}
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-white">
              <LuZap className="h-7 w-7 text-sky-200" />
              <h2 className="text-2xl font-extrabold sm:text-3xl">Flash Sale</h2>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                Giảm đến 50%
              </span>
            </div>
            <p className="mt-2 text-sm text-sky-100">
              Số lượng có hạn, nhanh tay kẻo hết!
            </p>
          </div>

          <div
            role="timer"
            aria-label="Thời gian còn lại của chương trình"
            className="flex items-start gap-2 text-white"
          >
            <span className="mr-2 mt-4 hidden text-sm font-medium sm:block">
              Kết thúc sau
            </span>
            <TimeBox value="02" label="Giờ" />
            <Colon />
            <TimeBox value="45" label="Phút" />
            <Colon />
            <TimeBox value="18" label="Giây" />
          </div>
        </div>

        {/* Món đang giảm giá */}
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((deal) => {
            const discount = Math.round((1 - deal.price / deal.oldPrice) * 100);

            return (
              <li
                key={deal.name}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative flex h-36 items-center justify-center bg-sky-50">
                  <span aria-hidden="true" className="text-6xl">
                    {deal.emoji}
                  </span>
                  <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
                    -{discount}%
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="line-clamp-2 font-semibold text-gray-900">
                    {deal.name}
                  </h3>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-blue-600">
                      {vnd.format(deal.price)}đ
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      {vnd.format(deal.oldPrice)}đ
                    </span>
                  </div>

                  <div className="mt-auto pt-4">
                    <button
                      type="button"
                      className="w-full rounded-full bg-blue-500 py-2 text-sm font-semibold text-white transition hover:bg-blue-600"
                    >
                      Thêm vào giỏ hàng
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}