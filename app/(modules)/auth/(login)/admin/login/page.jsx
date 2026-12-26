import Image from "next/image";
import LoginCard from "./components/login-card";
import { adminLogin } from "./actions/admin-login";
import "./_style.scss";

export default async function LoginAdminPage() {
  await adminLogin();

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
          <Image className="h-100vh w-100 object-cover" width={360} height={360} src="/images/sarmayeh.png" alt="" />
        </div>
      </div>
    </section>
  );
}
