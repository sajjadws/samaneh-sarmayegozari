"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useWatch } from "react-hook-form";
import { mainInfoSchema } from "../validations/main-info-schema";
import { toJalaali } from "jalaali-js";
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
import { useEffect, useState } from "react";
import { createProjectBasicInformation, getProjectBasicInformation } from "../actions/create-project";
import { getDuration } from "@/lib/helpers/get-duration";

export default function MainInfoProject({ setProjectId, projectId, formData, updateField, setStep }) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(mainInfoSchema),
    defaultValues: {
      title: formData?.title || "",
      description: formData?.description || "",

      activityArea: formData?.activityArea || "",
      productOrService: formData?.productOrService || "",
      technicalDescription: formData?.technicalDescription || "",
      implementationLocation: formData?.implementationLocation || "",
      implementationMethod: formData?.implementationMethod || "",

      startDate: formData?.startDate || "",
      endDate: formData?.endDate || "",
    },
    mode: "onChange",
  });

  const [isLoading, setIsLoading] = useState(false);

  const formatDateForPicker = (value) => {
    if (!value) return "";

    // اگر تاریخ از قبل شمسی باشد
    if (typeof value === "string") {
      const match = value.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);

      if (match && Number(match[1]) < 1700) {
        const [, year, month, day] = match;

        return `${year}/${month.padStart(2, "0")}/${day.padStart(2, "0")}`;
      }
    }

    const date = value instanceof Date ? value : new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    const { jy, jm, jd } = toJalaali(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());

    return `${jy}/${String(jm).padStart(2, "0")}/${String(jd).padStart(2, "0")}`;
  };

  const giveData = async () => {
    setIsLoading(true);

    try {
      const res = await getProjectBasicInformation(projectId);

      if (res?.ok) {
        const data = {
          ...res.data,
          startDate: formatDateForPicker(res.data.startDate),
          endDate: formatDateForPicker(res.data.endDate),
        };

        reset(data);

        updateField(data);
      } else {
        toast.add({
          title: res?.message || "خطا در دریافت اطلاعات پروژه",
        });
      }
    } catch (error) {
      console.error("خطا در دریافت اطلاعات پروژه:", error);

      toast.add({
        title: "خطا در دریافت اطلاعات پروژه",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      giveData();
    }
  }, [projectId]);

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

        {/* حوزه فعالیت */}
        <Controller
          name="activityArea"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">حوزه فعالیت</FieldLabel>

                <Input {...field} type="text" placeholder="مثلاً مسکن" />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        />

        {/* محصول / خدمت */}
        <Controller
          name="productOrService"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">محصول / خدمت</FieldLabel>

                <Input {...field} type="text" placeholder="محصول یا خدمت ارائه‌شده را وارد کنید" />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        />

        {/* شرح فنی */}
        <Controller
          name="technicalDescription"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">شرح فنی</FieldLabel>

                <textarea
                  {...field}
                  placeholder="شرح فنی و جزئیات اجرای طرح را وارد کنید"
                  rows={5}
                  className="height-description radius-all-small"
                />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        />

        {/* محل اجرای طرح */}
        <Controller
          name="implementationLocation"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">محل اجرای طرح</FieldLabel>

                <Input {...field} type="text" placeholder="مثلاً تهران / ایران" />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        />

        {/* روش اجرا */}
        <Controller
          name="implementationMethod"
          control={control}
          render={({ field, fieldState }) => (
            <FieldGroup>
              <Field className="d-flex flex-column gap-2">
                <FieldLabel className="txt-size-title text-color">روش اجرا</FieldLabel>

                <Input {...field} type="text" placeholder="مثلاً ساخت و فروش" />

                {fieldState.error && <FieldError errors={[fieldState.error]} />}
              </Field>
            </FieldGroup>
          )}
        />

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

        <div className="d-flex justify-content-end">
          <Button type="submit" disabled={isLoading || isSubmitting}>
            {isLoading ? "در حال دریافت اطلاعات..." : "مرحله بعد"}
            {!isLoading && <IconArrowLeft />}
          </Button>
        </div>
      </form>
    </div>
  );
}
