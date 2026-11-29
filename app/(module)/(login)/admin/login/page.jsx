"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import PhoneNumber from "./components/phone-number";
import VerifyCode from "./components/verify-code";
import Succeed from "./components/succeed";
import { useState } from "react";


export default function LoginUserPage() {
	const [userData, setUserData] = useState({
		phoneNumber: "",
		code: "",
	});

	const phoneNumberSchema = z.object({
		phoneNumber: z.string().trim().startsWith("+989", "شماره تماس صحیح نمیباشد و باید با +998 شروع شود.").min(13, "شماره تماس باید 13 رقم باشد").max(13, "شماره تماس باید 13 رقم باشد"),
	});

	const [step, setStep] = useState(1);

	const handleChangeStep = (step = 1, values = {}) => {
		setUserData((prev) => ({ ...prev, ...values }));
		setStep(step);
	};

	const form = useForm({
		resolver: zodResolver(phoneNumberSchema),
		defaultValues: {
			phoneNumber: "+989111111111",
		},
		mode: "onChange",
	});

  function test(){
    if (step === 1){
      return <PhoneNumber userData={userData} handleChangeStep={handleChangeStep} />;
    }
    else if (step === 2){
      return <VerifyCode userData={userData} handleChangeStep={handleChangeStep} />;
    }
    else if (step === 3){
      return <Succeed  />;
    }
  }

	return (
		<section id="sign-in" className="section bg-color p-0">
			<div className="container d-grid grid-2 w-100 grid-md-1">
				<div className="block p-5 h-100">
					<div className="card w-100 h-100 bg-color radius-all-large overflow-hidden d-flex flex-column align-items-center justify-content-center gap-4">
						
						<div className="d-flex flex-column align-items-center justify-content-center gap-5 p-5 w-100">
							{/* <p className="txt-size-normal mb-1 primary-color">برای ادامه فرآیند سرمایه گذاری، اطلاعات هویتی خود را وارد کنید.</p>
                            <p className="txt-size-normal primary-color">برای ادامه فرآیند سرمایه گذاری، اطلاعات هویتی خود را وارد کنید.</p> */}
							{/* <form className="w-100" id="form-rhf-input" onSubmit={form.handleSubmit(onSubmit)}>
								<FieldGroup>
									<Controller
										name="phoneNumber"
										control={form.control}
										render={({ field, fieldState }) => (
											<Field data-invalid={fieldState.invalid}>
												<FieldLabel htmlFor="form-rhf-input-phoneNumber">شماره تماس</FieldLabel>
												<Input {...field} id="form-rhf-input-phoneNumber" type="text" maxLength={13} aria-invalid={fieldState.invalid} placeholder="شماره تماس" dir="ltr" />
												{fieldState.invalid && <FieldError errors={[fieldState.error]} />}
											</Field>
										)}
									/>
									<Button type="submit">test</Button>
								</FieldGroup>
							</form> */}
							{/* {step === 1 ? <PhoneNumber userData={userData} handleChangeStep={handleChangeStep} /> : <VerifyCode userData={userData} handleChangeStep={handleChangeStep} />} */}
              {
                test()
              }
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

