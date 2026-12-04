import {
  Bell,
  Building2,
  CalendarDays,
  ClipboardList,
  Clock,
  CreditCard,
  FileText,
  IndianRupee,
  LayoutDashboard,
  PawPrint,
  Settings,
  ShieldCheck,
  Stethoscope,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { Permission } from "@/lib/permissions/permissions";

type Entry = {
  href: string;
  label: string;
  icon: LucideIcon;
  permission: Permission;
};
const entry = (
  href: string,
  label: string,
  icon: LucideIcon,
  permission: Permission,
): Entry => ({ href, label, icon, permission });

export const workspaceNavigation = [
  {
    label: "Workspace",
    entries: [
      entry("/dashboard", "Overview", LayoutDashboard, "dashboard.read"),
      entry("/appointments", "Appointments", CalendarDays, "appointment.read"),
      entry("/calendar", "Calendar", Clock, "appointment.read"),
      entry("/patients", "Patients", PawPrint, "patient.read"),
      entry(
        "/consultations",
        "Consultations",
        Stethoscope,
        "consultation.read",
      ),
      entry("/prescriptions", "Prescriptions", FileText, "prescription.read"),
      entry("/billing", "Billing", IndianRupee, "billing.read"),
    ],
  },
  {
    label: "Management",
    entries: [
      entry("/team", "Doctors & staff", Users, "staff.read"),
      entry("/scheduling", "Availability", Clock, "schedule.read"),
      entry("/services", "Services", ClipboardList, "service.read"),
      entry("/subscriptions", "Subscription", CreditCard, "subscription.read"),
      entry("/notifications", "Notifications", Bell, "notification.read"),
      entry("/settings", "Clinic settings", Settings, "profile.read"),
      entry(
        "/verification",
        "Vet verification",
        ShieldCheck,
        "verification.submit",
      ),
    ],
  },
];

export const platformNavigation = [
  {
    label: "Platform administration",
    entries: [
      entry("/admin", "Admin overview", LayoutDashboard, "platform.read"),
      entry(
        "/admin/organizations",
        "Organizations",
        Building2,
        "platform.read",
      ),
      entry(
        "/admin/veterinarians",
        "Vet approvals",
        ShieldCheck,
        "platform.read",
      ),
      entry("/admin/plans", "Plans", CreditCard, "platform.read"),
      entry("/admin/coupons", "Coupons", Tag, "platform.read"),
      entry("/admin/audit", "Audit history", FileText, "platform.audit.read"),
    ],
  },
];

export const pageLabels: Record<string, string> = Object.fromEntries(
  [...workspaceNavigation, ...platformNavigation].flatMap(({ entries }) =>
    entries.map(({ href, label }) => [href, label]),
  ),
);
