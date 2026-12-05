import { notFound } from "next/navigation";
import { isPetId } from "@/contracts/pet-chart";
import {
  parsePetChartRecordId,
  parsePetChartReturn,
} from "@/features/pets/pet-chart-navigation";
import { PetChartScreen } from "@/features/pets/pet-chart-screen";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ petId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { petId } = await params;
  if (!isPetId(petId)) notFound();
  const { returnTo, appointmentId, consultationId } = await searchParams;

  return (
    <PetChartScreen
      petId={petId}
      back={parsePetChartReturn(returnTo)}
      appointmentId={parsePetChartRecordId(appointmentId)}
      consultationId={parsePetChartRecordId(consultationId)}
    />
  );
}
