import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Helixaa Academy | Shape Your Future",
  description: "Bridge the gap between education and industry. Helixaa Academy provides intensive training and guaranteed internships for the next generation of tech talent.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
