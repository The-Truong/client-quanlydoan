"use client";

import { Header } from "@/app/components/admin/header/Header";
import { Sidebar } from "@/app/components/admin/sibar/Sibar";
import { useState } from "react";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7FB]">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <Header onOpen={() => setOpen(true)} />

      <main className="min-h-screen min-w-0 pt-[72px] lg:pl-[260px]">
        <div className="w-full min-w-0 p-4 sm:p-6">{children}</div>
      </main>
    </div>
  );
}