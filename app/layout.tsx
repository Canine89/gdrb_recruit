import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "골든래빗 편집자·마케팅 동료 모집",
  description:
    "골든래빗에서 인문팀 경제경영 기획편집자, 마케팅팀 팀장, 북마케터 경력 동료를 찾습니다."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={notoSansKr.variable}>{children}</body>
    </html>
  );
}
