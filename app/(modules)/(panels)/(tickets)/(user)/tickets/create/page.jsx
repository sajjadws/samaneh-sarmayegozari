"use client";

import { PageHeader } from "@/miz/themes/react/page-header/page-header";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupText,
} from "@/miz/themes/react/input-group/input-group";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/miz/themes/react/field/field";
import { Button } from "@/miz/themes/react";
import { Textarea } from "@/miz/themes/react/textarea/textarea";
import { CreateTicketSchema } from "./validation/create-ticket-schema";
import "./style.scss";
import { IconSend } from "@tabler/icons-react";

export default function CreateTickets() {
  const form = useForm({
    resolver: zodResolver(CreateTicketSchema),
    defaultValues: {
      title: "",
      description: "",
    },
    mode: "onChange",
  });

  const onSubmit = (data) => {
    form.reset();
  };

  return (
    <div>
      <PageHeader title="ثبت تیکت جدید" className="mb-4" />
      <form
        className="d-flex flex-column txt-align-center bg-card-color radius-all-normal shadow-light w-100 gap-8 p-5"
        id="form-rhf-input"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FieldGroup className="d-flex flex-column gap-6">
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="d-flex flex-column gap-6">
                <FieldLabel className="txt-size-title text-color">عنوان تیکت</FieldLabel>
                <InputGroup aria-invalid={fieldState.invalid} className="input-group">
                  <InputGroupInput {...field} type="text" className="font-weight-regular txt-size-subtitle py-4" />
                  <InputGroupAddon>
                    <InputGroupText></InputGroupText>
                  </InputGroupAddon>
                </InputGroup>
                {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field className="w-100">
                <FieldLabel className="text-color field-label txt-size-title text-color">توضیحات</FieldLabel>
                <Textarea
                  {...field}
                  className="feild-massage ticket-description bg-fields-color h-100 w-100"
                  rows={1}
                  maxLength={2000}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError className="txt-align-start" errors={[fieldState.error]} />}
              </Field>
            )}
          />
          <div className="d-flex justify-content-end">
            <Button type="submit" className="w-fit-content" variant="default">
              <span>ارسال تیکت</span>
              <IconSend size={18} />
            </Button>
          </div>
        </FieldGroup>
      </form>
    </div>
  );
}
