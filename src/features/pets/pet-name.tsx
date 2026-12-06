"use client";

import Link from "next/link";
import { useRecordAccess } from "@/features/records/use-records";
import { petChartLink } from "./pet-chart-navigation";

export function PetName({
  name,
  petId,
  returnTo = "/pets",
  appointmentId,
  consultationId,
  className,
}: {
  name: string;
  petId?: string;
  returnTo?: string;
  appointmentId?: string;
  consultationId?: string;
  className?: string;
}) {
  const { read } = useRecordAccess("pets");
  const href =
    read && petChartLink(petId, returnTo, { appointmentId, consultationId });

  return href ? (
    <Link
      className={["pet-name-link", className].filter(Boolean).join(" ")}
      href={href}
    >
      {name}
    </Link>
  ) : (
    <span className={className}>{name}</span>
  );
}
