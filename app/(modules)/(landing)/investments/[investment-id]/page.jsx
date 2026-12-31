import { notFound } from "next/navigation";
import { getProjectDetails } from "./actions/get-project-details";
import TechnicalTabs from "./technical-tabs";

export default async function Page({ params }) {
  const { "investment-id": projectId } = await params;

  const result = await getProjectDetails(projectId);

  if (result.status === 404) {
    notFound();
  }

  if (!result.ok) {
    throw new Error(result.message);
  }

  return (
    <TechnicalTabs
      projectId={projectId}
      project={result.data}
    />
  );
}