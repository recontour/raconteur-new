import type { Metadata } from "next";
// 1. Import the font
import { Courier_Prime } from "next/font/google";
import "./globals.css";
import MobileGuard from "./components/MobileGuard";

// 2. Configure it
const courier = Courier_Prime({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-courier", // We give it a variable name
});

export const metadata: Metadata = {
  title: "The Case Files",
  description: "Interactive Detective Experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 3. Add the variable to the body */}
      <body className={`antialiased bg-black ${courier.className}`}>
        <MobileGuard>{children}</MobileGuard>
      </body>
    </html>
  );
}
