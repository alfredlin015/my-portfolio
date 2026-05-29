import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "林睿哲 | 前端工程師 & 產品設計師",
  description: "資深前端工程師與產品設計師，專注於打造優雅、高效且以使用者為中心的數位產品。5 年以上經驗，熱愛將複雜問題轉化為簡潔美麗的介面。",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW" className="scroll-smooth">
      <body className="font-sans antialiased bg-zinc-950 text-zinc-200">
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
