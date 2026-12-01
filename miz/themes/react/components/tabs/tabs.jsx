import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "cn";

function Tabs({ className, orientation = "horizontal", ...props }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn("tabs", className)}
      {...props}
    />
  );
}

function TabsList({ className, variant = "default", ...props }) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      activateOnFocus
      className={cn("tabs-list", className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }) {
  return <TabsPrimitive.Tab data-slot="tabs-trigger" className={cn("tabs-trigger", className)} {...props} />;
}

function TabsContent({ className, ...props }) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("tabs-content", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
