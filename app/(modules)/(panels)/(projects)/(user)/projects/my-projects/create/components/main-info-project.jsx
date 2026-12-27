"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { mainInfoSchema } from "../validations/main-info-schema";

import { Separator, Field, FieldError, FieldGroup, FieldLabel, Input, Button, PersianDatePicker } from "@/miz/themes/react";
import { IconArrowLeft } from "@tabler/icons-react";
import { createProjectBasicInformation } from "../actions/create-project";

export default function MainInfoProject({ formData, updateField, setStep }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(mainInfoSchema),
    defaultValues: {
      title: formData?.title || "",
      description: formData?.description || "",
      startDate: formData?.startDate || "",
      endDate: formData?.endDate || "",
    },
    mode: "onChange",
  });

  const onSubmit = async (values) => {
    updateField(values);
    setStep(1);
    const res = await createProjectBasicInformation(values);
    console.log(res);
    if (res?.ok) {
      toast.add({
        title: res?.message,
      });
    }
  };

  const onError = (errors) => {
    console.log("Validation Errors:", errors);
  };

  return (
    <div className="bg-card-color radius-all-normal shadow-light px-6 py-6">
      <div className="d-flex flex-column gap-5">
        <h2 className="txt-size-title font-weight-bold">اطلاعات اصلی طرح</h2>

        <p className="txt-size-normal text-color font-weight-medium mb-2">
          اطلاعات کلی طرح سرمایه گذاری خود را وارد کنید.
        </p>

        <Separator />
      </div>

      <form className="d-flex flex-column gap-6 py-4" onSubmit={handleSubmit(onSubmit, onError)}>
        <Controller
          name="title"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">عنوان طرح</FieldLabel>

                <Input {...field} type="text" placeholder="عنوان طرح را وارد کنید" />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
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
                <FieldLabel className="txt-size-title text-color">توضیحات کامل</FieldLabel>

                <textarea
                  {...field}
                  placeholder="توضیحات طرح را وارد کنید"
                  rows={5}
                  className="height-description radius-all-small"
                />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        />

        {/* <Controller
          name="duration"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">مدت زمان اجرای طرح (ماه)</FieldLabel>

                <Input {...field} type="number" min="1" max="600" placeholder="مثلاً 18" />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        /> */}
        <div className="d-flex flex-column gap-1">
          <div className="d-flex gap-3">
          <Field className="d-flex flex-column gap-1">
            <FieldLabel>تاریخ شروع</FieldLabel>

            <Controller
              name="startDate"
              control={control}
              render={({ field }) => <PersianDatePicker value={field.value} onChange={field.onChange} />}
            />

            {errors.startDate && <FieldError className="danger-regular-color">{errors.startDate.message}</FieldError>}
          </Field>

          <Field className="d-flex flex-column gap-1">
            <FieldLabel>تاریخ پایان</FieldLabel>

            <Controller
              name="endDate"
              control={control}
              render={({ field }) => <PersianDatePicker value={field.value} onChange={field.onChange} />}
            />

            {errors.endDate && <FieldError className="danger-regular-color">{errors.endDate.message}</FieldError>}
          </Field>
        </div>
        <p className="text-color">test</p>
        </div>

        <div className="d-flex justify-content-end">
          <Button type="submit">
            مرحله بعد
            <IconArrowLeft />
          </Button>
        </div>
      </form>
    </div>
  );
}
