// "use client";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { Controller, useForm, useWatch } from "react-hook-form";
// import { mainInfoSchema } from "../validations/main-info-schema";
// import { jalaaliMonthLength, toGregorian } from "jalaali-js";
// import {
//   Separator,
//   Field,
//   FieldError,
//   FieldGroup,
//   FieldLabel,
//   Input,
//   Button,
//   PersianDatePicker,
//   toast,
// } from "@/miz/themes/react";
// import { IconArrowLeft } from "@tabler/icons-react";
// import { createProjectBasicInformation } from "../actions/create-project";
// import { getDuration } from "@/lib/helpers/get-duration";



// export default function MainInfoProject({ setProjectId, projectId, formData, updateField, setStep }) {
//   const {
//     control,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: zodResolver(mainInfoSchema),
//     defaultValues: {
//       title: formData?.title || "",
//       description: formData?.description || "",
//       startDate: formData?.startDate || "",
//       endDate: formData?.endDate || "",
//     },
//     mode: "onChange",
//   });

//   const onSubmit = async (values) => {
//     const res = await createProjectBasicInformation(values, projectId);

//     if (!res?.ok) {
//       toast.add({
//         title: res?.message || "خطا در ثبت اطلاعات",
//       });
//       return;
//     }

//     setProjectId(res.data.id);
//     updateField(values);
//     setStep(1);

//     toast.add({
//       title: res.message,
//     });
//   };

//   const onError = (errors) => {
//     console.log("Validation Errors:", errors);
//   };

//   const [startDate, endDate] = useWatch({
//     control,
//     name: ["startDate", "endDate"],
//   });

//   return (
//     <div className="bg-card-color radius-all-normal shadow-light px-6 py-6">
//       <div className="d-flex flex-column gap-5">
//         <h2 className="txt-size-title font-weight-bold">اطلاعات اصلی طرح</h2>

//         <p className="txt-size-normal text-color font-weight-medium mb-2">
//           اطلاعات کلی طرح سرمایه گذاری خود را وارد کنید.
//         </p>

//         <Separator />
//       </div>

//       <form className="d-flex flex-column gap-6 py-4" onSubmit={handleSubmit(onSubmit, onError)}>
//         <Controller
//           name="title"
//           control={control}
//           render={({ field, fieldState }) => (
//             <FieldGroup>
//               <Field className="d-flex flex-column gap-2">
//                 <FieldLabel className="txt-size-title text-color">عنوان طرح</FieldLabel>

//                 <Input {...field} type="text" placeholder="عنوان طرح را وارد کنید" />

//                 {fieldState.error && <FieldError errors={[fieldState.error]} />}
//               </Field>
//             </FieldGroup>
//           )}
//         />

//         <Controller
//           name="description"
//           control={control}
//           render={({ field, fieldState }) => (
//             <FieldGroup>
//               <Field className="d-flex flex-column gap-2">
//                 <FieldLabel className="txt-size-title text-color">توضیحات کامل</FieldLabel>

//                 <textarea
//                   {...field}
//                   placeholder="توضیحات طرح را وارد کنید"
//                   rows={5}
//                   className="height-description radius-all-small"
//                 />

//                 {fieldState.error && <FieldError errors={[fieldState.error]} />}
//               </Field>
//             </FieldGroup>
//           )}
//         />
//         <div className="d-flex flex-column gap-3">
//           <div className="d-flex gap-3">
//             <Field className="d-flex flex-column gap-1">
//               <FieldLabel>تاریخ شروع</FieldLabel>

//               <Controller
//                 name="startDate"
//                 control={control}
//                 render={({ field }) => <PersianDatePicker value={field.value} onChange={field.onChange} />}
//               />

//               {errors.startDate && <FieldError className="danger-regular-color">{errors.startDate.message}</FieldError>}
//             </Field>

//             <Field className="d-flex flex-column gap-1">
//               <FieldLabel>تاریخ پایان</FieldLabel>

//               <Controller
//                 name="endDate"
//                 control={control}
//                 render={({ field }) => <PersianDatePicker value={field.value} onChange={field.onChange} />}
//               />

//               {errors.endDate && <FieldError className="danger-regular-color">{errors.endDate.message}</FieldError>}
//             </Field>
//           </div>
//           <p className="text-color txt-size-normal">
//             مدت زمان اجرای طرح: {getDuration(startDate, endDate) || "تعیین نشده"}
//           </p>
//         </div>

//         <div className="d-flex justify-content-end">
//           <Button type="submit">
//             مرحله بعد
//             <IconArrowLeft />
//           </Button>
//         </div>
//       </form>
//     </div>
//   );
// }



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
import { getDuration } from "@/lib/helpers/get-duration";

export default function MainInfoProject({ setProjectId, projectId, formData, updateField, setStep }) {
  const {
    control,
    handleSubmit,
    formState: { errors },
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