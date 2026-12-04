export const displayTimeZone = "Asia/Kolkata";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
const timestamp = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: displayTimeZone,
});

export function formatInr(value: string) {
  return value && Number.isFinite(Number(value))
    ? currency.format(Number(value))
    : value;
}

export function formatAuditTime(value: string) {
  return value.includes("T") && Number.isFinite(Date.parse(value))
    ? timestamp.format(new Date(value))
    : value;
}
