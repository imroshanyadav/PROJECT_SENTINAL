import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project Sentinel — AI-Powered Infrastructure Intelligence",
  description: "Comprehensive infrastructure monitoring, risk assessment, and AI-powered analytics platform.",
  keywords: ["infrastructure", "AI", "monitoring", "risk assessment", "analytics"],
  authors: [{ name: "Project Sentinel Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} font-sans antialiased`}
        style={{ backgroundColor: '#F5F5F0' }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
