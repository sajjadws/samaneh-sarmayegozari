import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/miz/themes/react/components/field/page";
import { toast } from "@/miz/themes/react/components/toast/page";
import { verifyCodeSchema } from "../actions/auth";
import { useRouter } from "next/navigation";
import { InputGroup , InputGroupInput , InputGroupAddon , InputGroupText} from "@/miz/themes/react/components/input-group/page";
import { CheckCircleIcon } from "lucide-react";

export default function VerifyCode({ userData, handleChangeStep }) {
	const {
		handleSubmit,
		control,
		formState: { isSubmitting },
	} = useForm({
		resolver: zodResolver(verifyCodeSchema),
		defaultValues: {
			code: "",
		},
	});
	const router = useRouter();

    async function onSubmit(values) {
      const res = await succeed(values);
  
      if (res?.ok) {
        toast.add({
          title: res?.message,
        });
      }
  
      handleChangeStep(3, res?.data);
    }

	return (

    <form className="w-100 d-flex flex-column gap-8" id="form-rhf-input" onSubmit={handleSubmit(onSubmit)}>
      <div className="d-flex flex-column align-items-center justify-content-center gap-5">
        <h1 className="txt-size-big-title primary-color font-weight-semi-bold">تایید شماره همراه</h1>
        <p className="txt-size-normal text-color font-weight-medium">کد تایید به شماره {} ارسال شد.</p>
      </div>
      <FieldGroup className="d-flex flex-column gap-4">
        <Controller
          name="code"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <InputGroup  {...field} aria-invalid={fieldState.invalid}>
                <InputGroupInput type="number" placeholder="کد تأیید" className="py-3 font-weight-regular txt-size-subtitle"/>
                <InputGroupAddon>
                  <InputGroupText>
                    <CheckCircleIcon />
                  </InputGroupText>
                </InputGroupAddon>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </InputGroup>
            </Field>
          )}
        />
        <SubmitButton title={"تایید"} disabled={isSubmitting} loading={isSubmitting} form="form-rhf-input" className="py-3" />
        {/* <SubmitButton
          title={"بازگشت و ویرایش شماره تماس"}
          disabled={isSubmitting}
          loading={isSubmitting}
          form="form-rhf-input"
          type="button"
          variant="outline"
          onClick={() => {
            handleChangeStep(1);
          }}
        /> */}
        <div className="d-flex align-items-center justify-content-center w-100 gap-2 txt-size-normal font-weight-bold">
          <p>کدی دریافت نکردید؟</p>
          <p className="secondary-color">دریافت مجدد کد</p>
        </div>
      </FieldGroup>
    </form>

	);
}
