import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const incoming = await headers();
  const host = incoming.get("x-forwarded-host") ?? incoming.get("host") ?? "localhost:5173";
  const protocol = incoming.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const metadataBase = new URL(`${protocol}://${host}`);
  return {
    metadataBase,
    title: "Planetary Sentinel | Federated Environmental Early Warning",
    description: "Federated AI that detects wildfire and emerging environmental threats while sensitive regional data stays local.",
    openGraph: {
      title: "Planetary Sentinel",
      description: "Federated AI early warning for environmental threats",
      type: "website",
      images: [{ url: "/og.png", width: 1731, height: 909, alt: "Planetary Sentinel environmental intelligence network" }],
    },
    twitter: { card: "summary_large_image", title: "Planetary Sentinel", description: "Federated AI early warning for environmental threats", images: ["/og.png"] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
