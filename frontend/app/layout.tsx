import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { NextAuthProvider } from "@/components/NextAuthProvider";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Sales Predictor",
  description: "Advanced AI-powered sales prediction and budget optimization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${plusJakarta.variable} ${jetbrains.variable} antialiased font-sans bg-background text-on-background relative min-h-screen`}>
        <NextAuthProvider>
          <div className="absolute inset-0 noise pointer-events-none opacity-[0.03] mix-blend-overlay"></div>
          {children}
        </NextAuthProvider>
      </body>
    </html>
  );
}
