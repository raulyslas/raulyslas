import type { Metadata } from "next";

const title = "Raúl Yslas — Product Design Lead / Glass study";
const description =
  "I turn complex problems into products that extend human capabilities.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: ["/og-monolog.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-monolog.png"],
  },
};

export default function MonologVersionThreeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
