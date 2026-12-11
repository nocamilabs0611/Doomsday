import type { Metadata } from "next";
import Toast from "@/components/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avengers: Doomsday — In Cinemas December 18, 2026",
  description:
    "The multiverse fractures. Victor Von Doom arrives. Avengers: Doomsday — the monumental Marvel Studios event of 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="grain bg-[#030604] text-[#f0f2f0] antialiased selection:bg-[#14b85a] selection:text-[#030604]">
        {children}
        <Toast />
      </body>
    </html>
  );
}
