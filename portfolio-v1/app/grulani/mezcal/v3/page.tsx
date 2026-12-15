import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Solar from "./Solar";

export const metadata: Metadata = {
  title: { absolute: "Grulani · Mezcal artesanal de Oaxaca" },
  description:
    "Siete magueyes y cinco generaciones de la familia Hernández. Mezcal de San Baltazar Guélavila, Oaxaca.",
  robots: { index: false, follow: false },
};

export default function Page() {
  if (process.env.NEXT_PUBLIC_GRULANI_PREVIEW !== "1") notFound();
  return <Solar />;
}
