import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
	children: React.ReactNode;
}

export const Card = ({ children, className = "", ...props }: CardProps) => {
	return (
		<div className={`bg-card rounded-lg border border-border p-4 ${className}`} {...props}>
			{children}
		</div>
	);
};

export default Card;
