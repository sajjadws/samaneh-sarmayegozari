"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { NewPasswordSchema } from "../validations/new-password-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconLock } from "@tabler/icons-react";
import Link from "next/link";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";

export default function NewPassword({ setStep }) {
  const form = useForm({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: {
      password: "",
      newpassword: "",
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
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">رمز عبور جدید</h1>
        <p className="txt-size-normal text-color font-weight-medium">رمز عبور جدید خود را وارد کنید.</p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="password"
                  placeholder="رمز عبور جدید"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconLock size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="newpassword"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="password"
                  placeholder="تکرار رمز عبور"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconLock size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton
          title=" تایید"
          onClick={() => {
            setStep(3);
          }}
          className="txt-size-normal py-5"
        />
      </FieldGroup>
    </form>
  );
}
