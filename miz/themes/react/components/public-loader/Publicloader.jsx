import { IconLoader2 } from "@tabler/icons-react";
import { cn } from "cn"

export function PublicLoader({ className, ...props }) {
  return (
      <IconLoader2
        className={cn("load-icon", className)}
        {...props}
      />
  )
}
