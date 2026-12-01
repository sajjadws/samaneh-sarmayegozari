import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

function Input({ className, type = "text", ...props }) {
  return <InputPrimitive type={type} className={cn("input", className)} {...props} />;
}

export { Input };
