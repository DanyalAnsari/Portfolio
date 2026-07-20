"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
	LayoutDashboard,
	FolderKanban,
	PanelLeft,
	Settings,
	LogOut,
	ChevronLeft,
} from "lucide-react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navItems = [
	{
		label: "Dashboard",
		href: "/admin",
		icon: LayoutDashboard,
	},
	{
		label: "Projects",
		href: "/admin/projects",
		icon: FolderKanban,
	},
	{
		label: "Sections",
		href: "/admin/sections",
		icon: PanelLeft,
	},
	{
		label: "Settings",
		href: "/admin/settings",
		icon: Settings,
	},
];

export function AdminSidebar() {
	const pathname = usePathname();
	const { state } = useSidebar();
	const isCollapsed = state === "collapsed";

	const isActive = (href: string) => {
		if (href === "/admin") return pathname === "/admin";
		return pathname.startsWith(href);
	};

	const handleLogout = async () => {
		// TODO: Replace with better-auth signOut
		try {
			await fetch("/api/auth/sign-out", { method: "POST" });
			window.location.href = "/admin/login";
		} catch {
			console.error("Logout failed");
		}
	};

	return (
		<Sidebar
			collapsible="icon"
			className="border-r"
			style={{
				["--sidebar-background" as string]: "var(--color-deep)",
				["--sidebar-border" as string]: "var(--color-border-default)",
			}}
		>
			{/* Header */}
			<SidebarHeader className="p-4">
				<div className="flex items-center gap-2.5">
					<div
						className="w-8 h-8 rounded-md flex items-center justify-center border text-xs font-mono font-bold flex-shrink-0"
						style={{
							borderColor: "oklch(0.54 0.22 292 / 0.3)",
							color: "var(--color-glow-violet)",
							background: "oklch(0.54 0.22 292 / 0.06)",
						}}
					>
						DA
					</div>
					{!isCollapsed && (
						<div className="flex flex-col min-w-0">
							<span
								className="text-sm font-semibold tracking-tight truncate"
								style={{ color: "var(--color-text-primary)" }}
							>
								danyal.
							</span>
							<span
								className="text-[10px] font-mono uppercase tracking-widest"
								style={{ color: "var(--color-text-muted)" }}
							>
								Admin
							</span>
						</div>
					)}
				</div>
			</SidebarHeader>

			<Separator
				className="mx-4"
				style={{ background: "var(--color-border-default)" }}
			/>

			{/* Navigation */}
			<SidebarContent className="p-2 mt-2">
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu>
							{navItems.map((item) => {
								const active = isActive(item.href);
								return (
									<SidebarMenuItem key={item.href}>
										<SidebarMenuButton
											asChild
											isActive={active}
											tooltip={item.label}
											className={cn(
												"transition-all duration-300 rounded-md",
												active ? "text-foreground" : (
													"text-muted-foreground hover:text-foreground"
												),
											)}
											style={
												active ?
													{
														background: "oklch(0.54 0.22 292 / 0.08)",
														borderLeft: "2px solid var(--color-glow-violet)",
														color: "var(--color-text-primary)",
													}
												:	{}
											}
										>
											<Link href={item.href}>
												<item.icon size={18} />
												<span className="text-sm font-medium">
													{item.label}
												</span>
											</Link>
										</SidebarMenuButton>
									</SidebarMenuItem>
								);
							})}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			{/* Footer */}
			<SidebarFooter className="p-4">
				<Separator
					className="mb-4"
					style={{ background: "var(--color-border-default)" }}
				/>

				{!isCollapsed && (
					<div className="flex items-center gap-2.5 mb-3 px-1">
						<div
							className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
							style={{
								background: "oklch(0.54 0.22 292 / 0.1)",
								color: "var(--color-glow-violet)",
							}}
						>
							D
						</div>
						<div className="flex flex-col min-w-0">
							<span
								className="text-xs font-medium truncate"
								style={{ color: "var(--color-text-primary)" }}
							>
								Danyal Ansari
							</span>
							<span
								className="text-[10px] font-mono truncate"
								style={{ color: "var(--color-text-muted)" }}
							>
								admin@danyal.dev
							</span>
						</div>
					</div>
				)}

				<Button
					variant="ghost"
					size="sm"
					onClick={handleLogout}
					className={cn(
						"w-full justify-start text-xs font-medium",
						"text-muted-foreground hover:text-foreground",
						"hover:bg-[oklch(0.55_0.22_27/0.08)]",
						"transition-all duration-300",
						isCollapsed && "justify-center px-0",
					)}
				>
					<LogOut size={16} />
					{!isCollapsed && <span>Sign Out</span>}
				</Button>
			</SidebarFooter>
		</Sidebar>
	);
}
