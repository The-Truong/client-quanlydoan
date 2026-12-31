"use client"
import JustValidate from "just-validate";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { CiForkAndKnife } from "react-icons/ci";
import { toast } from "sonner";

function OtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  useEffect(() => {
      const validator = new JustValidate("#otpPasswordForm");
      validator
        .addField('#otp', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập otp!',
          },
        ])
        .onSuccess((event: any) => {
          const otp = event.target.otp.value;

          const dataFinal = {
            otp: otp,
            email: email,
          }

          fetch(`${process.env.NEXT_PUBLIC_API_URL}/account/otp-password`, {
            method: "POST",
            headers: {
              "Content-type": "application/json",
            },
            body: JSON.stringify(dataFinal),
            credentials: 'include', // gửi cookie cùng với request
          })
          .then(res => res.json())
          .then(data => {
            if(data.code == "error"){
              toast.error(data.message);
            }
            if(data.code == "success"){
              toast.success(data.message);
              router.push(`/admin/account/reset-password`);
            }
          })

        })
          return () => {
            validator.destroy();
          };
    }, [])
  return (
    <div className="mx-auto w-full max-w-[448px] rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.45)] sm:p-8">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)]">
        <CiForkAndKnife className="h-6 w-6 text-white" aria-hidden="true" />
      </div>

      <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">
        Food <span className="text-[#EA580C]">Shop</span>
      </h1>
      <p className="mt-1.5 mb-6 text-center text-sm text-slate-500">
        Nhập mã OTP gồm 6 chữ số đã gửi tới email của bạn
      </p>

      <form className="grid gap-4" id="otpPasswordForm">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="otp" className="text-xs font-semibold text-[#161B33]">
            Mã OTP
          </label>
          <div className="relative">
            <input
              id="otp"
              name="otp"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Nhập mã OTP"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 px-4 text-center text-base font-semibold tracking-[0.35em] text-slate-900 placeholder:tracking-normal placeholder:font-normal placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gradient-to-br from-amber-500 to-orange-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] hover:opacity-95"
        >
          Xác thực
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Chưa nhận được mã?{" "}
        <Link href="/admin/account/forgot-password" className="font-bold text-[#EA580C] hover:underline">
          Gửi lại OTP
        </Link>
      </p>

      <p className="mt-4 text-center text-[11px] text-slate-400">
        © 2026 Foodie Shop. Bảo lưu mọi quyền.
      </p>
    </div>
  );
}

export default function OtpPassword() {
  return (
    <Suspense>
      <OtpForm />
    </Suspense>
  );
}