"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/miz/themes/react/tabs/tabs";

import TechnicalInfo from "./components/technical-Info";
import ExecutiveTeam from "./components/executive-team";
import ProgressReports from "./components/progress-reports";
import QuestionsAnswers from "./components/questions-answers";
import ProjectMedia from "./components/carousel-section";
import ProjectTimeline from "./components/project-timeline";
import ProjectSection from "./components/project-card";
import { getProjectDetails } from "./actions/get-project-details";

const tabsData = [
  {
    id: "technical",
    label: "اطلاعات فنی",
    component: TechnicalInfo,
  },
  {
    id: "team",
    label: "تیم مجری",
    component: ExecutiveTeam,
  },
  {
    id: "progress",
    label: "گزارش‌های پیشرفت",
    component: ProgressReports,
  },
  {
    id: "questions",
    label: "پرسش و پاسخ",
    component: QuestionsAnswers,
  },
];

export default function TechnicalTabs() {
  const params = useParams();
  const investmentId = params["investment-id"];

  const [project, setProject] = useState(null);

  useEffect(() => {
    if (!investmentId) return;

    let isActive = true;

    const fetchProject = async () => {
      try {
        const result = await getProjectDetails(investmentId);

        if (!isActive) return;

        if (result?.ok) {
          setProject(result.data);
        } else {
          setProject(null);
          console.error(result?.message);
        }
      } catch (error) {
        console.error("Get project details error:", error);
      }
    };

    fetchProject();

    return () => {
      isActive = false;
    };
  }, [investmentId]);

  return (
    <>
      <ProjectSection projectId={investmentId} project={project} />

      <section className="section">
        <Tabs defaultValue={tabsData[0]?.id} className="technical-tabs" dir="rtl">
          <TabsList className="technical-tabs-list d-grid grid-4 align-items-center bg-specific-color gap-2 overflow-x-scroll p-4">
            {tabsData.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabsData.map((tab) => {
            const Component = tab.component;

            return (
              <TabsContent key={tab.id} value={tab.id}>
                <Component projectId={investmentId} project={project} />
              </TabsContent>
            );
          })}
        </Tabs>
      </section>

      <ProjectMedia projectId={investmentId} project={project} />

      <ProjectTimeline projectId={investmentId} project={project} />
    </>
  );
}
