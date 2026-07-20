import { Metadata } from "next/types";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Danyal Ansari — Full-Stack Developer",
    template: "%s | Danyal Ansari",
  },
  description:
    "Portfolio of Danyal Ansari — Full-Stack Developer based in Gorakhpur, India. Building production-grade web applications with Next.js, NestJS, TypeScript, PostgreSQL, and MongoDB.",
  keywords: [
    "Danyal Ansari",
    "Full-Stack Developer",
    "Backend Developer",
    "Web Developer",
    "React",
    "Next.js",
    "NestJS",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "MongoDB",
    "Portfolio",
    "India",
    "Gorakhpur",
  ],
  authors: [{ name: "Danyal Ansari" }],
  creator: "Danyal Ansari",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://danyalansari.dev",
    title: "Danyal Ansari — Full-Stack Developer",
    description:
      "Building production-grade web applications with Next.js, NestJS, TypeScript, PostgreSQL, and MongoDB.",
    siteName: "Danyal Ansari Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danyal Ansari — Full-Stack Developer",
    description:
      "Building production-grade web applications with Next.js, NestJS, TypeScript, PostgreSQL, and MongoDB.",
    creator: "@danyalansari",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-background text-foreground antialiased">
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
