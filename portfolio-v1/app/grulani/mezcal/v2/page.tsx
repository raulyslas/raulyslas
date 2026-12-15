import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Piramide from "./Piramide";

export const metadata: Metadata = {
  title: { absolute: "Grulani · Una nueva tradición" },
  description:
    "Mezcal artesanal de San Baltazar Guélavila, Oaxaca. La familia Hernández, sus siete magueyes y la botella Zapoteca.",
  robots: { index: false, follow: false },
};
export default function Page() {
  if (process.env.NEXT_PUBLIC_GRULANI_PREVIEW !== "1") notFound();
  return <Piramide />;
}
