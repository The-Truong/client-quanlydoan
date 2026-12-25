import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Quản trị | Cửa hàng đồ ăn THK",
    template: "%s | Admin THK",
  },
};

export default function DefaultAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return(
    <main>{children}</main>
  );
}