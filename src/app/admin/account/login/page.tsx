import Link from "next/link";
import { CiForkAndKnife } from "react-icons/ci";

export default function Login() {
  return (
    <>
      <div className="bg-white w-[550px] mx-auto rounded-[24px] p-[24px]">
        <div className="flex items-center justify-center p-[12px] rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] w-[48px] h-[48px] mx-auto mb-[15px]">
          <CiForkAndKnife className="w-[24px] h-auto text-[#fff] "/>
        </div>
        <div className="text-center text-[24px] mb-[10px]">
          <span className="font-[700]">Food</span> <span className="text-[#EA580C]">Shop</span>
        </div>
        <div className="text-[14px] text-[#94B7DD] text-center mb-[15px]">Đăng nhập vào tài khoản Foodie Shop của bạn</div>
        <form className="grid gap-[10px]">
          <div className="flex flex-col gap-[5px]">
            <label className="text-[12px] font-[600] text-[#161B33]">Email</label>
            <input placeholder="Nhập email của bạn" className="border-[#D8D8D8] border-[1px] border-solid h-[45px] rounded-[8px] px-[16px] text-[12px]"></input>
          </div>
          <div className="flex flex-col gap-[5px]">
            <label className="text-[12px] font-[600] text-[#161B33]">Password</label>
            <input type="password" className="border-[#D8D8D8] border-[1px] border-solid h-[45px] rounded-[8px] px-[16px] text-[12px]"></input>
          </div>
          <div className="flex justify-between">
            <div className="flex items-center gap-[5px]">
              <input type="checkbox" name="" id="" className="h-[16px] w-[16px] cursor-pointer"/>
              <label htmlFor="" className="text-[14px] text-[#475569]">Ghi nhớ đăng nhập</label>
            </div>
            <Link href="/admin/account/forgot-password" className="text-[14px] hover:text-[#ea580c] text-[#2D317A]">Quên mật khẩu?</Link>
          </div>
          <button className="flex items-center justify-center px-[16px] py-[12px] bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_10px_20px_-6px_rgba(234,88,12,0.45)] text-white rounded-[12px] cursor-pointer font-[700]">Đăng nhập</button>
        </form>
        <div className="mt-[25px] text-center text-[#64748b] text-[14px]">
          Bạn chưa có tài khoản? <Link href="/admin/account/register" className="font-[700] cursor-pointer text-[#ea580c]">Đăng ký ngay</Link>
        </div>
        <div className="mt-[15px] text-[11px] text-[#94a3b8] text-center">© 2026 Foodie Shop. Bảo lưu mọi quyền.</div>
      </div>
    </>
  );
}
