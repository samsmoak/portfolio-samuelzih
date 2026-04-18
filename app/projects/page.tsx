import { Suspense } from "react";
import { FolderUI } from "@/components/projects/FolderUI";

type SearchParams = Promise<{ p?: string }>;

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  return (
    <Suspense fallback={null}>
      <div className="pt-16 lg:pt-20">
        <FolderUI initialOpenSlug={params.p} />
      </div>
    </Suspense>
  );
}
