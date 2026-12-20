import { PageHeader } from "@/miz/themes/react";
import SectionCounts from "./components/section-count";
import ProjectInfo from "./components/project-info";
import FinancialInfo from "./components/financial-info/financial-info";
import Team from "./components/team";
import Investors from "./components/investors/investors";
import Documents from "./components/documents";
import "@/sass/pages/_projects.scss";
import { Button } from "@/miz/themes/react";

export default function DetailAdminProjects() {
  return (
    <div className="d-flex flex-column gap-4">
      <PageHeader title="جزئیات طرح" />
      <SectionCounts />
      <ProjectInfo />
      <FinancialInfo />
      <Team />
      <Investors />
      <Documents />
      <div className="d-flex align-items-end justify-content-end w-100 gap-2">
        <Button variant="default">تایید و انتشار طرح</Button>
        <Button variant="outline">رد طرح</Button>
      </div>
    </div>
  );
}
