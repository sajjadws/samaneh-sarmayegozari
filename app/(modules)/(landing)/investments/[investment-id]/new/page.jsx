import { notFound } from "next/navigation";
import InvestmentNewPage from "./investment-new";
import { getProjectDetails } from "../actions/get-project-details";

export default async function Page({ params }) {
  const routeParams = await params;
  const projectId = routeParams["investment-id"];

  const result = await getProjectDetails(projectId);

  if (result.status === 404) {
    notFound();
  }

  if (!result.ok) {
    throw new Error(result.message);
  }

  return <InvestmentNewPage projectId={projectId} project={result.data} />;
}
