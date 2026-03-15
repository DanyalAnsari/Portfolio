"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
	{ label: "Home", href: "#home" },
	{ label: "About", href: "#about" },
	{ label: "Skills", href: "#skills" },
	{ label: "Projects", href: "#projects" },
	{ label: "Experience", href: "#experience" },
	{ label: "Contact", href: "#contact" },
];

export function Navbar() {
	const [scrolled, setScrolled] = useState(false);
	const [activeSection, setActiveSection] = useState("home");
	const [mobileOpen, setMobileOpen] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 40);

			// Active section detection
			const sections = navLinks.map((l) => l.href.replace("#", ""));
			for (const section of sections.reverse()) {
				const el = document.getElementById(section);
				if (el) {
					const rect = el.getBoundingClientRect();
					if (rect.top <= 100) {
						setActiveSection(section);
						break;
					}
				}
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const handleNavClick = (href: string) => {
		setMobileOpen(false);
		const id = href.replace("#", "");
		const el = document.getElementById(id);
		if (el) {
			el.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<motion.header
			initial={{ y: -20, opacity: 0 }}
			animate={{ y: 0, opacity: 1 }}
			transition={{ duration: 0.5, ease: "easeOut" }}
			className={cn(
				"fixed top-0 left-0 right-0 z-50",
				"transition-all duration-500",
				scrolled ? "glass border-b border-border py-3" : "bg-transparent py-5",
			)}
		>
			<div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
				{/* Logo */}
				<Link
					href="#home"
					onClick={() => handleNavClick("#home")}
					className="flex items-center gap-2 group"
				>
					<div
						className={cn(
							"w-8 h-8 rounded-md flex items-center justify-center",
							"border border-border group-hover:border-[var(--color-glow-violet)]",
							"transition-all duration-500",
							"text-xs font-mono font-bold tracking-tight",
							"group-hover:shadow-[0_0_12px_oklch(0.54_0.22_292/0.2)]",
						)}
						style={{ color: "var(--color-glow-violet)" }}
					>
						DA
					</div>
					<span
						className="text-sm font-semibold tracking-tight hidden sm:block"
						style={{ color: "var(--color-text-primary)" }}
					>
						danyal
						<span style={{ color: "var(--color-glow-violet)" }}>.</span>
					</span>
				</Link>

				{/* Desktop Nav */}
				<nav className="hidden md:flex items-center gap-1">
					{navLinks.map((link) => {
						const isActive = activeSection === link.href.replace("#", "");
						return (
							<button
								key={link.href}
								onClick={() => handleNavClick(link.href)}
								className={cn(
									"relative px-3.5 py-1.5 text-sm rounded-md",
									"transition-all duration-300",
									"font-medium",
									isActive ? "text-foreground" : (
										"text-muted-foreground hover:text-foreground"
									),
								)}
							>
								{isActive && (
									<motion.span
										layoutId="nav-active"
										className="absolute inset-0 rounded-md"
										style={{
											background: "oklch(0.54 0.22 292 / 0.08)",
											border: "1px solid oklch(0.54 0.22 292 / 0.2)",
										}}
										transition={{
											type: "spring",
											stiffness: 380,
											damping: 30,
										}}
									/>
								)}
								<span className="relative z-10">{link.label}</span>
							</button>
						);
					})}
				</nav>

				{/* Right side */}
				<div className="flex items-center gap-3">
					<Button
						onClick={() => handleNavClick("#contact")}
						size="sm"
						className={cn(
							"hidden md:flex items-center gap-2",
							"text-xs font-medium tracking-wide",
							"transition-all duration-300",
							"border border-[oklch(0.54_0.22_292/0.3)]",
							"hover:border-[var(--color-glow-violet)]",
							"hover:shadow-[0_0_16px_oklch(0.54_0.22_292/0.15)]",
						)}
						style={{
							background: "oklch(0.54 0.22 292 / 0.1)",
							color: "var(--color-text-primary)",
						}}
					>
						Get in Touch
					</Button>

					{/* Mobile Menu */}
					<Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
						<SheetTrigger asChild>
							<button
								className={cn(
									"md:hidden p-2 rounded-md",
									"border border-border",
									"text-muted-foreground hover:text-foreground",
									"transition-colors duration-300",
								)}
							>
								<Menu size={18} />
							</button>
						</SheetTrigger>
						<SheetContent
							side="right"
							className="w-72 border-l border-border p-0"
							style={{ background: "var(--color-deep)" }}
						>
							<MobileMenu
								links={navLinks}
								activeSection={activeSection}
								onNavClick={handleNavClick}
								onClose={() => setMobileOpen(false)}
							/>
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</motion.header>
	);
}

function MobileMenu({
	links,
	activeSection,
	onNavClick,
	onClose,
}: {
	links: typeof navLinks;
	activeSection: string;
	onNavClick: (href: string) => void;
	onClose: () => void;
}) {
	return (
		<div className="flex flex-col h-full">
			{/* Header */}
			<div className="flex items-center justify-between p-6 border-b border-border">
				<div className="flex items-center gap-2">
					<div
						className="w-7 h-7 rounded-md flex items-center justify-center border text-xs font-mono font-bold"
						style={{
							borderColor: "oklch(0.54 0.22 292 / 0.3)",
							color: "var(--color-glow-violet)",
							background: "oklch(0.54 0.22 292 / 0.08)",
						}}
					>
						DA
					</div>
					<span className="text-sm font-semibold">danyal.</span>
				</div>
				<button
					onClick={onClose}
					className="p-1.5 rounded-md text-muted-foreground hover:text-foreground transition-colors"
				>
					<X size={18} />
				</button>
			</div>

			{/* Links */}
			<nav className="flex flex-col gap-1 p-4 flex-1">
				{links.map((link, i) => {
					const isActive = activeSection === link.href.replace("#", "");
					return (
						<motion.button
							key={link.href}
							initial={{ opacity: 0, x: 20 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: i * 0.05, duration: 0.3 }}
							onClick={() => onNavClick(link.href)}
							className={cn(
								"flex items-center gap-3 px-4 py-3 rounded-md text-sm",
								"transition-all duration-300 text-left w-full",
								"font-medium",
								isActive ? "text-foreground" : (
									"text-muted-foreground hover:text-foreground"
								),
							)}
							style={
								isActive ?
									{
										background: "oklch(0.54 0.22 292 / 0.08)",
										borderLeft: "2px solid var(--color-glow-violet)",
									}
								:	{}
							}
						>
							{isActive && (
								<span
									className="w-1 h-1 rounded-full"
									style={{ background: "var(--color-glow-violet)" }}
								/>
							)}
							{link.label}
						</motion.button>
					);
				})}
			</nav>

			{/* Footer */}
			<div className="p-6 border-t border-border">
				<Button
					onClick={() => onNavClick("#contact")}
					className="w-full text-sm"
					style={{
						background: "oklch(0.54 0.22 292 / 0.1)",
						border: "1px solid oklch(0.54 0.22 292 / 0.3)",
						color: "var(--color-text-primary)",
					}}
				>
					Get in Touch
				</Button>
			</div>
		</div>
	);
}
