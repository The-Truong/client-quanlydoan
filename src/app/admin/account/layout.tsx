import type { Metadata } from "next";
import "../../admin.css";
import { Toaster } from "sonner";
export const metadata: Metadata = {
  title: {
    default: "Tài khoản | Admin HKT",
    template: "%s | Admin HKT",
  },
};

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <main className="foodie-bg min-h-screen py-[50px]">{children}</main>
      <Toaster position='top-right' richColors closeButton/>
    </>
  );
}