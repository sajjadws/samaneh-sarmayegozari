"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/miz/themes/react/field/field";
import { Button } from "@/miz/themes/react/button/button";
import { toast } from "@/miz/themes/react/toast/toast";
import { loginSchema } from "../actions/auth";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconDeviceMobile, IconLock } from "@tabler/icons-react";
import { Checkbox } from "@/miz/themes/react/checkbox/checkbox";
import Link from "next/link";

export default function LoginCard({ userData: { userName, passWord } }) {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phoneNumber: "",
      passWord,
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
  }

  return (
    <form
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">ورور به حساب کاربری</h1>
        <p className="txt-size-normal text-color font-weight-medium">
          برای ادامه، شماره موبایل و رمز عبور خود را وارد کنید.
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
                  placeholder="شماره موبایل"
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
        <Controller
          name="passWord"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="password"
                  placeholder="رمز عبور"
                  dir="ltr"
                  className="font-weight-regular txt-size-subtitle txt-align-end py-4"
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

        <Field orientation="horizontal">
          <Checkbox
            id="form-rhf-checkbox-responses"
            name={form.name}
            checked={form.value}
            onCheckedChange={form.onChange}
          />
          <FieldLabel htmlFor="form-rhf-checkbox-responses" className="secondary-text-color txt-size-small">
            من را به خاطر بسپار.
          </FieldLabel>
        </Field>
        <Button type="submit" className="txt-size-normal py-5">
          ورود
        </Button>
        <div className="text-center">
          <Link href="/auth/forgot-password" className="txt-size-subtitle secondary-color">
            رمز عبور خود را فراموش کرده اید؟
          </Link>
        </div>
        <div className="text-center">
          <span className="txt-size-normal text-color font-weight-medium">حساب کاربری ندارید؟</span>
          <Link href="" className="txt-size-normal secondary-color font-weight-medium">
            ثبت نام کنید.
          </Link>
        </div>
      </FieldGroup>
    </form>
  );
}
