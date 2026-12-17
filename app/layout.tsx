import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";

const jakarta = localFont({
  src: [
    { path: "../public/fonts/PlusJakartaSans-400.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/PlusJakartaSans-500.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/PlusJakartaSans-600.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/PlusJakartaSans-700.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/PlusJakartaSans-800.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.harit-vikas.com"),
  title: {
    default: "AIM × SAAYA — Harit Vikas Soil Intelligence",
    template: "%s · AIM × SAAYA",
  },
  description:
    "AIM agricultural soil-monitoring hardware and the SAAYA telemetry platform by Harit Vikas Technology Pvt Ltd.",
  openGraph: {
    type: "website",
    title: "AIM × SAAYA — Harit Vikas Soil Intelligence",
    description:
      "Root-zone soil monitoring probe (moisture, temperature, pH, EC, NPK) paired with the SAAYA operational telemetry workspace.",
    siteName: "AIM × SAAYA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AIM field soil monitoring probe and SAAYA telemetry overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIM × SAAYA — Harit Vikas Soil Intelligence",
    description:
      "Root-zone soil monitoring probe paired with the SAAYA telemetry workspace by Harit Vikas.",
    images: ["/og-image.png"],
  },
};

const themeInitScript = `(function(){document.documentElement.setAttribute("data-theme","dark");try{var l=localStorage.getItem("aim-language")||localStorage.getItem("aim-landing-language");if(l==="bn"||l==="hi"||l==="en"){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
