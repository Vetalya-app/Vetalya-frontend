import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/ui/feedback";
import { CalendarScreen } from "@/features/calendar/calendar-screen";

export default function Page() {
  return (
    <Suspense fallback={<LoadingSkeleton label="Loading calendar" />}>
      <CalendarScreen />
    </Suspense>
  );
}
