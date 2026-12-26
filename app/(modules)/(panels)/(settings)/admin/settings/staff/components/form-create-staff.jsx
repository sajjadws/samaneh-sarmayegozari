"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { toast } from "@/miz/themes/react/toast/toast";
import { StaffSchema } from "../validations/staff-schema.js";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button.jsx";
import { Button, FieldLabel, Input } from "@/miz/themes/react";
import { Select, SelectSeparator, SelectItem, SelectContent, SelectValue, SelectTrigger } from "@/miz/themes/react";

export default function FormCreateStaff() {
  const form = useForm({
    resolver: zodResolver(StaffSchema),
    defaultValues: {
      fullName: "",
      username: "",
      phoneNumber: "",
      password: "",
      role: "",
    },
    mode: "onChange",
  });

  const roles = [
    { value: "operator", label: "اپراتور" },
    { value: "supervisor", label: "ناظر" },
    { value: "user", label: "کاربر" },
  ];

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
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="fullName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <FieldLabel>نام و نام خانوادگی</FieldLabel>
              <Input {...field} id="form-fullname" type="text" className="font-weight-regular txt-size-subtitle py-4" />
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="phoneNumber"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <FieldLabel>شماره موبایل</FieldLabel>
              <Input
                {...field}
                id="form-phonenumber"
                type="text"
                className="font-weight-regular txt-size-subtitle py-4"
              />
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <FieldLabel>نام کاربری (ایمیل)</FieldLabel>
              <Input {...field} id="form-email" type="text" className="font-weight-regular txt-size-subtitle py-4" />
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <FieldLabel htmlFor="form-password">رمز عبور</FieldLabel>
              <Input
                {...field}
                id="form-password"
                type="password"
                className="font-weight-regular txt-size-subtitle py-4"
              />
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="role"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <FieldLabel>انتخاب نقش</FieldLabel>

              <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="form-rhf-select-role" className="select h-100 w-100">
                  <SelectValue placeholder="انتخاب نقش" />
                </SelectTrigger>

                <SelectContent position="item-aligned">
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="d-flex justify-content-end gap-3">
          <Button variant="outline">انصراف</Button>
          <SubmitButton title="ایجاد حساب" className="txt-size-normal py-5" />
        </div>
      </FieldGroup>
    </form>
  );
}
