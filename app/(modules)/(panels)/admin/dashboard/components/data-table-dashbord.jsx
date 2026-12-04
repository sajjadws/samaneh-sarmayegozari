import { DataTable } from "@/miz/themes/react";
import { IconArrowLeft, IconArrowMoveLeft } from "@tabler/icons-react";

export default function DataTableDashboard({ headerTitle }) {
  return (
    <div className="d-flex flex-column bg-card-color radius-all-normal gap-4 p-4 shadow-lg">
      <div className="d-flex justify-content-space-between align-items-center">
        <h2 className="font-weight-medium txt-size-normal title-text-color">{headerTitle}</h2>
        <a src="#" className="d-flex align-items-center hover-button gap-1">
          <span className="txt-size-small">مشاهده همه</span>
          <IconArrowLeft size={20} stroke={1.2} className="IconArrowLeft" />
        </a>
      </div>

      <div className="d-flex align-items-center flex-md-column gap-4">
        <DataTable showPagination={false} showSearchBox={false} showPerPage={false} />
      </div>
    </div>
  );
}
