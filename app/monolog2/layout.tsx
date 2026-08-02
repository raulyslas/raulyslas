import type { Metadata } from "next";

const title = "Raúl Yslas — Product Design Lead / Monolog 2";
const description =
  "I turn complex problems into products that extend human capabilities.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    images: [
      {
        url: "/og-monolog.png",
        width: 1200,
        height: 630,
        alt: "Raúl Yslas — Product Design Lead and hands-on builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-monolog.png"],
  },
};

export default function MonologTwoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
