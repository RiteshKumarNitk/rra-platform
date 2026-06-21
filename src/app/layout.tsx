import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rajasthan Racquetball Association",
    template: "%s | Rajasthan Racquetball Association",
  },
  description:
    "The official website of the Rajasthan Racquetball Association (RRA) — managing tournaments, memberships, coaching, and district associations across Rajasthan.",
  keywords: [
    "Racquetball",
    "Rajasthan",
    "Sports",
    "RRA",
    "Tournaments",
    "Membership",
  ],
  authors: [{ name: "Rajasthan Racquetball Association" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Rajasthan Racquetball Association",
    title: "Rajasthan Racquetball Association",
    description:
      "The official website of the Rajasthan Racquetball Association.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajasthan Racquetball Association",
    description:
      "The official website of the Rajasthan Racquetball Association.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} font-body antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
