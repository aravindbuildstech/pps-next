import type { Metadata } from "next";
import { EquipmentView } from "@/components/equipment/EquipmentView";

export const metadata: Metadata = { title: "Equipment library" };

export default function EquipmentPage() {
  return <EquipmentView />;
}
