import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = ({ children, className = "", variant, size, ...props }: ButtonProps) => {
  const sizeClass = size === "sm" ? "px-3 py-1 text-sm" : size === "lg" ? "px-6 py-3 text-lg" : "px-4 py-2";
  const variantClass = variant === "outline" ? "border border-border bg-transparent" : "bg-primary text-primary-foreground";
  return (
    <button className={`${sizeClass} ${variantClass} rounded-md ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
