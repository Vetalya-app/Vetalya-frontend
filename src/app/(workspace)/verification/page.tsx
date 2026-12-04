import { RecordsScreen } from "@/features/records/records-screen";

export default function Page() {
  return (
    <RecordsScreen resource="verification">
      <p className="helper">
        Manual review in the demo uses fictional council details.
      </p>
    </RecordsScreen>
  );
}
