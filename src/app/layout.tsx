import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Cửa hàng đồ ăn HKT",
  description: "website bán đồ ăn uy tín",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" data-scroll-behavior="smooth">
      <body>
        {children}
        <Toaster position='top-right' richColors closeButton/>
      </body>
    </html>
  );
}
