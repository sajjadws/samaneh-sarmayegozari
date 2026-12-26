"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { IconChevronDown } from "@tabler/icons-react";
import { cn } from "cn";

function Accordion({ className, ...props }) {
  return <AccordionPrimitive.Root className={cn("accordion", className)} {...props} />;
}

function AccordionItem({ className, ...props }) {
  return <AccordionPrimitive.Item className={cn("accordion-item", className)} {...props} />;
}

function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="accordion-header">
      <AccordionPrimitive.Trigger className={cn("accordion-trigger", className)} {...props}>
        {children}

        <IconChevronDown className="accordion-icon" size={18} stroke={1.8} />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Panel className={cn("accordion-content", className)} {...props}>
      <div className="accordion-content-inner">{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
