"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { TeamMemberSchema } from "../validations/team-member-schema.js";
import { Input, Button } from "@/miz/themes/react";
import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxEmpty,
  ComboboxContent,
} from "@/miz/themes/react";

export default function FormTeame({ initialData, onSave, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(TeamMemberSchema),

    defaultValues: {
      userId: initialData?.userId || "",
      position: initialData?.position || "",
      expertise: initialData?.expertise || "",
      description: initialData?.description || "",
    },

    mode: "onChange",
  });

  const onSubmit = async (values) => {
    try {
      await onSave?.(values);
    } catch (error) {
      console.error("خطا در ذخیره عضو تیم:", error);
    }
  };

  return (
    <div className="scroll-form overflow-hidden">
      <div className="bg-color radius-all-normal form-phase d-flex flex-column gap-5">
        <form id="form-team" onSubmit={handleSubmit(onSubmit)} className="d-flex flex-column gap-6">
          <div className="d-flex flex-column gap-1">
            <label>نام و نام خانوادگی</label>

            <Controller
              name="userId"
              control={control}
              render={({ field }) => (
                <Combobox value={field.value} onValueChange={field.onChange} className="bg-card-color">
                  <ComboboxInput placeholder="نام کاربر را انتخاب کنید..." showTrigger showClear />

                  <ComboboxContent>
                    <ComboboxEmpty>کاربری پیدا نشد.</ComboboxEmpty>

                    <ComboboxList>
                      <ComboboxItem value="علی رضایی">علی رضایی</ComboboxItem>

                      <ComboboxItem value="محمد احمدی">محمد احمدی</ComboboxItem>

                      <ComboboxItem value="رضا محمدی">رضا محمدی</ComboboxItem>
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              )}
            />

            {errors.userId && <small className="danger-regular-color">{errors.userId.message}</small>}
          </div>

          <div className="d-flex gap-6">
            <div className="d-flex flex-column w-50 gap-1">
              <label>سمت</label>

              <Input {...register("position")} placeholder="مثلاً مدیر پروژه" />

              {errors.position && <small className="danger-regular-color">{errors.position.message}</small>}
            </div>

            <div className="d-flex flex-column w-50 gap-1">
              <label>تخصص</label>

              <Input {...register("expertise")} placeholder="مثلاً برنامه‌نویسی" />

              {errors.expertise && <small className="danger-regular-color">{errors.expertise.message}</small>}
            </div>
          </div>

          <div className="d-flex flex-column gap-1">
            <label>شرح مسئولیت</label>

            <textarea
              {...register("description")}
              placeholder="شرح مسئولیت عضو تیم را وارد کنید..."
              rows={4}
              className="w-100"
            />

            {errors.description && <small className="danger-regular-color">{errors.description.message}</small>}
          </div>

          <div className="d-flex justify-content-end gap-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "در حال ثبت..." : initialData ? "ویرایش" : "افزودن"}
            </Button>

            <Button type="button" variant="outline" onClick={onCancel}>
              انصراف
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
