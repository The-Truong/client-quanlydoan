import type { Metadata } from "next";
import Breadcrumb from "@/app/components/Breadcrumb";
import ProductDescription from "@/app/components/product/ProductDescription";
import ProductGallery from "@/app/components/product/ProductGallery";
import ProductInfo from "@/app/components/product/ProductInfo";

export const metadata: Metadata = {
  title: "Cơm tấm sườn bì chả",
  description:
    "Sườn nướng mật ong, bì, chả trứng ăn cùng cơm tấm dẻo thơm và nước mắm chua ngọt.",
};

// Dữ liệu viết cứng để dựng giao diện (hiện đang là món "Cơm tấm sườn bì chả" cho mọi slug).
// Sau này đọc `params.slug` để lấy đúng món ăn.
export default function ProductDetailPage() {
  return (
    <div className="contain py-8 lg:py-10">
      <Breadcrumb
        items={[
          { label: "Trang chủ", href: "/" },
          { label: "Cơm", href: "/danh-muc/com" },
          { label: "Cơm tấm sườn bì chả" },
        ]}
      />

      {/* Phần 1: ảnh bên trái, thông tin bên phải */}
      <section className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductGallery />
        <ProductInfo />
      </section>

      {/* Phần 2: mô tả món ăn, chiếm 1 cột bên trái */}
      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-gray-100 pt-10 lg:grid-cols-2 lg:gap-12">
        <ProductDescription />
      </div>
    </div>
  );
}
