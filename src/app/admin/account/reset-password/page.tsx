"use client"
import JustValidate from "just-validate";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { CiForkAndKnife } from "react-icons/ci";
import { FiLock } from "react-icons/fi";
import { toast } from "sonner";

export default function ResetPassword() {
  const router = useRouter();
  useEffect(() => {
      const validator = new JustValidate("#resetPasswordForm");
      validator
        .addField('#password', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập mật khẩu!',
          },
          {
            rule: 'strongPassword',
            errorMessage: (value: string) => {
              let html = ``;
              if(value.length < 8){
                html += `
                  <div>Mật khẩu cần tối thiểu 8 ký tự<div>
                `
              }
              if(!/[A-Z]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 chữ cái viết hoa<div>
                `
              }
              if(!/[a-z]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 chữ cái viết thường<div>
                `
              }
              if(!/[0-9]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 chữ số<div>
                `
              }
              if(!/[!@#$%^&*(),.?":{}|<>]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 ký tự đặc biệt<div>
                `
              }
              return html;
            }
          }
        ])
        .addField('#confirmPassword', [
          {
            rule: 'required',
            errorMessage: 'Hãy nhập lại mật khẩu',
            
          },
          {
            validator: (value: string, context: any) => value==context["#password"].elem.value,
            errorMessage: 'Mật khẩu nhập lại không trùng khớp!',
          }
        ])
        .onSuccess((event: any) => {
          const password = event.target.password.value;
          
          const dataFinal = {
            password: password,
          }

          fetch(`${process.env.NEXT_PUBLIC_API_URL}/account/reset-password`, {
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
              router.push(`/admin/dashboard`);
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
        Đặt lại mật khẩu mới cho tài khoản của bạn
      </p>

      <form className="grid gap-4" id="resetPasswordForm">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className="text-xs font-semibold text-[#161B33]">
            Mật khẩu mới
          </label>
          <div className="relative">
            <FiLock
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Nhập mật khẩu mới"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
            <span
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            >
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="confirmPassword" className="text-xs font-semibold text-[#161B33]">
            Xác nhận mật khẩu
          </label>
          <div className="relative">
            <FiLock
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Nhập lại mật khẩu mới"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
            <span
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            >
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gradient-to-br from-amber-500 to-orange-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] hover:opacity-95"
        >
          Đổi mật khẩu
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