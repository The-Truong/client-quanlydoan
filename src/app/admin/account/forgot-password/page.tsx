"use client"
import JustValidate from "just-validate";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CiForkAndKnife } from "react-icons/ci";
import { toast } from "sonner";

export default function ForgotPassword() {
  const router = useRouter();
  useEffect(() => {
      const validator = new JustValidate("#forgotPasswordForm");
      validator
        .addField('#email', [
            {
              rule: 'required',
              errorMessage: 'Vui lòng nhập email!',
            },
            {
              rule: 'email',
              errorMessage: 'Email không đúng định dạng!',
            },
          ])
          .onSuccess((event: any) => {
            const email = event.target.email.value;
            
            const dataFinal = {
              email: email,
            }
            console.log("thanh cong")
            fetch(`${process.env.NEXT_PUBLIC_API_URL}/account/forgot-password`, {
              method: "POST",
              headers: {
                "Content-type": "application/json",
              },
              body: JSON.stringify(dataFinal),
            })
            .then(res => res.json())
            .then(data => {
              if(data.code == "error"){
                toast.error(data.message);
              }
              if(data.code == "success"){
                toast.success(data.message);
                router.push(`/admin/account/otp-password?email=${email}`);
                // window.location.href = `/${process.env.NEXT_PUBLIC_API_URL}/account/otp-password?email=${email}`;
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
        Nhập email để nhận mã OTP khôi phục mật khẩu
      </p>

      <form className="grid gap-4" id="forgotPasswordForm" >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs font-semibold text-[#161B33]">
            Email
          </label>
          <div className="relative">
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Nhập email của bạn"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button className="mt-1 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gradient-to-br from-amber-500 to-orange-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] hover:opacity-95" >
          Gửi OTP
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Nhớ mật khẩu rồi?{" "}
        <Link href="/admin/account/login" className="font-bold text-[#EA580C] hover:underline">
          Quay lại đăng nhập
        </Link>
      </p>

      <p className="mt-4 text-center text-[11px] text-slate-400">
        © 2026 Foodie Shop. Bảo lưu mọi quyền.
      </p>
    </div>
  );
}