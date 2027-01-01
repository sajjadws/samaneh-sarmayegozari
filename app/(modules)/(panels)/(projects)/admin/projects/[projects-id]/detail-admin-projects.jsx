"use client";

import { useState } from "react";

import { PageHeader } from "@/miz/themes/react";
import { Button, Modal } from "@/miz/themes/react";

import SectionCounts from "./components/section-count";
import ProjectInfo from "./components/project-info";
import FinancialInfo from "./components/financial-info/financial-info";
import Team from "./components/team";
import Investors from "./components/investors/investors";
import Documents from "./components/documents";
import ProjectsRejected from "./components/projects-rejected";

export default function DetailAdminProjects({ project }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="d-flex flex-column gap-4">
        <PageHeader title="جزئیات طرح" />

        <SectionCounts project={project} />

        <ProjectInfo project={project} />

        <FinancialInfo project={project} />

        <Team team={project.team} />

        <Investors project={project} />

        <Documents files={project.files} />

        <div className="d-flex align-items-end justify-content-end w-100 gap-2">
          <Button variant="default">
            تایید و انتشار طرح
          </Button>

          <Button variant="outline" onClick={() => setIsOpen(true)}>
            رد طرح
          </Button>
        </div>
      </div>

      <Modal
        title="رد درخواست"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        className="radius-all-large bg-color"
      >
        <ProjectsRejected projectId={project.id} />
      </Modal>
    </>
  );
}