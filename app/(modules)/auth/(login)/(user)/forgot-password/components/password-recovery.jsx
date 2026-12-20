"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { PasswordRecoverySchema } from "../validations/password-recovery-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconDeviceMobile } from "@tabler/icons-react";
import Link from "next/link";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";

export default function PasswordRecovery({ setStep }) {
  const form = useForm({
    resolver: zodResolver(PasswordRecoverySchema),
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
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">بازیابی رمز عبور</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          برای ادامه، شماره تلفن همراه خود را جهت ارسال کد تایید، وارد کنید.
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
                  type="text"
                  inputMode="numeric"
                  placeholder="09*********"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconDeviceMobile
                      size={35}
                      className="secondary-text-color bl-style-solid border-color bw-1 pl-3"
                    />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton title=" ارسال کد تایید" className="txt-size-normal py-5" />
      </FieldGroup>
    </form>
  );
}
