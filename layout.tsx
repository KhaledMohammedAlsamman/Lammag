import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lammah - Premium Guest Experience Services",
  description: "Discover our exclusive services: welcoming guests and secure phone storage to enhance your event experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
