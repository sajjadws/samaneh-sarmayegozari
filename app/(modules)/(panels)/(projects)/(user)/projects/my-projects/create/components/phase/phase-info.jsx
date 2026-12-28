"use client";

import { Button, DataTable, Separator, toast } from "@/miz/themes/react";
import { IconArrowLeft, IconArrowRight, IconPlus } from "@tabler/icons-react";
import { columns } from "./components/columns";
import { Modal } from "@/miz/themes/react";
import FormPhase from "./components/form-phase";
import { Suspense, useEffect, useState } from "react";
import { createPhase } from "./actions/create-phase";
import { getDataById } from "./actions/crud";

export default function PhaseInfo({ setStep, projectId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState([]);

  const giveData = async () => {
    const res = await getDataById(projectId);

    setData((prev) => [...prev, res.data]);
  };

  const handleSave = async (values) => {
    const res = await createPhase(values, projectId);

    if (res?.ok) {
      setData((prev) => [...prev, res.data]);
      setIsOpen(false);
      toast.add({
        title: res?.message,
      });
    }

    return res;
  };

  useEffect(() => {
    if (projectId) {
      console.log(giveData());
    }
  }, [projectId]);

  // const testData = [
  //   {
  //     firstName: "TK-001",
  //     lastName: "مشکل در ورود عملیات واریز وجه",
  //     age: "علی رضایی",
  //     status: "1405/01/01",
  //     progress: 916,
  //   },
  //   {
  //     firstName: "TK-002",
  //     lastName: "پیگیری وضعیت سرمایه گذاری",
  //     age: "اسما مهدوی",
  //     status: "1405/01/03",
  //     progress: 988,
  //   },
  // ];

  return (
    <>
      <div className="bg-card-color radius-all-normal shadow-light px-6 py-6">
        <div className="d-flex flex-column gap-2">
          <div className="d-flex flex-column mb-4 gap-1">
            <h2 className="txt-size-title font-weight-bold">اطلاعات فازهای طرح</h2>
            <p className="txt-size-normal text-color font-weight-medium mb-2">
              اطلاعات فازهای اجرایی طرح سرمایه گذاری خود را وارد کنید.
            </p>
            <Separator />
          </div>

          <div className="d-flex justify-content-end">
            <Button onClick={() => setIsOpen(true)}>
              <IconPlus />
              افزودن فاز جدید
            </Button>
          </div>

          <Suspense>
            <DataTable
              data={data}
              columns={columns}
              showRowNumber={true}
              showPerPage={false}
              showSearchBox={false}
              showPagination={false}
              rowNumberTitle={"ردیف"}
            />
          </Suspense>

          <div className="d-flex justify-content-space-between">
            <Button type="button" variant="outline" onClick={() => setStep(0)}>
              <IconArrowRight />
              مرحله قبل
            </Button>

            <Button variant="default" type="button" onClick={() => setStep(2)}>
              مرحله بعد
              <IconArrowLeft />
            </Button>
          </div>
        </div>
      </div>

      <Modal
        title="افزودن فاز جدید"
        description="اطلاعات مربوط به فاز جدید را وارد کنید."
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large bg-color"
      >
        <FormPhase onCancel={() => setIsOpen(false)} onSave={handleSave} />
      </Modal>
    </>
  );
}
