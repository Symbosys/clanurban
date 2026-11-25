
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clan Urban | Reimagining India's Food Ecosystem",
  description:
    "Building consumer food brands, digital platforms and connected food ecosystems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
