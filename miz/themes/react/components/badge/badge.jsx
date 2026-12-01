import { cn } from "cn";

function Badge({ as: Component = "span", variant = "default", className, children, ...props }) {
  return (
    <Component
      data-slot="badge"
      className={cn("badge", variant !== "none" && `badge-${variant}`, className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export { Badge };
