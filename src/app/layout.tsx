import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jianmu",
  description: "A web knowledge base prototype inspired by Obsidian.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
