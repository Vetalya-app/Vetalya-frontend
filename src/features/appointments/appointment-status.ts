import type { RecordWrite, ResourceRecord } from "@/contracts/records";

export function appointmentStatusWrite(
  record: ResourceRecord,
  status: "Checked in" | "Cancelled",
): RecordWrite {
  return {
    kind: "update",
    id: record.id,
    revision: record.revision,
    values: { ...record.values, status },
  };
}
