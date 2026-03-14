import { Outfit, Ovo, Geist } from "next/font/google";
import "./globals.css";
import AppProvider from "./context/AppContext";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const outfit = Outfit({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
	subsets: ["latin"],
	weight: ["400"],
});

export const metadata = {
	title: "Danyal Ansari- Portfolio",
	description: "Danyal Ansari's Portfolio",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={cn("scroll-smooth", "font-sans", geist.variable)}>
			<body
				className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
			>
				<AppProvider>{children}</AppProvider>
			</body>
		</html>
	);
}
