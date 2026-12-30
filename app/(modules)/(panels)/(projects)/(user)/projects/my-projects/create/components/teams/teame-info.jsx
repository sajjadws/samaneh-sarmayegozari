"use client";

import { Button, DataTable, Separator, toast } from "@/miz/themes/react";
import { IconArrowLeft, IconArrowRight, IconPlus } from "@tabler/icons-react";
import { getColumns } from "./components/columns";
import { Modal } from "@/miz/themes/react";
import FormTeame from "./components/form-teame";
import { Suspense, useEffect, useState } from "react";
import { createUserTeam, getDataByProjectId } from "./actions/crud";

export default function TeameInfo({ setStep, projectId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState([]);

  const giveData = async () => {
    const res = await getDataByProjectId(projectId);

    if (res?.ok) {
      setData(res.data);
    }
  };

  const hanldeSaveTeam = async (values) => {
    const res = await createUserTeam(projectId, values);

    if (res.ok) {
      toast.add({
        title: res?.message,
      });
      giveData();
      setIsOpen(false);
    }
  };

  useEffect(() => {
    giveData();
  }, [projectId]);

  const columns = getColumns(setData);

  return (
    <>
      <div className="bg-card-color radius-all-normal shadow-light px-6 py-6">
        <div className="d-flex flex-column gap-2">
          <div className="d-flex flex-column mb-4 gap-1">
            <h2 className="txt-size-title font-weight-bold">تیم مجری</h2>
            <p className="txt-size-normal text-color font-weight-medium mb-2">
              اعضای تیم، اطلاعات تخصصی و مسئولیت هر یک را معرفی کنید.
            </p>
            <Separator />
          </div>

          <div className="d-flex justify-content-end">
            <Button onClick={() => setIsOpen(true)}>
              <IconPlus />
              افزودن تیم جدید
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
            <Button type="button" variant="outline" onClick={() => setStep(1)}>
              <IconArrowRight />
              مرحله قبل
            </Button>

            <Button type="button" onClick={() => setStep(3)}>
              مرحله بعد
              <IconArrowLeft />
            </Button>
          </div>
        </div>
      </div>

      <Modal
        title="افزودن عضو جدید"
        description="اطلاعات فردی که در اجرای این طرح مشارکت دارد را وارد کنید."
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large bg-color"
      >
        <FormTeame projectId={projectId} onCancel={() => setIsOpen(false)} onSave={hanldeSaveTeam} />
      </Modal>
    </>
  );
}
