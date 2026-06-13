import type { Metadata } from "next";
import "./globals.css";
import { ScrollToTop } from "@/components/ui/ScrollToTop";


export const metadata: Metadata = {
  title: "Dream Home Reality",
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
      <body className="min-h-full flex flex-col">{children}
        <ScrollToTop />
      </body>

    </html>
  );
}

