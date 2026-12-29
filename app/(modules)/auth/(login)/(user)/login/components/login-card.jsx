"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/miz/themes/react/field/field";
import { loginSchema } from "../validation/user-login-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconDeviceMobile, IconLock } from "@tabler/icons-react";
import { Checkbox } from "@/miz/themes/react/checkbox/checkbox";
import Link from "next/link";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { routes } from "@/lib/routes/routes";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth/client-session";
import { toast } from "@/miz/themes/react";

export default function LoginCard() {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phoneNumber: "",
      password: "",
      rememberMe: true,
    },
    mode: "onChange",
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  async function onSubmit(values) {
    console.log("values", values);
    const res = await signIn.phoneNumber(values);

    if (res?.data) {
      toast.add({
        title: "خوش آمدید!",
      });
      router.replace(routes.panels.user.dashboard);
      router.refresh();
    } else if (res?.error) {
      const { status } = res?.error;

      if (status === 401) {
        toast.add({
          title: "نام کاربری یا رمز عبور اشتباه می‌باشد.",
        });
      } else {
        toast.add({
          title: "مشکلی پیش آمده است.لطفا مجددا تلاش فرمایید.",
        });
      }
    } else {
      toast.add({
        title: "مشکلی پیش آمده است.لطفا مجددا تلاش فرمایید.",
      });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">ورور به حساب کاربری</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          برای ادامه، شماره موبایل و رمز عبور خود را وارد کنید.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="phoneNumber"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
                  type="number"
                  placeholder="شماره موبایل"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconDeviceMobile
                      size={35}
                      stroke={1.4}
                      className="secondary-text-color bl-style-solid border-color bw-1 pl-3"
                    />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
                  type="password"
                  placeholder="رمز عبور"
                  dir="ltr"
                  className="font-weight-regular txt-size-subtitle txt-align-end py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconLock
                      size={35}
                      strokeWidth={1.4}
                      className="text-color bl-style-solid border-color bw-1 pl-3"
                    />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="rememberMe"
          control={control}
          render={({ field, fieldState }) => (
            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
              <Checkbox
                id="rememberMe"
                disabled={isSubmitting}
                name={field.name}
                checked={field.value}
                onCheckedChange={field.onChange}
              />
              <FieldLabel htmlFor="rememberMe" className="secondary-text-color txt-size-small">
                من را به خاطر بسپار.
              </FieldLabel>
            </Field>
          )}
        />

        <SubmitButton loading={isSubmitting} className="txt-size-normal w-100 py-5">
          ورود
        </SubmitButton>

        <div className="d-flex justify-content-space-between">
          <div className="text-center">
            <span className="txt-size-normal text-color font-weight-medium">حساب کاربری ندارید؟</span>
            <div className="txt-size-normal secondary-color font-weight-medium">
              <Link href={routes.auth.user.signUp}>ثبت نام کنید</Link>
            </div>
          </div>
          <div className="text-center">
            <span className="txt-size-normal text-color font-weight-medium">رمز عبور خود را فراموش کرده اید؟</span>
            <div className="txt-size-normal secondary-color font-weight-medium">
              <Link href={routes.auth.user.forgotPassword}>فراموشی رمز عبور</Link>
            </div>
          </div>
        </div>
      </FieldGroup>
    </form>
  );
}
