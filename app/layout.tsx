import type { Metadata } from "next";
import { Courier_Prime, Roboto_Mono } from "next/font/google";
import "./globals.css";

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: "400"
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Niki's World",
  description: "Welcome to my wonderful abode!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme ="dark" >
      <body
        className={` ${courierPrime.className} ${robotoMono.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
