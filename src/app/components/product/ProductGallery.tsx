// Phần 1 bên trái: ảnh món ăn. Ảnh tạm bằng emoji, thay bằng <Image> món ăn thật sau.
// Chỉ dựng giao diện: ảnh nhỏ bên dưới chưa bấm để đổi ảnh chính.
export default function ProductGallery() {
  return (
    <div>
      {/* Ảnh chính */}
      <div className="relative flex aspect-[4/3] items-center justify-center rounded-3xl bg-sky-50 ring-1 ring-sky-100">
        <span className="absolute left-4 top-4 rounded-full bg-rose-500 px-3 py-1 text-sm font-bold text-white">
          -18%
        </span>
        <span
          role="img"
          aria-label="Cơm tấm sườn bì chả"
          className="text-[7rem] sm:text-[9rem]"
        >
          🍚
        </span>
      </div>

      {/* Ảnh nhỏ */}
      <div className="mt-4 grid grid-cols-4 gap-3">
        <button
          type="button"
          aria-label="Xem ảnh 1"
          aria-current="true"
          className="flex aspect-square items-center justify-center rounded-xl bg-sky-50 text-4xl ring-2 ring-blue-500"
        >
          <span aria-hidden="true">🍚</span>
        </button>
        <button
          type="button"
          aria-label="Xem ảnh 2"
          className="flex aspect-square items-center justify-center rounded-xl bg-blue-50 text-4xl ring-1 ring-gray-200 transition hover:ring-blue-300"
        >
          <span aria-hidden="true">🍖</span>
        </button>
        <button
          type="button"
          aria-label="Xem ảnh 3"
          className="flex aspect-square items-center justify-center rounded-xl bg-indigo-50 text-4xl ring-1 ring-gray-200 transition hover:ring-blue-300"
        >
          <span aria-hidden="true">🥚</span>
        </button>
        <button
          type="button"
          aria-label="Xem ảnh 4"
          className="flex aspect-square items-center justify-center rounded-xl bg-cyan-50 text-4xl ring-1 ring-gray-200 transition hover:ring-blue-300"
        >
          <span aria-hidden="true">🥒</span>
        </button>
      </div>
    </div>
  );
}
