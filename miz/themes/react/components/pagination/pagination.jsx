import { cn } from "cn";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

function PaginationContent({ className, ...props }) {
  return <ul data-slot="pagination-content" className={cn("pagination-content", className)} {...props} />;
}

function PaginationItem({ className, ...props }) {
  return <li data-slot="pagination-item" className={cn("pagination-item", className)} {...props} />;
}

function PaginationLink({ className, isActive = false, size = "default", ...props }) {
  return (
    <a
      data-slot="pagination-link"
      data-active={isActive ? "true" : undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn("pagination-link", `pagination-link-size-${size}`, className)}
      {...props}
    />
  );
}

function PaginationPrevious({ className, text = "", size = "default", rtl = false, ...props }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn("pagination-previous", className)}
      size={size}
      {...props}
    >
      {rtl ? <ChevronRight aria-hidden="true" /> : <ChevronLeft aria-hidden="true" />}
      {text && <span>{text}</span>}
    </PaginationLink>
  );
}

function PaginationNext({ className, text = "", size = "default", rtl = false, ...props }) {
  return (
    <PaginationLink aria-label="Go to next page" className={cn("pagination-next", className)} size={size} {...props}>
      {text && <span>{text}</span>}
      {rtl ? <ChevronLeft aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden="true"
      className={cn("pagination-ellipsis", className)}
      {...props}
    >
      <MoreHorizontal />
      <span className="pagination-sr-only">More pages</span>
    </span>
  );
}

function Pagination({ className, ...props }) {
  return <nav data-slot="pagination" aria-label="pagination" className={cn("pagination", className)} {...props} />;
}

export {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};
