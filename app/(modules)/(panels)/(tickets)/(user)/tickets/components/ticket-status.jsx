import { Badge } from "@/miz/themes/react";

const statusConfig = {
  ONREAD: {
    title: "جدید",
    variant: "success",
  },

  READ: {
    title: "در حال بررسی",
    variant: "warning",
  },

  CLOSED: {
    title: "بسته شده",
    variant: "danger",
  },
};

export default function TicketStatusBadge({ status }) {
  const config = statusConfig[status];

  if (!config) {
    return <Badge variant="disabled">نامشخص</Badge>;
  }

  return (
    <Badge variant={config.variant} size="lg" className="on-primary-color radius-all-full">
      {config.title}
    </Badge>
  );
}
