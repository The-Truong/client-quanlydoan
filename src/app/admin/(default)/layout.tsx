import { AdminShell } from "@/app/components/admin/adminshell/AdminShell";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: {
    default: "Quản trị | Cửa hàng đồ ăn HKT",
    template: "%s | Admin HKT",
  },
};

export default function DefaultAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}