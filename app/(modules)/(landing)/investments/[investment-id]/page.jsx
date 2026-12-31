import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import { getProjectDetails } from "./actions/get-project-details";
import TechnicalTabs from "./technical-tabs";

export default async function Page({ params }) {
  const { "investment-id": projectId } = await params;

  const [result, session] = await Promise.all([
    getProjectDetails(projectId),
    auth.api.getSession({
      headers: await headers(),
    }),
  ]);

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
      currentUserId={session?.user?.id || null}
    />
  );
}