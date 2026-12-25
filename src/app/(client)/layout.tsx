import type { Metadata } from "next";
import { Header } from "../components/header/Header";
import { Footer } from "../components/footer/Footer";

export const metadata: Metadata = {
  title: {
    default: "Cửa hàng đồ ăn THK",
    template: "%s | Cửa hàng đồ ăn THK",
  },
  description: "website bán đồ ăn uy tín",
};

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}