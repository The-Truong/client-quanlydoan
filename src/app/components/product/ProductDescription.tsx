import { LuCheck } from "react-icons/lu";

// Phần 2: mô tả món ăn, nằm ở cột bên trái. Dữ liệu viết cứng để dựng giao diện.
export default function ProductDescription() {
  return (
    <section aria-labelledby="product-desc-title">
      <h2
        id="product-desc-title"
        className="text-xl font-extrabold text-gray-900 sm:text-2xl"
      >
        Mô tả món ăn
      </h2>

      <div className="mt-4 space-y-4 leading-relaxed text-gray-600">
        <p>
          Cơm tấm sườn bì chả là món quen thuộc của người Sài Gòn: hạt cơm tấm
          dẻo thơm, ăn cùng miếng sườn nướng than hoa ướp mật ong, bì thái sợi
          giòn dai và miếng chả trứng hấp mềm béo.
        </p>
        <p>
          Mỗi phần cơm được dọn kèm đồ chua, dưa leo và chén nước mắm pha chua
          ngọt vừa miệng, đủ đầy để no bụng cho bữa trưa hay bữa tối.
        </p>
      </div>

      <h3 className="mt-8 text-base font-bold text-gray-900">Món ăn gồm</h3>
      <ul className="mt-3 space-y-2.5 text-gray-600">
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600">
            <LuCheck className="h-3.5 w-3.5" />
          </span>
          Cơm tấm nấu mới trong ngày
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600">
            <LuCheck className="h-3.5 w-3.5" />
          </span>
          Sườn cốt lết nướng mật ong
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600">
            <LuCheck className="h-3.5 w-3.5" />
          </span>
          Bì heo thái sợi trộn thính
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600">
            <LuCheck className="h-3.5 w-3.5" />
          </span>
          Chả trứng hấp
        </li>
        <li className="flex items-start gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-600">
            <LuCheck className="h-3.5 w-3.5" />
          </span>
          Đồ chua, dưa leo và nước mắm pha sẵn
        </li>
      </ul>

      <h3 className="mt-8 text-base font-bold text-gray-900">Thông tin thêm</h3>
      <dl className="mt-3 divide-y divide-gray-100 overflow-hidden rounded-2xl ring-1 ring-gray-200">
        <div className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-gray-500">Khẩu phần</dt>
          <dd className="text-right font-semibold text-gray-900">1 người ăn</dd>
        </div>
        <div className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-gray-500">Thời gian chuẩn bị</dt>
          <dd className="text-right font-semibold text-gray-900">
            15 – 20 phút
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-gray-500">Dùng ngon nhất</dt>
          <dd className="text-right font-semibold text-gray-900">
            Trong 2 giờ sau khi nhận
          </dd>
        </div>
        <div className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
          <dt className="text-gray-500">Phù hợp</dt>
          <dd className="text-right font-semibold text-gray-900">
            Bữa trưa, bữa tối
          </dd>
        </div>
      </dl>
    </section>
  );
}
