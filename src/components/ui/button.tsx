import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "ghost" | "default";
  size?: "icon" | "default";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "default", className = "", ...props }, ref) => {
    let base = "px-4 py-2 rounded font-medium transition-colors focus:outline-none";
    let variants = {
      default: "bg-primary text-white hover:bg-primary-dark",
      outline: "border border-gray-300 bg-white text-gray-900 hover:bg-gray-50",
      ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
    };
    let sizes = {
      default: "text-base",
      icon: "w-8 h-8 flex items-center justify-center p-0",
    };
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
