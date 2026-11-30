import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Không tìm thấy trang | PARC TOWER" };

export default function GlobalNotFound() {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body suppressHydrationWarning className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#eaf3fd] text-[#16212d]">
        <h1 className="text-4xl">404</h1>
        <Link href="/" className="underline">UOA PARC TOWER</Link>
      </body>
    </html>
  );
}
