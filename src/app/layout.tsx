import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Axlhim | Full-Stack Developer",
  description:
    "Portfolio of Axlhim - Full-stack developer building performant web products with thoughtful UX.",
  keywords: ["portfolio", "full-stack", "nextjs", "react", "typescript", "developer"],
  authors: [{ name: "Axlhim" }],
  openGraph: {
    title: "Axlhim | Full-Stack Developer",
    description: "Building performant web products with thoughtful UX.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${manrope.variable} ${jetbrainsMono.variable} antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
