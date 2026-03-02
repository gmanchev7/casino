import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casino - Spin & Win",
  description: "Play our slot game and win amazing bonuses!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
