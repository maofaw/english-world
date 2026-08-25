import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English World — Personal English Learning OS",
  description: "A pixel-world English learning system built around active recall, spelling and SRS."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
