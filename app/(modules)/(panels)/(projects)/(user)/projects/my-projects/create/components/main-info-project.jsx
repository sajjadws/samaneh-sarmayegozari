"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { mainInfoSchema } from "../validations/main-info-schema";
import { jalaaliMonthLength, toGregorian } from "jalaali-js";
import {
  Separator,
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  Input,
  Button,
  PersianDatePicker,
  toast,
} from "@/miz/themes/react";
import { IconArrowLeft } from "@tabler/icons-react";
import { createProjectBasicInformation } from "../actions/create-project";

const normalizeDate = (value) => {
  if (!value || typeof value !== "string") return [];

  return value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .split(/[-/]/)
    .map(Number);
};

const getDuration = (startDate, endDate) => {
  if (!startDate || !endDate) return "";

  const [sy, sm, sd] = normalizeDate(startDate);
  const [ey, em, ed] = normalizeDate(endDate);

  if (
    ![sy, sm, sd, ey, em, ed].every(Number.isFinite) ||
    sm < 1 ||
    sm > 12 ||
    em < 1 ||
    em > 12 ||
    sd < 1 ||
    sd > jalaaliMonthLength(sy, sm) ||
    ed < 1 ||
    ed > jalaaliMonthLength(ey, em)
  ) {
    return "";
  }

  const startValue = sy * 10000 + sm * 100 + sd;
  const endValue = ey * 10000 + em * 100 + ed;

  if (endValue <= startValue) return "";

  let years = ey - sy;
  let months = em - sm;
  let days = ed - sd;

  if (days < 0) {
    months--;

    const previousMonth = em === 1 ? 12 : em - 1;
    const previousYear = em === 1 ? ey - 1 : ey;

    days += jalaaliMonthLength(previousYear, previousMonth);
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return (
    [years > 0 && `${years} سال`, months > 0 && `${months} ماه`, days > 0 && `${days} روز`]
      .filter(Boolean)
      .join(" و ") || "کمتر از یک روز"
  );
};

export default function MainInfoProject({ setProjectId, projectId, formData, updateField, setStep }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(mainInfoSchema),
    defaultValues: {
      title: formData?.title || "123",
      description: formData?.description || "1234567890",
      startDate: formData?.startDate || "1405/10/06",
      endDate: formData?.endDate || "1405/10/07",
    },
    mode: "onChange",
  });

  const onSubmit = async (values) => {
    const res = await createProjectBasicInformation(values, projectId);

    if (!res?.ok) {
      toast.add({
        title: res?.message || "خطا در ثبت اطلاعات",
      });
      return;
    }

    setProjectId(res.data.id);
    updateField(values);
    setStep(1);

    toast.add({
      title: res.message,
    });
  };

  const onError = (errors) => {
    console.log("Validation Errors:", errors);
  };

  const [startDate, endDate] = useWatch({
    control,
    name: ["startDate", "endDate"],
  });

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
        <div className="d-flex flex-column gap-3">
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
          <p className="text-color txt-size-normal">
            مدت زمان اجرای طرح: {getDuration(startDate, endDate) || "تعیین نشده"}
          </p>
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
