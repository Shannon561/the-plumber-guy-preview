import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Plumber Guy | Underwood Plumber",
  description:
    "Family-owned plumbing for Underwood, Logan, and Brisbane Southside. Emergency plumbing, hot water systems, blocked drains, and general maintenance.",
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
