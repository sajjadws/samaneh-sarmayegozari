"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { TeamMemberSchema } from "../validations/team-member-schema.js";
import { Input, Button, useComboboxAnchor } from "@/miz/themes/react";
import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxEmpty,
  ComboboxContent,
} from "@/miz/themes/react";

const list = [
  { id: "1", name: "علی رضایی" },
  { id: "2", name: "John Smith" },
  { id: "3", name: "محمد احمدی" },
  { id: "4", name: "Michael Johnson" },
  { id: "5", name: "زهرا کریمی" },
  // { id: "6", name: "David Wilson" },
  // { id: "7", name: "رضا محمدی" },
  // { id: "8", name: "Emma Brown" },
  // { id: "9", name: "سارا حسینی" },
  // { id: "10", name: "James Taylor" },
  // { id: "11", name: "مهدی مرادی" },
  // { id: "12", name: "Olivia Davis" },
  // { id: "13", name: "نگار موسوی" },
  // { id: "14", name: "Daniel Miller" },
  // { id: "15", name: "حسین کریمی" },
  // { id: "16", name: "Sophia Anderson" },
  // { id: "17", name: "فاطمه جعفری" },
  // { id: "18", name: "William Thomas" },
  // { id: "19", name: "امیر حسینی" },
  // { id: "20", name: "Isabella Moore" },
  // { id: "21", name: "مریم احمدی" },
  // { id: "22", name: "Benjamin Martin" },
  // { id: "23", name: "پارسا حیدری" },
  // { id: "24", name: "Charlotte Lee" },
  // { id: "25", name: "آرمان صادقی" },
  // { id: "26", name: "Henry White" },
  // { id: "27", name: "نیما سلیمانی" },
  // { id: "28", name: "Amelia Harris" },
  // { id: "29", name: "سعید اکبری" },
  // { id: "30", name: "Lucas Clark" },
  // { id: "31", name: "الهام نوری" },
  // { id: "32", name: "Mia Lewis" },
  // { id: "33", name: "محمدرضا کاظمی" },
  // { id: "34", name: "Alexander Walker" },
  // { id: "35", name: "نازنین رحیمی" },
  // { id: "36", name: "Ethan Hall" },
  // { id: "37", name: "پویا شریفی" },
  // { id: "38", name: "Ava Young" },
  // { id: "39", name: "حامد رستمی" },
  // { id: "40", name: "Noah Allen" },
  // { id: "41", name: "مهسا قاسمی" },
  // { id: "42", name: "Grace King" },
  // { id: "43", name: "کیان محمودی" },
  // { id: "44", name: "Jack Wright" },
  // { id: "45", name: "ریحانه امینی" },
  // { id: "46", name: "Liam Scott" },
  // { id: "47", name: "آیدا زمانی" },
  // { id: "48", name: "Ella Green" },
  // { id: "49", name: "سجاد عباسی" },
  // { id: "50", name: "Leo Baker" },
];

export default function FormTeame({ initialData, onSave, onCancel }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(TeamMemberSchema),

    defaultValues: {
      userName: initialData?.userName || "",
      post: initialData?.post || "",
      expertise: initialData?.expertise || "",
      descriptionResponsibility: initialData?.descriptionResponsibility || "",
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
              name="userName"
              control={control}
              render={({ field }) => (
                <Combobox items={list}>
                  <ComboboxInput placeholder="Select a framework" />
                  <ComboboxContent>
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList>
                      {(item) => (
                        <ComboboxItem key={item.id} value={item.name}>
                          {item.name}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              )}
            />

            {errors.userName && <small className="danger-regular-color">{errors.userName.message}</small>}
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
