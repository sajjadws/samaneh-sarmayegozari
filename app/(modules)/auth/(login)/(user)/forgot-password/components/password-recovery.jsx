"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup } from "@/miz/themes/react/field/field";
import { passwordRecoverySchema } from "../validations/password-recovery-schema";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { IconDeviceMobile } from "@tabler/icons-react";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { toast } from "@/miz/themes/react";
import { forgotPasswordSendVerifyCode } from "../actions/forgot-password";

export default function PasswordRecovery({ handleChangeStep, defaultValues }) {
  const form = useForm({
    resolver: zodResolver(passwordRecoverySchema),
    defaultValues: {
      phoneNumber: defaultValues?.phoneNumber,
    },
    mode: "onChange",
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  async function onSubmit(values) {
    const res = await forgotPasswordSendVerifyCode(values);

    console.log("sending-res", res);

    if (res?.ok) {
      handleChangeStep(1, values);
      toast.add({
        title: res?.message,
      });
    } else {
      toast.add({
        title: res?.message,
      });
    }
  }

  return (
    <form
      className="d-flex flex-column txt-align-center w-100 gap-8"
      id="form-rhf-input"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="d-flex flex-column align-items-center justify-content-center gap-2">
        <h1 className="txt-size-big-title primary-color font-weight-bold txt-wrap-nowrap">بازیابی رمز عبور</h1>
        <p className="txt-size-normal secondary-text-color font-weight-medium">
          برای ادامه، شماره تلفن همراه خود را جهت ارسال کد تایید، وارد کنید.
        </p>
      </div>
      <FieldGroup className="d-flex flex-column gap-6">
        <Controller
          name="phoneNumber"
          control={control}
          render={({ field, fieldState }) => (
            <Field className="d-flex flex-column gap-6">
              <InputGroup aria-invalid={fieldState.invalid}>
                <InputGroupInput
                  {...field}
                  disabled={isSubmitting}
                  type="text"
                  inputMode="numeric"
                  placeholder="09*********"
                  className="font-weight-regular txt-size-subtitle py-4"
                />
                <InputGroupAddon>
                  <InputGroupText>
                    <IconDeviceMobile
                      size={35}
                      className="secondary-text-color bl-style-solid border-color bw-1 pl-3"
                    />
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <SubmitButton loading={isSubmitting} className="txt-size-normal py-5">
          ارسال کد تایید
        </SubmitButton>
      </FieldGroup>
    </form>
  );
}
