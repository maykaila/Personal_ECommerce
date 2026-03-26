import type { Metadata } from "next";
import { Geist, Geist_Mono, Abril_Fatface } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const abril = Abril_Fatface({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-abril' 
});

export const metadata: Metadata = {
  title: "Precious Treats",
  description: "Deliciously crafted treats baked with witchcraft.",
  icons: {
    icon: '/assets/icon.png',
    shortcut: '/assets/icon.png',
    apple: '/assets/icon.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${abril.variable} ${geistMono.variable} h-full`}>
      <body 
        className="min-h-full flex flex-col bg-background text-foreground antialiased"
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}