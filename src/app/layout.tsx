import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crown & Stone Real Estate",
  description:
    "Premium, animated real estate listings and editorial property experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

