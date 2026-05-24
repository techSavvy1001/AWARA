import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AWARA | Weather-led luxury travel intelligence",
  description:
    "A premium travel agency experience for destinations, hotels, cafes, curated packages, and weather-led travel stories.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-ink text-mist" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
