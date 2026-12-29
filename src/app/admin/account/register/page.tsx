"use client"
import Link from "next/link";
import JustValidate from 'just-validate';
import { CiForkAndKnife } from "react-icons/ci";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Register() {
  const router = useRouter();
  useEffect(() => {
    const validator = new JustValidate("#registerForm");
    validator
        .addField('#fullName', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập họ tên!',
          },
          {
            rule: 'minLength',
            value: 5,
            errorMessage: 'Họ tên phải có ít nhất 5 ký tự!',
          },
          {
            rule: 'maxLength',
            value: 50,
            errorMessage: 'Họ tên không được vượt quá 50 ký tự!',
          },
        ])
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
        .addField('#password', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng nhập mật khẩu!',
          },
          {
            rule: 'strongPassword',
            errorMessage: (value:string) => {
              let html = ``;
              if(value.length < 8){
                html += `
                  <div>Mật khẩu cần tối thiểu 8 ký tự!<div>
                `
              }
              if(!/[A-Z]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 chữ cái viết hoa!<div>
                `
              }
              if(!/[a-z]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 chữ cái viết thường!<div>
                `
              }
              if(!/[0-9]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 chữ số!<div>
                `
              }
              if(!/[!@#$%^&*(),.?":{}|<>]/.test(value)){
                html += `
                  <div>Mật khẩu cần tối thiểu 1 ký tự đặc biệt!<div>
                `
              }
              return html;
            }
          }
        ])
        .addField('#agree', [
          {
            rule: 'required',
            errorMessage: 'Vui lòng đồng ý với điều khoản!',
          },
        ])
        .onSuccess((event: any) => {
          const fullName = event.target.fullName.value;
          const email = event.target.email.value;
          const password = event.target.password.value;
          
          const dataFinal = {
            fullName: fullName,
            email: email,
            password: password
          }

          fetch(`${process.env.NEXT_PUBLIC_API_URL}/account/register`, {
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
              router.push(`/admin/account/login`);
            }
          })
          .catch((error) => {
            toast.error("Hệ thống có lỗi vui lòng thử lại sau");
            console.log("error: "+ error);
          })
        })
        return () => {
          validator.destroy();
        };
  }, [])
  return (
    <>
      <div className="mx-auto w-full max-w-[448px] rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_25px_50px_-12px_rgba(15,23,42,0.45)] sm:p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)]">
          <CiForkAndKnife className="h-6 w-6 text-white" aria-hidden="true" />
        </div>

        <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900">
          Food <span className="text-[#EA580C]">Shop</span>
        </h1>
        <p className="mt-1.5 mb-6 text-center text-sm text-slate-500">
          Tạo tài khoản Foodie Shop mới
        </p>

        <form id="registerForm" className="grid gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="fullName" className="text-xs font-semibold text-[#161B33]">
              Họ tên
            </label>
            <input
              autoComplete="name"
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Nhập họ và tên của bạn"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-semibold text-[#161B33]">
              Email
            </label>
            <input
              autoComplete="email"
              id="email"
              name="email"
              type="email"
              placeholder="Nhập email của bạn"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="text-xs font-semibold text-[#161B33]">
              Mật khẩu
            </label>
            <input
              autoComplete="current-password"
              id="password"
              name="password"
              type="password"
              placeholder="Nhập mật khẩu"
              className="h-[44px] w-full rounded-[10px] border border-[#D8D8D8] bg-slate-50/60 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#F59E0B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-start gap-2 pt-0.5 flex-wrap">
            <input
              id="agree"
              name="agree"
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-[#EA580C]"
            />
            <label htmlFor="agree" className="cursor-pointer text-sm leading-5 text-slate-600">
              Tôi đồng ý với điều khoản và điều kiện
            </label>
          </div>

          <button
            type="submit"
            className="mt-1 flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gradient-to-br from-amber-500 to-orange-600 px-4 text-sm font-bold text-white shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] hover:opacity-95"
          >
            Đăng ký
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Đã có tài khoản?{" "}
          <Link href="/admin/account/login" className="font-bold text-[#EA580C] hover:underline">
            Đăng nhập
          </Link>
        </p>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          © 2026 Foodie Shop. Bảo lưu mọi quyền.
        </p>
      </div>
    </>
  );
}