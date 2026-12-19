import type { Metadata } from "next";
import localfonts from "next/font/local";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const firaCode = localfonts({
  src: "../public/fonts/Fira_Code/FiraCode-VariableFont_wght.ttf",
  variable: "--font-fira-code",
  weight: "300 700",
});

const openSans = localfonts({
  src: "../public/fonts/Open_Sans/OpenSans-VariableFont_wdth,wght.ttf",
  variable: "--font-open-sans",
  weight: "300 700",
});

export const metadata: Metadata = {
  title: "Edgar Machado",
  description: "Front-End Developer & UI/UX Designer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body
        className={`${firaCode.variable} ${openSans.variable} min-h-full flex flex-col antialiased`}
      >
        {children}
      </body>
    </html>
  );
}