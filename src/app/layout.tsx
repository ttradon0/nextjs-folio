import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import QueryProvider from "./providers/QueryProvider";

const localfonts = Noto_Sans_Thai({
  subsets: ["latin"],
  weight: ["400","500","600","700","800"]
});

export const metadata: Metadata = {
  title: "POLIO | TTRADON",
  description: "Portfolio ของ TTRADON นักศึกษาปี 1 CEDT จุฬาลงกรณ์มหาวิทยาลัย ที่สนใจ Front-end, UX/UI และ Full-stack Development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className={`${localfonts.className} antialiased`}>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
