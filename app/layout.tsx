import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "SINEVORYX — Hikâyeler sınır tanımaz.",
  description: "Özgün film ve dizi keşif platformu",
  icons: { icon: "/assets/favicon.svg" },
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="tr"><body style={{background:"#0a111d",margin:0}}>{children}</body></html>;
}
