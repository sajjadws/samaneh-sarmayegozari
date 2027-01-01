import { notFound } from "next/navigation";
import { getProjectById } from "./actions/get-project-by-id";
import DetailAdminProjects from "./detail-admin-projects";

export default async function Page({ params }) {
  const resolvedParams = await params;
  const projectId = resolvedParams["projects-id"];

  const project = await getProjectById(projectId);

  if (!project) {
    notFound();
  }

  return <DetailAdminProjects project={project} />;
}