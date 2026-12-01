import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";

function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? "none" : "separator"}
      className={cn("separator", className)}
      {...props}
    />
  );
}

export { Separator };
