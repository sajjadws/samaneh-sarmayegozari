import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/miz/themes/react/components/field/page";
import { Button } from "@/miz/themes/react/components/button/page";
import { toast } from "@/miz/themes/react/components/toast/page";
import { phoneNumberSchema } from "../actions/auth";
import { InputGroup , InputGroupInput , InputGroupAddon , InputGroupText} from "@/miz/themes/react/components/input-group/page";
import { IconDeviceMobile } from "@tabler/icons-react";
import Link from "next/link";

export default function PhoneNumber({ userData: { phoneNumber }, handleChangeStep }) {
	const form = useForm({
		resolver: zodResolver(phoneNumberSchema),
		defaultValues: {
			phoneNumber,
		},
		mode: "onChange",
	});

	async function onSubmit(values) {
		const res = await sendVerifyCode(values);

		if (res?.ok) {
			toast.add({
				title: res?.message,
			});
		}

		handleChangeStep(2, res?.data);
	}

	return (

    <form className="w-100 d-flex flex-column gap-8 txt-align-center" id="form-rhf-input" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="d-flex flex-column align-items-center justify-content-center gap-5">
        <h1 className="txt-size-big-title primary-color font-weight-semi-bold">ایجاد حساب کاربری</h1>
        <p className="txt-size-normal text-color font-weight-medium">برای شروع، شماره تلفن همراه خود را جهت ارسال کد تایید، وارد کنید.</p>
      </div>
        <FieldGroup className="d-flex flex-column gap-6">
            <Controller
              name="phoneNumber"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="d-flex flex-column gap-6">
                  <InputGroup {...field} aria-invalid={fieldState.invalid} >
                    <InputGroupInput type="tel" placeholder="09*********" dir="ltr" className="py-4 font-weight-regular txt-size-subtitle txt-align-end"/>
                    <InputGroupAddon>
                      <InputGroupText>
                        <IconDeviceMobile />
                      </InputGroupText>
                    </InputGroupAddon>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </InputGroup>
                </Field>
                )}
            />
            <Button type="submit" className="py-3 txt-size-normal">ارسال کد تایید</Button>
            <div className="d-flex align-items-center justify-content-center w-100 gap-2 txt-size-normal font-weight-bold">
              <p>قبلا حساب ساخته اید؟</p>
              <Link href="" className="secondary-color">ورود به حساب</Link>
            </div>
        </FieldGroup>
    </form>

	);
}
