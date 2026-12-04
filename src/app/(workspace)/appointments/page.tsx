import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/ui/feedback";
import { AppointmentsScreen } from "@/features/appointments/appointments-screen";

export default function Page() {
  return (
    <Suspense fallback={<LoadingSkeleton label="Loading appointments" />}>
      <AppointmentsScreen />
    </Suspense>
  );
}
