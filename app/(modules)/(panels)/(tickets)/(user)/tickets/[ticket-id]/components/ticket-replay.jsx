"use client";

import { Button } from "@/miz/themes/react/button/button";
import { IconSend } from "@tabler/icons-react";
import { Textarea } from "@/miz/themes/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError } from "@/miz/themes/react/field/field";
import { TicketReplySchema } from "../validation/ticket-replay-schema";

export default function TicketReplay() {
  const form = useForm({
    resolver: zodResolver(TicketReplySchema),
    defaultValues: {
      text: "",
    },
    mode: "onChange",
  });

  const onSubmit = (data) => {
    console.log(data);

    form.reset();
  };
  return (
    <div>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="wrapper-feild radius-all-normal shadow-light d-flex align-items-center bg-fields-color p-2"
      >
        <Controller
          name="text"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field className="w-100">
              <Textarea
                {...field}
                className="feild-send-massage bg-fields-color h-100 w-100 border-none"
                placeholder={"نوشتن پاسخ..."}
                rows={1}
                maxLength={2000}
                aria-invalid={fieldState.invalid}
              />
            </Field>
          )}
        />

        <Button type="submit" className="radius-all-normal bg-success-light-color" size="icon-xs" variant="sendMassage">
          <IconSend size={18} />
        </Button>
      </form>
      {form.formState.errors.text && (
        <FieldError className="txt-align-start mt-2" errors={[form.formState.errors.text]} />
      )}
    </div>
  );
}
