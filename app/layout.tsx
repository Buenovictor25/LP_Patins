import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://snitap.example"),
  title: "Snitap — Sua vida mais radical",
  description:
    "Uma landing page vibrante para quem vive a liberdade sobre quatro rodas.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Snitap — Sua vida mais radical",
    description: "Liberdade, cor e movimento sobre quatro rodas.",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/og.png",
        width: 1536,
        height: 864,
        alt: "Snitap — Sua vida mais radical",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Snitap — Sua vida mais radical",
    description: "Liberdade, cor e movimento sobre quatro rodas.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
