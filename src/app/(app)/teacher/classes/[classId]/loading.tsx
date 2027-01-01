import { Skeleton } from "../../../../../components/ui/skeleton.tsx";

export default function TeacherClassDetailLoading() {
  return (
    <div className="flex flex-col gap-6">
      <Skeleton className="h-9 w-64" />
      <Skeleton className="h-40" />
      <Skeleton className="h-56" />
    </div>
  );
}
