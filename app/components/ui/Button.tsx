"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
}

export const Button = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  icon,
  iconPosition = "right",
  ...props
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantStyles = {
    primary: "bg-orange-500 text-white hover:bg-orange-600 focus:ring-orange-500 shadow-lg hover:shadow-xl",
    secondary: "bg-white text-orange-500 border-2 border-orange-500 hover:bg-orange-50 focus:ring-orange-500",
    ghost: "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
  };
  
  const sizeStyles = {
    sm: "px-3 py-1.5 text-sm rounded-lg",
    md: "px-6 py-3 text-sm rounded-2xl",
    lg: "px-8 py-4 text-base rounded-2xl"
  };

  return (
    <button
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {icon && iconPosition === "left" && (
        <span data-editor-id="app/components/ui/Button.tsx:49:9" className="mr-2 inline-flex items-center">{icon}</span>
      )}
      <span data-editor-id="app/components/ui/Button.tsx:51:7">{children}</span>
      {icon && iconPosition === "right" && (
        <span data-editor-id="app/components/ui/Button.tsx:53:9" className="ml-2 inline-flex items-center">{icon}</span>
      )}
    </button>
  );
};