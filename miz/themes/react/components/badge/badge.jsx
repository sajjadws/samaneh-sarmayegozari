import { cn } from "cn";

function Badge({ as: Component = "span", variant = "default", size = "default", className, children, ...props }) {
  return (
    <Component
      data-slot="badge"
      className={cn("badge", variant !== "none" && `badge-${variant}`, size !== "none" && `badge-size-${size}`, className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export { Badge };
