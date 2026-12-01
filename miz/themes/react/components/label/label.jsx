import { cn } from "cn";

function Label({ className, ...props }) {
  return <label data-slot="label" className={cn("label", className)} {...props} />;
}

export { Label };
