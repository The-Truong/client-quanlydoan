import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Tài khoản | Admin THK",
    template: "%s | Admin THK",
  },
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main>{children}</main>
  );
}