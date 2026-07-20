"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Save, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";

const inputStyles = cn(
	"bg-[var(--color-deep)] border-border",
	"placeholder:text-[var(--color-text-muted)]",
	"focus:border-[var(--color-glow-violet)]",
	"focus:ring-1 focus:ring-[oklch(0.54_0.22_292/0.3)]",
	"transition-all duration-300 text-sm",
);

const labelStyles = "text-xs font-mono uppercase tracking-wider";

export default function AdminSettingsPage() {
	const [isSaving, setIsSaving] = useState(false);
	const [profile, setProfile] = useState({
		name: "Danyal Ansari",
		email: "admin@danyal.dev",
	});
	const [passwords, setPasswords] = useState({
		current: "",
		newPassword: "",
		confirm: "",
	});

	const handleProfileSave = async () => {
		setIsSaving(true);
		try {
			// TODO: API call
			await new Promise((r) => setTimeout(r, 800));
			toast.success("Profile updated");
		} catch {
			toast.error("Failed to update profile");
		} finally {
			setIsSaving(false);
		}
	};

	const handlePasswordChange = async () => {
		if (passwords.newPassword !== passwords.confirm) {
			toast.error("Passwords do not match");
			return;
		}

		if (passwords.newPassword.length < 8) {
			toast.error("Password must be at least 8 characters");
			return;
		}

		setIsSaving(true);
		try {
			// TODO: API call
			await new Promise((r) => setTimeout(r, 800));
			toast.success("Password changed successfully");
			setPasswords({ current: "", newPassword: "", confirm: "" });
		} catch {
			toast.error("Failed to change password");
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="max-w-2xl space-y-8">
			{/* Header */}
			<div>
				<h1
					className="text-2xl font-bold tracking-tight"
					style={{ color: "var(--color-text-primary)" }}
				>
					Settings
				</h1>
				<p
					className="text-sm mt-1"
					style={{ color: "var(--color-text-muted)" }}
				>
					Manage your account and preferences
				</p>
			</div>

			{/* Profile */}
			<GlowCard
				hoverable={false}
				className="p-6 border border-border space-y-6"
			>
				<div className="flex items-center gap-3">
					<div
						className="w-10 h-10 rounded-full flex items-center justify-center"
						style={{
							background: "oklch(0.54 0.22 292 / 0.1)",
							color: "var(--color-glow-violet)",
						}}
					>
						<User size={20} />
					</div>
					<div>
						<h2
							className="text-base font-semibold"
							style={{ color: "var(--color-text-primary)" }}
						>
							Profile
						</h2>
						<p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
							Your admin account details
						</p>
					</div>
				</div>

				<Separator style={{ background: "var(--color-border-default)" }} />

				<div className="space-y-5">
					<div className="space-y-2">
						<Label
							className={labelStyles}
							style={{ color: "var(--color-text-muted)" }}
						>
							Name
						</Label>
						<Input
							value={profile.name}
							onChange={(e) => setProfile({ ...profile, name: e.target.value })}
							className={inputStyles}
						/>
					</div>

					<div className="space-y-2">
						<Label
							className={labelStyles}
							style={{ color: "var(--color-text-muted)" }}
						>
							Email
						</Label>
						<Input
							value={profile.email}
							disabled
							className={cn(inputStyles, "opacity-50 cursor-not-allowed")}
						/>
						<p
							className="text-[10px] font-mono"
							style={{ color: "var(--color-text-muted)" }}
						>
							Email cannot be changed
						</p>
					</div>
				</div>

				<div className="flex justify-end">
					<Button
						onClick={handleProfileSave}
						disabled={isSaving}
						className={cn(
							"text-sm border-0 rounded-lg flex items-center gap-2",
							"transition-all duration-300",
							"hover:shadow-[0_0_20px_oklch(0.54_0.22_292/0.2)]",
						)}
						style={{
							background:
								"linear-gradient(135deg, var(--color-glow-violet), var(--color-glow-indigo))",
							color: "white",
						}}
					>
						<Save size={14} />
						Save Profile
					</Button>
				</div>
			</GlowCard>

			{/* Change Password */}
			<GlowCard
				hoverable={false}
				className="p-6 border border-border space-y-6"
			>
				<h2
					className="text-base font-semibold"
					style={{ color: "var(--color-text-primary)" }}
				>
					Change Password
				</h2>

				<Separator style={{ background: "var(--color-border-default)" }} />

				<div className="space-y-5">
					<div className="space-y-2">
						<Label
							className={labelStyles}
							style={{ color: "var(--color-text-muted)" }}
						>
							Current Password
						</Label>
						<Input
							type="password"
							value={passwords.current}
							onChange={(e) =>
								setPasswords({ ...passwords, current: e.target.value })
							}
							placeholder="••••••••"
							className={inputStyles}
						/>
					</div>

					<div className="space-y-2">
						<Label
							className={labelStyles}
							style={{ color: "var(--color-text-muted)" }}
						>
							New Password
						</Label>
						<Input
							type="password"
							value={passwords.newPassword}
							onChange={(e) =>
								setPasswords({ ...passwords, newPassword: e.target.value })
							}
							placeholder="••••••••"
							className={inputStyles}
						/>
					</div>

					<div className="space-y-2">
						<Label
							className={labelStyles}
							style={{ color: "var(--color-text-muted)" }}
						>
							Confirm New Password
						</Label>
						<Input
							type="password"
							value={passwords.confirm}
							onChange={(e) =>
								setPasswords({ ...passwords, confirm: e.target.value })
							}
							placeholder="••••••••"
							className={inputStyles}
						/>
					</div>
				</div>

				<div className="flex justify-end">
					<Button
						onClick={handlePasswordChange}
						disabled={isSaving}
						variant="outline"
						className={cn(
							"text-sm rounded-lg flex items-center gap-2",
							"border-border hover:border-[var(--color-border-glow)]",
							"text-muted-foreground hover:text-foreground",
							"bg-transparent transition-all duration-300",
						)}
					>
						<Save size={14} />
						Change Password
					</Button>
				</div>
			</GlowCard>
		</div>
	);
}
