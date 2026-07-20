"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Upload, X, ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
	value: string;
	onChange: (url: string) => void;
	label?: string;
}

interface MultiImageUploaderProps {
	value: string[];
	onChange: (urls: string[]) => void;
	label?: string;
	max?: number;
}

export function ImageUploader({ value, onChange, label }: ImageUploaderProps) {
	const [isDragging, setIsDragging] = useState(false);
	const [isUploading, setIsUploading] = useState(false);

	const handleUpload = async (file: File) => {
		if (!file.type.startsWith("image/")) {
			toast.error("Please upload an image file");
			return;
		}

		if (file.size > 5 * 1024 * 1024) {
			toast.error("Image must be less than 5MB");
			return;
		}

		setIsUploading(true);

		try {
			const formData = new FormData();
			formData.append("file", file);

			const res = await fetch("/api/upload", {
				method: "POST",
				body: formData,
			});

			if (!res.ok) throw new Error("Upload failed");

			const data = await res.json();
			onChange(data.url);
			toast.success("Image uploaded");
		} catch {
			toast.error("Failed to upload image");
		} finally {
			setIsUploading(false);
		}
	};

	const handleDrop = useCallback(
		(e: React.DragEvent) => {
			e.preventDefault();
			setIsDragging(false);
			const file = e.dataTransfer.files[0];
			if (file) handleUpload(file);
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[],
	);

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) handleUpload(file);
	};

	return (
		<div className="space-y-2">
			{label && (
				<label
					className="text-xs font-mono uppercase tracking-wider block"
					style={{ color: "var(--color-text-muted)" }}
				>
					{label}
				</label>
			)}

			{value ?
				<div className="relative group rounded-lg overflow-hidden border border-border">
					<div className="aspect-video relative">
						<Image
							src={value}
							alt="Upload preview"
							fill
							className="object-cover"
						/>
					</div>
					<button
						type="button"
						onClick={() => onChange("")}
						className={cn(
							"absolute top-2 right-2 w-7 h-7 rounded-md",
							"flex items-center justify-center",
							"opacity-0 group-hover:opacity-100",
							"transition-all duration-300",
							"border",
						)}
						style={{
							background: "oklch(0.55 0.22 27 / 0.9)",
							borderColor: "oklch(0.55 0.22 27 / 0.5)",
							color: "white",
						}}
					>
						<X size={14} />
					</button>
				</div>
			:	<div
					onDragOver={(e) => {
						e.preventDefault();
						setIsDragging(true);
					}}
					onDragLeave={() => setIsDragging(false)}
					onDrop={handleDrop}
					className={cn(
						"relative flex flex-col items-center justify-center",
						"aspect-video rounded-lg border border-dashed",
						"cursor-pointer transition-all duration-300",
						isDragging ?
							"border-[var(--color-glow-violet)] bg-[oklch(0.54_0.22_292/0.05)]"
						:	"border-border hover:border-[var(--color-border-glow)]",
					)}
				>
					<input
						type="file"
						accept="image/*"
						onChange={handleFileSelect}
						className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
					/>

					{isUploading ?
						<div className="flex flex-col items-center gap-2">
							<span
								className="w-6 h-6 border-2 rounded-full animate-spin"
								style={{
									borderColor: "oklch(0.54 0.22 292 / 0.3)",
									borderTopColor: "var(--color-glow-violet)",
								}}
							/>
							<span
								className="text-xs font-mono"
								style={{ color: "var(--color-text-muted)" }}
							>
								Uploading...
							</span>
						</div>
					:	<div className="flex flex-col items-center gap-2">
							<div
								className="w-10 h-10 rounded-md flex items-center justify-center border"
								style={{
									borderColor: "var(--color-border-default)",
									color: "var(--color-text-muted)",
								}}
							>
								<Upload size={18} />
							</div>
							<div className="text-center">
								<p
									className="text-xs font-medium"
									style={{ color: "var(--color-text-secondary)" }}
								>
									Drop image here or click to upload
								</p>
								<p
									className="text-[10px] font-mono mt-1"
									style={{ color: "var(--color-text-muted)" }}
								>
									PNG, JPG, WebP · Max 5MB
								</p>
							</div>
						</div>
					}
				</div>
			}
		</div>
	);
}

export function MultiImageUploader({
	value,
	onChange,
	label,
	max = 6,
}: MultiImageUploaderProps) {
	const [isUploading, setIsUploading] = useState(false);

	const handleUpload = async (file: File) => {
		if (value.length >= max) {
			toast.error(`Maximum ${max} images allowed`);
			return;
		}

		setIsUploading(true);

		try {
			const formData = new FormData();
			formData.append("file", file);

			const res = await fetch("/api/upload", {
				method: "POST",
				body: formData,
			});

			if (!res.ok) throw new Error("Upload failed");

			const data = await res.json();
			onChange([...value, data.url]);
			toast.success("Image uploaded");
		} catch {
			toast.error("Failed to upload image");
		} finally {
			setIsUploading(false);
		}
	};

	const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) handleUpload(file);
	};

	const removeImage = (index: number) => {
		onChange(value.filter((_, i) => i !== index));
	};

	return (
		<div className="space-y-2">
			{label && (
				<label
					className="text-xs font-mono uppercase tracking-wider block"
					style={{ color: "var(--color-text-muted)" }}
				>
					{label} ({value.length}/{max})
				</label>
			)}

			<div className="grid grid-cols-3 gap-3">
				{value.map((url, idx) => (
					<div
						key={idx}
						className="relative group aspect-video rounded-md overflow-hidden border border-border"
					>
						<Image
							src={url}
							alt={`Image ${idx + 1}`}
							fill
							className="object-cover"
						/>
						<button
							type="button"
							onClick={() => removeImage(idx)}
							className={cn(
								"absolute top-1.5 right-1.5 w-6 h-6 rounded-md",
								"flex items-center justify-center",
								"opacity-0 group-hover:opacity-100",
								"transition-all duration-300",
							)}
							style={{
								background: "oklch(0.55 0.22 27 / 0.9)",
								color: "white",
							}}
						>
							<X size={12} />
						</button>
					</div>
				))}

				{value.length < max && (
					<div
						className={cn(
							"relative aspect-video rounded-md border border-dashed",
							"flex items-center justify-center cursor-pointer",
							"transition-all duration-300",
							"border-border hover:border-[var(--color-border-glow)]",
						)}
					>
						<input
							type="file"
							accept="image/*"
							onChange={handleFileSelect}
							className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
						/>
						{isUploading ?
							<span
								className="w-5 h-5 border-2 rounded-full animate-spin"
								style={{
									borderColor: "oklch(0.54 0.22 292 / 0.3)",
									borderTopColor: "var(--color-glow-violet)",
								}}
							/>
						:	<ImageIcon
								size={18}
								style={{ color: "var(--color-text-muted)" }}
							/>
						}
					</div>
				)}
			</div>
		</div>
	);
}
