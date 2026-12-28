import Link from "next/link";
import { FaInfo, FaUserTie, FaUserGear } from "react-icons/fa6";

const SETTING_ITEMS = [
  {
    title: "Thông tin website",
    href: "/admin/setting/website-info",
    icon: FaInfo,
  },
  {
    title: "Tài khoản quản trị",
    href: "/admin/setting/account-admin/list",
    icon: FaUserTie,
  },
  {
    title: "Nhóm quyền",
    href: "/admin/setting/role/list",
    icon: FaUserGear,
  },
];

export default function GeneralSettingsPage() {
  return (
    <div className="min-h-screen bg-[#F5F6FA] p-6 md:p-8">
      <h1 className="text-[28px] md:text-[32px] font-bold text-[#202224] mb-7">
        Cài đặt chung
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SETTING_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="bg-white rounded-[14px] px-8 py-6 flex items-center justify-center gap-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-[70px] h-[70px] rounded-full bg-[#E6ECFF] flex items-center justify-center shrink-0">
                <Icon className="text-[26px] text-[#4880FF]" />
              </div>
              <span className="text-[18px] font-bold text-[#202224]">
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}