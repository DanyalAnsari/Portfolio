"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GlowCard } from "@/components/ui/glow-card";
import { cn } from "@/lib/utils";
import Link from "next/link";

const loginSchema = z.object({
	email: z.string().email("Please enter a valid email"),
	password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
	const router = useRouter();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [showPassword, setShowPassword] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	});

	const onSubmit = async (data: LoginFormData) => {
		setIsSubmitting(true);

		try {
			// TODO: Replace with better-auth signIn
			const res = await fetch("/api/auth/sign-in/email", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(data),
			});

			if (res.ok) {
				toast.success("Signed in successfully");
				router.push("/admin");
				router.refresh();
			} else {
				toast.error("Invalid email or password");
			}
		} catch {
			toast.error("Something went wrong. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center px-6 relative">
			{/* Ambient glow */}
			<div
				className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
				style={{
					background:
						"radial-gradient(circle, oklch(0.54 0.22 292 / 0.04) 0%, transparent 70%)",
					filter: "blur(60px)",
				}}
				aria-hidden="true"
			/>

			<div className="w-full max-w-sm relative z-10">
				{/* Logo */}
				<div className="flex flex-col items-center mb-8">
					<div
						className="w-12 h-12 rounded-lg flex items-center justify-center border mb-4"
						style={{
							borderColor: "oklch(0.54 0.22 292 / 0.3)",
							background: "oklch(0.54 0.22 292 / 0.06)",
							color: "var(--color-glow-violet)",
						}}
					>
						<Lock size={22} />
					</div>
					<h1
						className="text-xl font-bold tracking-tight"
						style={{ color: "var(--color-text-primary)" }}
					>
						Admin Login
					</h1>
					<p
						className="text-sm mt-1"
						style={{ color: "var(--color-text-muted)" }}
					>
						Sign in to manage your portfolio
					</p>
				</div>

				{/* Login card */}
				<GlowCard
					glowColor="violet"
					hoverable={false}
					className="p-6 border border-border"
				>
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
						{/* Email */}
						<div className="space-y-2">
							<Label
								htmlFor="email"
								className="text-xs font-mono uppercase tracking-wider"
								style={{ color: "var(--color-text-muted)" }}
							>
								Email
							</Label>
							<Input
								id="email"
								type="email"
								placeholder="admin@danyal.dev"
								autoComplete="email"
								{...register("email")}
								className={cn(
									"bg-[var(--color-deep)] border-border",
									"placeholder:text-[var(--color-text-muted)]",
									"focus:border-[var(--color-glow-violet)]",
									"focus:ring-1 focus:ring-[oklch(0.54_0.22_292/0.3)]",
									"transition-all duration-300 text-sm",
									errors.email && "border-[var(--color-status-danger)]",
								)}
							/>
							{errors.email && (
								<p
									className="text-xs"
									style={{ color: "var(--color-status-danger)" }}
								>
									{errors.email.message}
								</p>
							)}
						</div>

						{/* Password */}
						<div className="space-y-2">
							<Label
								htmlFor="password"
								className="text-xs font-mono uppercase tracking-wider"
								style={{ color: "var(--color-text-muted)" }}
							>
								Password
							</Label>
							<div className="relative">
								<Input
									id="password"
									type={showPassword ? "text" : "password"}
									placeholder="••••••••"
									autoComplete="current-password"
									{...register("password")}
									className={cn(
										"bg-[var(--color-deep)] border-border pr-10",
										"placeholder:text-[var(--color-text-muted)]",
										"focus:border-[var(--color-glow-violet)]",
										"focus:ring-1 focus:ring-[oklch(0.54_0.22_292/0.3)]",
										"transition-all duration-300 text-sm",
										errors.password && "border-[var(--color-status-danger)]",
									)}
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
								>
									{showPassword ?
										<EyeOff size={16} />
									:	<Eye size={16} />}
								</button>
							</div>
							{errors.password && (
								<p
									className="text-xs"
									style={{ color: "var(--color-status-danger)" }}
								>
									{errors.password.message}
								</p>
							)}
						</div>

						{/* Submit */}
						<Button
							type="submit"
							disabled={isSubmitting}
							className={cn(
								"w-full flex items-center justify-center gap-2",
								"text-sm font-semibold",
								"border-0 rounded-lg py-2.5",
								"transition-all duration-300",
								"disabled:opacity-50",
								"hover:shadow-[0_0_24px_oklch(0.54_0.22_292/0.2)]",
							)}
							style={{
								background:
									"linear-gradient(135deg, var(--color-glow-violet), var(--color-glow-indigo))",
								color: "white",
							}}
						>
							{isSubmitting ?
								<>
									<span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
									Signing in...
								</>
							:	"Sign In"}
						</Button>
					</form>
				</GlowCard>

				{/* Back link */}
				<div className="text-center mt-6">
					<Link
						href="/"
						className="text-xs font-mono transition-colors duration-300"
						style={{ color: "var(--color-text-muted)" }}
					>
						← Back to portfolio
					</Link>
				</div>
			</div>
		</div>
	);
}
