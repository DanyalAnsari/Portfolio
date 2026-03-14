import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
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
		default: "Danyal Ansari — Fullstack Developer",
		template: "%s | Danyal Ansari",
	},
	description:
		"Portfolio of Danyal Ansari — Fullstack Web Developer based in India. Building modern web applications with cutting-edge technologies.",
	keywords: [
		"Danyal Ansari",
		"Fullstack Developer",
		"Web Developer",
		"React",
		"Next.js",
		"TypeScript",
		"Portfolio",
		"India",
	],
	authors: [{ name: "Danyal Ansari" }],
	creator: "Danyal Ansari",
	openGraph: {
		type: "website",
		locale: "en_US",
		title: "Danyal Ansari — Fullstack Developer",
		description:
			"Building modern web applications with cutting-edge technologies.",
		siteName: "Danyal Ansari Portfolio",
	},
	twitter: {
		card: "summary_large_image",
		title: "Danyal Ansari — Fullstack Developer",
		description:
			"Building modern web applications with cutting-edge technologies.",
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
			<body>{children}</body>
		</html>
	);
}
