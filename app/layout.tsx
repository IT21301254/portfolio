import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andrews Ann Inokka Silva | Quality Engineer & Full Stack Developer",
  description: "Portfolio of Andrews Ann Inokka Silva - Quality Engineer Intern at Sysco Labs and Full Stack Developer. Specialized in test automation, quality assurance, and modern web development.",
  keywords: ["Quality Engineer", "Full Stack Developer", "Test Automation", "React", "Next.js", "MERN Stack", "Sysco Labs"],
  authors: [{ name: "Andrews Ann Inokka Silva" }],
  openGraph: {
    title: "Andrews Ann Inokka Silva | Quality Engineer & Full Stack Developer",
    description: "Portfolio showcasing quality engineering and full stack development projects",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
