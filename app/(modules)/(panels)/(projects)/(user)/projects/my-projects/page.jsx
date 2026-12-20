import { Button, DataTable, PageHeader } from "@/miz/themes/react";
import { columns } from "./components/columns";
import "./style.scss";
import { IconPlus } from "@tabler/icons-react";
import Link from "next/link";
import { routes } from "@/lib/routes/routes";

const testData = [
  {
    firstName: "TK-001",
    lastName: "مشکل در ورود عملیات واریز وجه",
    age: "علی رضایی",
    status: "1405/01/01",
    progress: 916,
  },
  {
    firstName: "TK-002",
    lastName: "پیگیری وضعیت سرمایه گذاری",
    age: "اسما مهدوی",
    status: "1405/01/03",
    progress: 988,
  },
  {
    firstName: "Hugo",
    lastName: "Rossi",
    age: "101",
    status: "active",
    progress: 854,
  },
  {
    firstName: "Sofia",
    lastName: "Rossi",
    age: "10",
    status: "pending",
    progress: 222,
  },
];

export default function MyProjects() {
  return (
    <div className="d-flex flex-column gap-6">
      <PageHeader
        title="طرح‌های ثبت شده من"
        description="مشاهده وضعیت بررسی و پیگیری طرح‌هایی که برای جذب سرمایه ثبت کرده‌اید"
      />
      <div className="d-flex justify-content-end">
        <Link href={routes.panels.user.projects.myProjects.create}>
          <Button>
            <IconPlus />
            ایجاد طرح جدید
          </Button>
        </Link>
      </div>

      <DataTable data={testData} columns={columns} className="radius-all-small shadow-light" />
    </div>
  );
}
