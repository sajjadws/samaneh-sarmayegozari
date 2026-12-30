"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { TeamMemberSchema } from "../validations/team-member-schema.js";
import { Input, Button, toast } from "@/miz/themes/react";
import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxEmpty,
  ComboboxContent,
} from "@/miz/themes/react";
import { getUsersTeam } from "../actions/crud.js";
import { useRef, useState } from "react";

export default function FormTeame({ initialData, onSave, onCancel, projectId }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(TeamMemberSchema),

    defaultValues: {
      userId: initialData?.userId || "",
      post: initialData?.post || "",
      expertise: initialData?.expertise || "",
      descriptionResponsibility: initialData?.descriptionResponsibility || "",
    },

    mode: "onChange",
  });
  const [users, setUsers] = useState([]);
  const [inputValue, setInputValue] = useState(initialData?.user?.name || "");
  const [selectedUser, setSelectedUser] = useState(initialData?.user || null);

  const timerRef = useRef(null);

  const handleSearch = (search) => {
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      const res = await getUsersTeam(search);

      if (res?.ok) {
        setUsers(res.data);
      }
    }, 1500);
  };

  const onSubmit = async (values) => {
    try {
      onSave?.(values);
    } catch (error) {
      console.error("خطا در ذخیره عضو به تیم:", error);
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
                <Combobox
                  items={users}
                  getItemValue={(user) => user.id}
                  getItemLabel={(user) => user.name}
                  value={field.value}
                  inputValue={inputValue}
                  itemToStringLabel={(userId) => (selectedUser?.id === userId ? selectedUser.name : "")}
                  onValueChange={(userId) => {
                    const user = users.find((item) => item.id === userId);

                    setSelectedUser(user || null);
                    setInputValue(user?.name || "");
                    field.onChange(userId || "");
                  }}
                  onInputValueChange={(value) => {
                    setInputValue(value);
                    handleSearch(value);
                  }}
                >
                  <ComboboxInput placeholder="شماره موبایل یا نام کاربر را جستجو کنید..." />

                  <ComboboxContent>
                    {users.length === 0 ? (
                      <ComboboxEmpty>کاربر مورد نظر یافت نشد.</ComboboxEmpty>
                    ) : (
                      <ComboboxList>
                        {users.map((user) => (
                          <ComboboxItem key={user.id} value={user.id}>
                            {user.name}
                          </ComboboxItem>
                        ))}
                      </ComboboxList>
                    )}
                  </ComboboxContent>
                </Combobox>
              )}
            />

            {errors.userId && <small className="danger-regular-color">{errors.userId.message}</small>}
          </div>

          <div className="d-flex gap-6">
            <div className="d-flex flex-column w-50 gap-1">
              <label>سمت</label>

              <Input {...register("post")} placeholder="مثلاً مدیر پروژه" />

              {errors.post && <small className="danger-regular-color">{errors.post.message}</small>}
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
              {...register("descriptionResponsibility")}
              placeholder="شرح مسئولیت عضو تیم را وارد کنید..."
              rows={4}
              className="w-100"
            />

            {errors.descriptionResponsibility && (
              <small className="danger-regular-color">{errors.descriptionResponsibility.message}</small>
            )}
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
