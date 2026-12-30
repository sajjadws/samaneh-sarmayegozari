"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { phaseSchema } from "../validations/phase-chema";
import { Field, FieldError, FieldGroup, FieldLabel, Input, Button } from "@/miz/themes/react";
import { PersianDatePicker } from "@/miz/themes/react";

const toEnglishDigits = (value) =>
  String(value).replace(/[۰-۹٠-٩]/g, (digit) => {
    const index = "۰۱۲۳۴۵۶۷۸۹".indexOf(digit);
    return String(index === -1 ? "٠١٢٣٤٥٦٧٨٩".indexOf(digit) : index);
  });

const formatNumber = (value) => {
  if (value === "" || value == null) return "";

  return toEnglishDigits(value)
    .replace(/,/g, "")
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const removeFormatting = (value) => toEnglishDigits(value).replace(/,/g, "");

export default function FormPhase({ initialData, onSave, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(phaseSchema),

    mode: "onChange",

    defaultValues: {
      title: initialData?.title ?? "",
      description: initialData?.description ?? "",
      startDate: initialData?.startDate ?? "",
      endDate: initialData?.endDate ?? "",
      targetAmount: initialData?.targetAmount ?? "",
      projectedRevenue: initialData?.projectedRevenue ?? "",
      projectedProfit: initialData?.projectedProfit ?? "",
    },
  });

  const onSubmit = async (values) => {
    try {
      await onSave?.(values);
    } catch (error) {
      console.error("خطا در ذخیره فاز:", error);
    }
  };

  return (
    <div className="scroll-form overflow-hidden">
      <div className="bg-color radius-all-normal form-phase d-flex flex-column gap-5">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="d-flex flex-column gap-5">
            <Field className="d-flex flex-column gap-1">
              <FieldLabel>عنوان فاز</FieldLabel>
              <Input {...register("title")} />
              {errors.title && <FieldError className="danger-regular-color">{errors.title.message}</FieldError>}
            </Field>

            <Field className="d-flex flex-column gap-1">
              <FieldLabel>توضیحات</FieldLabel>
              <textarea {...register("description")} rows={4} className="w-100" />
              {errors.description && (
                <FieldError className="danger-regular-color">{errors.description.message}</FieldError>
              )}
            </Field>

            <div className="d-flex gap-3">
              <Field className="d-flex flex-column gap-1">
                <FieldLabel>تاریخ شروع</FieldLabel>

                <Controller
                  name="startDate"
                  control={control}
                  render={({ field }) => <PersianDatePicker value={field.value} onChange={field.onChange} />}
                />

                {errors.startDate && (
                  <FieldError className="danger-regular-color">{errors.startDate.message}</FieldError>
                )}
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

            <Field className="d-flex flex-column gap-1">
              <FieldLabel>مبلغ هدف (تومان)</FieldLabel>

              <Controller
                name="targetAmount"
                control={control}
                render={({ field }) => (
                  <Input
                    type="text"
                    value={formatNumber(field.value)}
                    onChange={(e) => {
                      const value = removeFormatting(e.target.value);
                      field.onChange(value);
                    }}
                  />
                )}
              />

              {errors.targetAmount && (
                <FieldError className="danger-regular-color">{errors.targetAmount.message}</FieldError>
              )}
            </Field>

            <Field className="d-flex flex-column gap-1">
              <FieldLabel>درآمد پیش‌بینی شده (تومان)</FieldLabel>

              <Controller
                name="projectedRevenue"
                control={control}
                render={({ field }) => (
                  <Input
                    type="text"
                    value={formatNumber(field.value)}
                    onChange={(e) => {
                      const value = removeFormatting(e.target.value);
                      field.onChange(value);
                    }}
                  />
                )}
              />

              {errors.projectedRevenue && (
                <FieldError className="danger-regular-color">{errors.projectedRevenue.message}</FieldError>
              )}
            </Field>

            <Field className="d-flex flex-column gap-1">
              <FieldLabel>سود پیش‌بینی شده (تومان)</FieldLabel>

              <Controller
                name="projectedProfit"
                control={control}
                render={({ field }) => (
                  <Input
                    type="text"
                    inputMode="numeric"
                    value={formatNumber(field.value)}
                    onChange={(e) => {
                      const value = removeFormatting(e.target.value);
                      field.onChange(value);
                    }}
                  />
                )}
              />

              {errors.projectedProfit && (
                <FieldError className="danger-regular-color">{errors.projectedProfit.message}</FieldError>
              )}
            </Field>

            <div className="d-flex justify-content-end gap-3">
              <Button type="submit" disabled={isSubmitting}>
                {initialData ? "ویرایش " : "تایید"}
              </Button>

              <Button type="button" onClick={onCancel} disabled={isSubmitting}>
                انصراف
              </Button>
            </div>
          </FieldGroup>
        </form>
      </div>
    </div>
  );
}
