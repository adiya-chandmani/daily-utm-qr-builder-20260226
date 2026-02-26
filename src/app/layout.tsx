import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "UTM 링크 생성기 + QR",
    template: "%s · UTM 링크 생성기 + QR",
  },
  description:
    "UTM 파라미터(utm_source/utm_medium/utm_campaign)를 빠르게 생성하고 QR 코드까지 다운로드하세요.",
  applicationName: "UTM 링크 생성기 + QR",
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
