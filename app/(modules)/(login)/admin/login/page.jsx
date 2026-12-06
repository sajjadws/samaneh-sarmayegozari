"use client";

import LoginCard from "./components/login-card";
import { useState } from "react";
import "./_style.scss";
import DeleteConfirmModal from "@/miz/themes/react/delete-modal/delete-modal";
import Modal from "@/miz/themes/react/modal/modal";

export default function LoginAdminPage() {
  const [userData, setUserData] = useState({
    userName: "",
    passWord: "",
  });

  return (
    <section id="sign-in" className="section bg-color p-0">
      <div className="d-grid grid-2 grid-md-1 container w-100">
        <div className="h-100vh block p-5">
          <div className="card bg-color radius-all-large d-flex flex-column align-items-center justify-content-center h-100 w-100 gap-4 overflow-hidden">
            <div className="d-flex flex-column align-items-center justify-content-center h-100 w-100 gap-5 p-12">
              <LoginCard userData={userData} />
            </div>
          </div>
        </div>
        <div className="block">
          <img className="h-100vh w-100 object-cover" src="/images/sarmayeh.png" alt="" />
        </div>
      </div>
    </section>
  );
}
