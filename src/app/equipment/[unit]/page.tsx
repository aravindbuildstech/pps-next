import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EquipmentView } from "@/components/equipment/EquipmentView";
import { UNIT_NAMES, UNIT_SLUGS, liveUnitSlugs, type UnitSlug } from "@/lib/units";

export function generateStaticParams() {
  return liveUnitSlugs().map((unit) => ({ unit }));
}

export async function generateMetadata({ params }: PageProps<"/equipment/[unit]">): Promise<Metadata> {
  const { unit } = await params;
  const id = UNIT_SLUGS[unit as UnitSlug];
  return {
    title: id ? `${UNIT_NAMES[id]} | Equipment library` : "Equipment library",
    alternates: { canonical: "/equipment" },
  };
}

export default async function UnitPage({ params }: PageProps<"/equipment/[unit]">) {
  const { unit } = await params;
  if (!liveUnitSlugs().includes(unit as UnitSlug)) notFound();
  return <EquipmentView linked={UNIT_SLUGS[unit as UnitSlug]} />;
}
