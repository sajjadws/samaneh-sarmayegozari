"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { SignupSchema } from "../validations/signup-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconDeviceMobile } from "@tabler/icons-react";
import Link from "next/link";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { routes } from "@/lib/routes/routes";

export default function SignUpCard({ setStep }) {
  const form = useForm({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      phoneNumber: "",
    },
    mode: "onChange",
  });

  const onSubmit = (data) => {
    console.log(data);
    setStep(1);
  };

  return (
    <form
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">ایجاد حساب کاربری</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          برای شروع، شماره تلفن همراه خود را جهت ارسال کد تایید، وارد کنید.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="phoneNumber"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="number"
                  placeholder="09*********"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconDeviceMobile size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton
          title=" ارسال کد تایید"
          onClick={() => {
            setStep(1);
          }}
          className="txt-size-normal py-5"
        />
        <div className="text-center">
          <span className="txt-size-normal text-color font-weight-medium">حساب کاربری ندارید؟</span>
          <Link href={routes.auth.user.login} className="txt-size-normal secondary-color font-weight-medium">
            ورود به حساب
          </Link>
        </div>
      </FieldGroup>
    </form>
  );
}
