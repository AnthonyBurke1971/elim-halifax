import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Halifax Elim Church - Faith Companions",
  description: "Faith-based digital companions for the Halifax Elim Church community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
