import { Button, DataTable, Separator } from "@/miz/themes/react";
import { IconPlus } from "@tabler/icons-react";
import { columns } from "./components/columns";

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

export default function PhaseInfo() {
  return (
    <div>
      <div className="d-flex flex-column gap-1">
        <h2 className="txt-size-title font-weight-bold">اطلاعات اصلی طرح</h2>

        <p className="txt-size-normal text-color font-weight-medium mb-2">
          اطلاعات کلی طرح سرمایه گذاری خود را وارد کنید.
        </p>

        <Separator />
        <Button>
          <IconPlus />
          افزودن فاز جدید
        </Button>

        <DataTable
          data={testData}
          columns={columns}
          showRowNumber={false}
          showPerPage={false}
          showSearchBox={false}
          showPagination={false}
        />
      </div>
    </div>
  );
}
