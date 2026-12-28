import type { Metadata } from "next";
import "../globals.css";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

export const metadata: Metadata = {
  title: {
    default: "FoodieGo – Đặt đồ ăn online, giao tận nơi",
    template: "%s | FoodieGo",
  },
  description:
    "Đặt món ngon online nhanh chóng: cơm, bún phở, pizza, burger, đồ uống và tráng miệng. Giao hàng nóng hổi trong 30 phút.",
};

export default function ClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
        
  );
}