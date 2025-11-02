import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
	children: React.ReactNode;
	variant?: "outline" | "secondary";
}

export const Badge = ({ children, className = "", variant, ...props }: BadgeProps) => {
	const base = "inline-flex items-center px-2 py-1 rounded-full text-xs font-medium";
	const vClass = variant === "outline" ? "border border-border bg-transparent" : "bg-secondary/10";
	return (
		<span className={`${base} ${vClass} ${className}`} {...props}>
			{children}
		</span>
	);
};

export default Badge;
