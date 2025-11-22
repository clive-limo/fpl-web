
import type { Metadata } from "next";
import { Abril_Fatface, Fira_Sans } from "next/font/google";
import "./globals.css";

const abrilFatface = Abril_Fatface({
  subsets: ["latin"],
  weight: "400", // Abril Fatface only has one weight
  variable: '--font-heading',
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // Regular, Medium, Bold
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: "FPL Battles",
  description: "Where FPL Managers Become Legends",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${abrilFatface.variable} ${firaSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

