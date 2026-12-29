"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { toast } from "@/miz/themes/react/toast/toast";
import { adminLoginSchema } from "../validations/admin-login-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconLock, IconUser } from "@tabler/icons-react";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { signIn } from "@/lib/auth/client-session";
import { useRouter } from "next/navigation";
import { routes } from "@/lib/routes/routes";

export default function LoginCard() {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  async function onSubmit(values) {
    const res = await signIn.username(values);

    if (res?.data) {
      toast.add({
        title: "خوش آمدید!",
      });
      router.replace(routes.panels.admin.dashboard);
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
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">ورور به حساب کاربری</h1>
        <p className="txt-size-normal text-color font-weight-medium">
          برای ادامه، نام کاربری و رمز عبور خود را وارد کنید.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="username"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
                  type="text"
                  placeholder="نام کاربری"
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
                    <IconLock size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton loading={isSubmitting}>ورود</SubmitButton>
      </FieldGroup>
    </form>
  );
}
