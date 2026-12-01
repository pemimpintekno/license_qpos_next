import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const title = "QPOS: Aplikasi Kasir Gratis & Offline untuk Warung, Kafe, dan Toko";
const description =
  "Aplikasi kasir gratis untuk usaha kecil. Catat penjualan, cetak struk, kelola menu dan stok, lihat laporan. Jalan tanpa internet dan tanpa daftar akun.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    locale: "id_ID",
    type: "website",
    images: [{ url: "/landing/tablet-order.webp", width: 1400, height: 933 }],
  },
  icons: { icon: "/landing/qpos-logo.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${jakarta.variable} antialiased`}>{children}</body>
    </html>
  );
}
