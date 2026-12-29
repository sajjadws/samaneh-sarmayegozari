"use client";

import { useRouter } from "next/navigation.js";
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
import { IconUser, IconUserCircle, IconListCheck, IconLock } from "@tabler/icons-react";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button.jsx";
import { completeInformation } from "../actions/sign-up.js";
import { routes } from "@/lib/routes/routes.js";

export default function CompleteInformation({ defaultValues }) {
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(CompleteInfoSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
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
    const res = await completeInformation(values);

    if (res?.ok) {
      router.replace(routes.panels.user.dashboard);
      router.refresh();
    }

    toast.add({
      title: res?.message,
    });
  }

  return (
    <form
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">تکمیل اطلاعات حساب</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          اطلاعات خود را برای ساخت حساب کاربری وارد کنید.
        </p>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          شماره تماس شما <span className="primary-color">{defaultValues?.phoneNumber}</span> می‌باشد.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="firstName"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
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
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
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
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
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

        <SubmitButton loading={isSubmitting} className="txt-size-normal py-5">
          ایجاد حساب
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
