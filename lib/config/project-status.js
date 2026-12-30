export const projectStatusOptions = {
  DRAFT: { label: "پیش نویس", variant: "disabled" },
  PENDING: { label: "در حال بررسی", variant: "warning" },
  REJECTED: { label: "رد شده", variant: "danger" },
  APPROVED: { label: "تایید شده", variant: "success" },

  IN_PROGRESS: { label: "در حال اجرا", variant: "warning" },
  FUNDRAISING: { label: "در حال جذب سرمایه", variant: "warning" },
  COMPLETED: { label: "به پایان رسیده", variant: "success" },

  UPCOMING: { label: "بزودی", variant: "warning" },
  FUNDRAISING_FAILED: { label: "عدم موفقیت در جمع آوری سرمایه", variant: "danger" },
  SETTLED: { label: "تسویه شده", variant: "success" },
};
