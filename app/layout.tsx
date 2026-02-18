import type { Metadata } from "next";
import "./globals.css";
import Providers from "./components/provider";

export const metadata: Metadata = {
  title: "QR-Hire",
  description: "QR flyer job postings for local vendors",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
