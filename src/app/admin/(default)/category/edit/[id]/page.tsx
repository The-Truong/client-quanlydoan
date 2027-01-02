import { Suspense } from "react";
import { EditCategoryPage } from "./Edit";

async function EditCategoryContent ({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <EditCategoryPage id={id} />
  )
}

export default function Page ({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense>
      <EditCategoryContent params={params} />
    </Suspense>
  )
}