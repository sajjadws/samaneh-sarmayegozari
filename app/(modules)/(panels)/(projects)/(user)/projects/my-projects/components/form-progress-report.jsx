"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Textarea,
  Button,
  toast,
} from "@/miz/themes/react";

import { reportProjectSchema } from "../validations/report-project-schema";
import { createProjectProgressReport } from "../actions/create-project-progress-report";

export default function FormProgressReport({ projectId, onCancel, onSuccess }) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(reportProjectSchema),
    defaultValues: {
      title: "",
      description: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (values) => {
    const res = await createProjectProgressReport({
      ...values,
      projectId,
    });

    if (!res?.ok) {
      toast.add({
        title: res?.message || "خطا در ثبت گزارش",
      });

      return;
    }

    toast.add({
      title: res.message || "گزارش با موفقیت ثبت شد.",
    });

    onSuccess?.();
  };

  const onError = (errors) => {
    console.log("Validation Errors:", errors);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onError)}
      className="d-flex flex-column gap-4"
    >
      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <FieldGroup>
            <Field className="d-flex flex-column gap-2">
              <FieldLabel className="txt-size-title text-color">
                عنوان گزارش
              </FieldLabel>

              <Input
                {...field}
                type="text"
                placeholder="عنوان گزارش را وارد کنید"
              />

              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          </FieldGroup>
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field, fieldState }) => (
          <FieldGroup>
            <Field className="d-flex flex-column gap-2">
              <FieldLabel className="txt-size-title text-color">
                توضیحات گزارش
              </FieldLabel>

              <Textarea
                {...field}
                placeholder="توضیحات گزارش را وارد کنید"
                rows={5}
              />

              {fieldState.error && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          </FieldGroup>
        )}
      />

      <div className="d-flex justify-content-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          انصراف
        </Button>

        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "در حال ثبت..." : "ثبت گزارش"}
        </Button>
      </div>
    </form>
  );
}