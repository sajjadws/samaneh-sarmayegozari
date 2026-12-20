"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { toast } from "@/miz/themes/react/toast/toast";
import { CompleteInfoSchema } from "../validations/complete-info-schema.js";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconUser, IconUserCircle, IconListCheck, IconDeviceMobile, IconLock } from "@tabler/icons-react";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button.jsx";
import { routes } from "@/lib/routes/routes.js";
import Link from "next/link.js";

export default function CompleteInformation() {
  const form = useForm({
    resolver: zodResolver(CompleteInfoSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
      phoneNumber: "",
      password: "",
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
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">تکمیل اطلاعات حساب</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          اطلاعات خود را برای ساخت حساب کاربری وارد کنید.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="firstName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="text"
                  placeholder="نام"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconUser size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="lastName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="text"
                  placeholder="نام خانوادگی"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconUserCircle size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="nationalCode"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="number"
                  placeholder="کد ملی"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconListCheck size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="phoneNumber"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="number"
                  placeholder="شماره تلفن همراه"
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
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  type="password"
                  placeholder="رمز عبور"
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
        <Link href={routes.auth.user.login}>
          <SubmitButton title="ایجاد حساب" className="txt-size-normal py-5" />
        </Link>
      </FieldGroup>
    </form>
  );
}
