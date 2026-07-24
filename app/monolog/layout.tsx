import type { Metadata } from "next";

const title = "Raúl Yslas — Product & Creative Design Lead";
const description =
  "Product design leadership for complex AI and digital products, connecting research, strategy, creative direction, and hands-on delivery.";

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
        alt: "Raúl Yslas — Product and Creative Design Lead",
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

export default function MonologLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
