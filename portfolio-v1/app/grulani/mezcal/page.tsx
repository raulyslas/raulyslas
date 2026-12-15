import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Patio from "./Patio";

export const metadata: Metadata = {
  title: { absolute: "Grulani · Mezcal artesanal de Oaxaca" },
  description:
    "La reserva de la familia Hernández en San Baltazar Guélavila. Siete magueyes y una botella de vidrio soplado.",
  robots: { index: false, follow: false },
};

export default function Mezcal() {
  if (process.env.NEXT_PUBLIC_GRULANI_PREVIEW !== "1") notFound();
  return <Patio />;
}
