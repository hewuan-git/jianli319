import type { Metadata } from "next";
import { Source_Sans_3, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "黄国强 | 个人作品集 - AI内容编辑候选人",
  description:
    "10年新媒体经验，擅长内容策划、AI工具研究、视频制作。应聘Topbook AI内容编辑岗位。",
  keywords: ["作品集", "内容编辑", "AI工具", "新媒体", "视频制作", "Topbook"],
  authors: [{ name: "黄国强" }],
  openGraph: {
    title: "黄国强 | 个人作品集",
    description: "10年新媒体与内容运营经验，专注于AI工具与效率内容表达",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body
        className={`${sourceSans.variable} ${jetbrainsMono.variable} font-sans antialiased bg-primary text-primary min-h-screen transition-colors duration-300`}
      >
        {children}
      </body>
    </html>
  );
}