"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { verificationSchema } from "../validations/verification-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconCircleCheck } from "@tabler/icons-react";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { checkVerifyCode } from "../actions/sign-up";
import { toast } from "@/miz/themes/react";

export default function NumberVerification({ handleChangeStep, defaultValues }) {
  const form = useForm({
    resolver: zodResolver(verificationSchema),
    defaultValues: {
      code: "",
    },
    mode: "onChange",
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  const onSubmit = async (values) => {
    const res = await checkVerifyCode({ ...values, phoneNumber: defaultValues?.phoneNumber });

    if (res?.ok) {
      toast.add({
        title: res?.message,
      });
      handleChangeStep(2, { code: "" });
      set;
    } else {
      toast.add({
        title: res?.message,
      });
    }
  };

  const { setValue } = form;

  return (
    <form
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">تایید شماره همراه</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          کد تایید به شماره <span className="primary-color">{defaultValues?.phoneNumber}</span> ارسال شد.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="code"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
                  type="number"
                  placeholder="کد تایید"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconCircleCheck size={35} className="text-color bl-style-solid border-color bw-1 pl-3" />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton loading={isSubmitting} className="txt-size-normal py-5">
          تایید
        </SubmitButton>
        <div className="text-center">
          <div
            onClick={() => handleChangeStep(0, { code: "" })}
            className="d-inline txt-size-normal secondary-color font-weight-medium"
          >
            ویرایش شماره تماس
          </div>
        </div>
      </FieldGroup>
    </form>
  );
}
