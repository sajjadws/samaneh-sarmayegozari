// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
// import { IconSend } from "@tabler/icons-react";
// import { Textarea } from "@/miz/themes/react";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Controller, useForm } from "react-hook-form";
// import { Field, FieldError } from "@/miz/themes/react/field/field";
// import { toast } from "@/miz/themes/react/toast/toast";
// import { TicketReplySchema } from "../validation/ticket-replay-schema";
// import { createItem } from "../actions/crud";

// export default function TicketReplay({ ticketId }) {
//   const router = useRouter();
//   const [serverError, setServerError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const form = useForm({
//     resolver: zodResolver(TicketReplySchema),
//     defaultValues: {
//       text: "",
//     },
//     mode: "onChange",
//   });

//   const onSubmit = async (formData) => {
//     setServerError("");

//     try {
//       const result = await createItem({
//         ticketId,
//         content: formData.text,
//       });

//       console.log("Create Message Result:", result);

//       if (!result.ok) {
//         setServerError(result.message || "ارسال پیام ناموفق بود.");
//         return;
//       }

//       toast.add({
//         title: "پیام شما با موفقیت ارسال شد.",
//       });

//       form.reset();

//       router.refresh();
//     } catch (error) {
//       console.error("Ticket Reply Error:", error);

//       setServerError("مشکلی در ارسال پیام پیش آمده است.");
//     }
//   };

//   return (
//     <div>
//       <form
//         onSubmit={form.handleSubmit(onSubmit)}
//         className="wrapper-feild radius-all-normal shadow-light d-flex align-items-center bg-fields-color p-2"
//       >
//         <Controller
//           name="text"
//           control={form.control}
//           render={({ field, fieldState }) => (
//             <Field className="w-100">
//               <Textarea
//                 {...field}
//                 className="feild-send-massage bg-fields-color h-100 w-100 border-none"
//                 placeholder="نوشتن پیام..."
//                 rows={1}
//                 maxLength={2000}
//                 aria-invalid={fieldState.invalid}
//               />
//             </Field>
//           )}
//         />

//         <SubmitButton loading={loading}>
//           <IconSend size={18} />
//         </SubmitButton>
//       </form>

//       {form.formState.errors.text && (
//         <FieldError className="txt-align-start mt-2" errors={[form.formState.errors.text]} />
//       )}

//       {serverError && <p className="text-danger mt-2">{serverError}</p>}
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import SubmitButton from "@/miz/themes/react/submit-button/submit-button";
import { IconSend } from "@tabler/icons-react";
import { Textarea } from "@/miz/themes/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError } from "@/miz/themes/react/field/field";
import { toast } from "@/miz/themes/react/toast/toast";
import { TicketReplySchema } from "../validation/ticket-replay-schema";
import { createItem } from "../actions/crud";

export default function TicketReplay({ ticketId }) {
  const router = useRouter();

  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(TicketReplySchema),
    defaultValues: {
      text: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (formData) => {
    setServerError("");
    setLoading(true);

    try {
      const result = await createItem({
        ticketId,
        content: formData.text,
      });

      console.log("Create Message Result:", result);

      if (!result?.ok) {
        setServerError(result?.message || "ارسال پیام ناموفق بود.");
        return;
      }

      toast.add({
        title: "پیام شما با موفقیت ارسال شد.",
      });

      form.reset();

      router.refresh();
    } catch (error) {
      console.error("Ticket Reply Error:", error);

      setServerError("مشکلی در ارسال پیام پیش آمده است.");
    } finally {
      setLoading(false);
    }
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
                placeholder="نوشتن پیام..."
                rows={1}
                maxLength={2000}
                aria-invalid={fieldState.invalid}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <SubmitButton loading={loading}>
          <IconSend size={18} />
        </SubmitButton>
      </form>

      {serverError && <p className="text-danger mt-2">{serverError}</p>}
    </div>
  );
}
