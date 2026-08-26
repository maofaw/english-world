import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English World — 我的英语学习世界",
  description: "以主动回忆、拼写训练和间隔复习为核心的像素风英语学习系统。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
