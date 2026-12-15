import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Imprenta from "./Imprenta";
import copy from "./muse.json";

export const metadata: Metadata = {
  title: { absolute: copy[0].nav[0] + " · " + copy[0].claim },
  description: copy[0].legend[0],
  robots: { index: false, follow: false },
};
export default function Page() {
  if (process.env.NEXT_PUBLIC_GRULANI_PREVIEW !== "1") notFound();
  return <Imprenta />;
}
