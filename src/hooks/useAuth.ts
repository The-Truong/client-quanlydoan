import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [infoAccount, setInfoAccount] = useState<any>(null);
  const pathname = usePathname();
  const router = useRouter(); 

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/check`, {
      credentials: "include" //giữ và gửi được cookie
    })
    .then(res => res.json())
    .then(data => {
      if(data.code == "error"){
        setIsLogin(false);
        router.push(`/admin/account/login`);
      }
      if(data.code == "success"){
        setIsLogin(true);
        if(data.account){
          setInfoAccount(data.account);
        } 
      }
    })
    .catch((error) => {
      console.log("error: ", error);
    })
  },[pathname]);

  return {
    isLogin: isLogin,
    infoAccount: infoAccount
  };
}