"use client";

import Image from "next/image";
import LoginCard from "./components/login-card";
import { useState } from "react";
import { IconArrowLeft } from "@tabler/icons-react";
import "./style.scss";
import { useRouter } from "next/navigation";

export default function UserLogin() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);
  const [userData, setUserData] = useState({
    phoneNumber: "",
    password: "",
  });

  return (
    <div id="user-login" className="section bg-color p-0">
      <div className="d-grid grid-2 grid-md-1 container w-100">
        <div className="h-100vh block p-5">
          <div className="card bg-color radius-all-large d-flex flex-column align-items-center justify-content-center h-100 w-100 gap-4 overflow-hidden">
            <div className="d-flex flex-column align-items-center justify-content-center p-md-6 h-100 w-100 gap-5 p-12">
              <LoginCard userData={userData} />
            </div>
          </div>
        </div>
        <div className="block">
          <div
            className="return-link d-flex align-items-center primary-color position-absolute cursor-pointer gap-1"
            onClick={() => router.back()}
          >
            <span className="txt-size-normal primary-color user-select-none">بازگشت</span>
            <IconArrowLeft />
          </div>
          <Image
            className="h-100vh w-100 object-cover"
            src={isDark ? "/media/images/sarmayeh-dark.jpg" : "/media/images/sarmayeh.png"}
            alt="login"
            width={1200}
            height={800}
          />
        </div>
      </div>
    </div>
  );
}
