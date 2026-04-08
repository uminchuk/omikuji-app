import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Omikuji | Your Fortune Reveled",
  description: "A mysterious and luxurious Japanese fortune telling experience.",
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
