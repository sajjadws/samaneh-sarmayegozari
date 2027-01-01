import { BadgeStatus } from "@/components/badge-status";
import { projectStatusOptions } from "@/lib/config/project-status";
import { Separator } from "@/miz/themes/react";

const filteredProjectStatus = Object.fromEntries(
  Object.entries(projectStatusOptions).filter(([status]) =>
    ["DRAFT", "PENDING", "REJECTED", "APPROVED"].includes(status),
  ),
);

export default function ProjectInfo({ project }) {
  const fields = [
    {
      title: "عنوان طرح",
      value: project.title,
    },
    {
      title: "توضیحات / معرفی طرح",
      value: project.description,
    },
    {
      title: "حوزه فعالیت",
      value: project.activityArea,
    },
    {
      title: "محصول یا خدمت",
      value: project.productOrService,
    },
    {
      title: "توضیحات فنی",
      value: project.technicalDescription,
    },
    {
      title: "محل اجرای طرح",
      value: project.implementationLocation,
    },
    {
      title: "روش اجرا",
      value: project.implementationMethod,
    },
  ].filter((item) => item.value);

  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        اطلاعات طرح
      </h3>

      <div className="d-flex flex-column gap-3">
        {fields.map((field, index) => (
          <div key={field.title} className="d-flex flex-column gap-2 p-1">
            <p className="txt-size-normal secondary-text-color">{field.title}:</p>

            <p className="text-color txt-size-subtitle">{field.value}</p>

            {index !== fields.length - 1 && <Separator />}
          </div>
        ))}

        <div className="d-flex flex-column gap-2 p-1">
          <p className="txt-size-normal secondary-text-color">وضعیت طرح:</p>

          <BadgeStatus
            options={filteredProjectStatus}
            status={project.status}
          />
        </div>
      </div>
    </div>
  );
}
