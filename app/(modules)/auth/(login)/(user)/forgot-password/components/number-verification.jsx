"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { VerificationSchema } from "../validations/verification-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconCircleCheck } from "@tabler/icons-react";
import Link from "next/link";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";

export default function NumberVerification({ setStep }) {
  const form = useForm({
    resolver: zodResolver(VerificationSchema),
    defaultValues: {
      code: "",
    },
    mode: "onChange",
  });

  const onSubmit = (data) => {
    console.log(data);
    setStep(2);
  };

  return (
    <form
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">تایید شماره همراه</h1>
        <p className="txt-size-normal text-color font-weight-medium secondary-text-color">
          کد تایید به شماره 09123456789 ارسال شد.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="code"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="text"
                  inputMode="numeric"
                  placeholder="کد تایید"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconCircleCheck size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton title="تایید" className="txt-size-normal py-5" />
        <div className="d-flex justify-content-center align-items-center gap-1">
          <span className="secondary-text-color txt-size-subtitle">ارسال دوباره کد تا</span>
          <span className="txt-size-normal text-color">۰۱:۵۶</span>
        </div>
        <div className="d-flex align-items-center justify-content-center gap-1 text-center">
          <span className="txt-size-normal text-color font-weight-medium">کدی دریافت نکرده اید؟</span>
          <Link href="" className="txt-size-normal secondary-color font-weight-medium">
            دریافت مجدد کد
          </Link>
        </div>
      </FieldGroup>
    </form>
  );
}
