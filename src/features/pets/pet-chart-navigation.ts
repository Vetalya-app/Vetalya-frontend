import { getPetChartHref } from "@/contracts/pet-chart";

const chartSources = new Map([
  ["/pets", "Back to Pets"],
  ["/dashboard", "Back to dashboard"],
  ["/calendar", "Back to Calendar"],
  ["/appointments", "Back to Appointments"],
  ["/consultations", "Back to Consultations"],
  ["/prescriptions", "Back to Prescriptions"],
  ["/billing", "Back to Billing"],
]);

export function parsePetChartReturn(value: string | string[] | undefined) {
  if (typeof value === "string" && !/[\r\n\t]/.test(value)) {
    const path = value.split(/[?#]/, 1)[0];
    const label = path && chartSources.get(path);
    if (label) return { href: value, label };
  }
  return { href: "/pets", label: "Back to Pets" };
}

export function parsePetChartRecordId(value: string | string[] | undefined) {
  return typeof value === "string" &&
    value.length <= 250 &&
    /^[^\x00-\x20\x7f]+$/.test(value)
    ? value
    : undefined;
}

export function petChartLink(
  petId: string | undefined,
  returnTo: string,
  context?: { appointmentId?: string; consultationId?: string },
) {
  const path = getPetChartHref(petId);
  if (!path) return;
  const params = new URLSearchParams();
  const back = parsePetChartReturn(returnTo);
  if (back.href !== "/pets") params.set("returnTo", back.href);
  const appointmentId = parsePetChartRecordId(context?.appointmentId);
  const consultationId = parsePetChartRecordId(context?.consultationId);
  if (appointmentId) params.set("appointmentId", appointmentId);
  if (consultationId) params.set("consultationId", consultationId);
  return params.size ? `${path}?${params}` : path;
}
