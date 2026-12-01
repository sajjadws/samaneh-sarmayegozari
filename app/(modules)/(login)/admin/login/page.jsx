"use client";

import LoginCard from "./components/login-card";
import { useState } from "react";
import "./_style.scss";

export default function LoginAdminPage() {
	const [userData, setUserData] = useState({
		userName: "",
		passWord: "",
	});

	return (
		<section id="sign-in" className="section bg-color p-0">
			<div className="container d-grid grid-2 w-100 grid-md-1">
				<div className="block p-5 h-100vh">
					<div className="card w-100 h-100 bg-color radius-all-large overflow-hidden d-flex flex-column align-items-center justify-content-center gap-4">
						<div className="d-flex flex-column align-items-center justify-content-center gap-5 p-12 w-100 h-100">
              <LoginCard userData={userData}/>
						</div>
					</div>
				</div>
				<div className="block">
					<img className="w-100 h-100vh object-cover" src="/images/sarmayeh.png" alt="" />
				</div>
			</div>
		</section>
	);
}

