import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ClerkProvider } from "@clerk/nextjs";
import { frFR } from "@clerk/localizations";

export const metadata: Metadata = {
  title: "Cave Marli | Caviste à La Rochelle depuis 2003",
  description:
    "Découvrez Cave Marli, votre caviste passionné à La Rochelle. Plus de 700 références de vins, champagnes et spiritueux. Dégustations whisky et rhum.",
  keywords: [
    "caviste",
    "La Rochelle",
    "vins",
    "champagne",
    "spiritueux",
    "whisky",
    "rhum",
    "dégustation",
  ],
  authors: [{ name: "Cave Marli" }],
  creator: "Cave Marli",
  publisher: "Cave Marli",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://www.cavemarli.eu",
    siteName: "Cave Marli",
    title: "Cave Marli | Caviste à La Rochelle",
    description:
      "Votre caviste passionné à La Rochelle. Plus de 700 références de vins et spiritueux.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cave Marli - Caviste à La Rochelle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cave Marli | Caviste à La Rochelle",
    description:
      "Votre caviste passionné à La Rochelle. Plus de 700 références de vins et spiritueux.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider localization={frFR}>
      <html lang="fr" className="scroll-smooth">
        <body className="flex min-h-screen flex-col antialiased">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </body>
      </html>
    </ClerkProvider>
  );
}
